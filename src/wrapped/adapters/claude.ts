import JSZip from 'jszip';
import type {
  ClaudeExtras,
  ClaudeManifestLink,
  NamedCount,
  NormalizedConversation,
  NormalizedMessage,
} from '../types';

export class ManifestDetectedError extends Error {
  links: ClaudeManifestLink[];
  createdAt?: string;
  constructor(links: ClaudeManifestLink[], createdAt?: string) {
    super('Claude manifest detected');
    this.links = links;
    this.createdAt = createdAt;
  }
}
import {
  AdapterError,
  extractConversationList,
  isZipFile,
  type StatusCallback,
} from './chatgpt';

const LANG_EXT_MAP: Record<string, string> = {
  ts: 'TypeScript',
  tsx: 'TypeScript',
  js: 'JavaScript',
  jsx: 'JavaScript',
  mjs: 'JavaScript',
  cjs: 'JavaScript',
  py: 'Python',
  ipynb: 'Python',
  rb: 'Ruby',
  go: 'Go',
  rs: 'Rust',
  java: 'Java',
  kt: 'Kotlin',
  swift: 'Swift',
  c: 'C',
  h: 'C',
  cpp: 'C++',
  cc: 'C++',
  hpp: 'C++',
  cs: 'C#',
  php: 'PHP',
  dart: 'Dart',
  vue: 'Vue',
  svelte: 'Svelte',
  html: 'HTML',
  htm: 'HTML',
  css: 'CSS',
  scss: 'CSS',
  md: 'Markdown',
  json: 'JSON',
  yaml: 'YAML',
  yml: 'YAML',
  sql: 'SQL',
  sh: 'Shell',
  bash: 'Shell',
  ps1: 'PowerShell',
};

const SKIP_BINARY_EXT = /\.(png|jpe?g|webp|gif|svg|pdf|mp3|mp4|wav|ogg|m4a|mov|woff2?|ttf|ico)$/i;

function toMs(ts: unknown): number {
  if (typeof ts === 'number' && Number.isFinite(ts) && ts > 0) {
    return ts > 1e12 ? ts : ts * 1000;
  }
  if (typeof ts === 'string' && ts.trim()) {
    const parsed = Date.parse(ts);
    if (!Number.isNaN(parsed)) return parsed;
  }
  return 0;
}

function extractClaudeText(msg: Record<string, unknown>): string {
  if (Array.isArray(msg.content)) {
    const parts: string[] = [];
    for (const block of msg.content) {
      if (block && typeof block === 'object') {
        const b = block as Record<string, unknown>;
        if (b.type === 'text' && typeof b.text === 'string') {
          parts.push(b.text);
        }
      } else if (typeof block === 'string') {
        parts.push(block);
      }
    }
    if (parts.length > 0) return parts.join('\n').trim();
  }
  if (typeof msg.text === 'string') return msg.text.trim();
  if (typeof msg.content === 'string') return msg.content.trim();
  return '';
}

function topSorted(map: Record<string, number>, limit = 6): NamedCount[] {
  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([name, count]) => ({ name, count }));
}

function incMap(map: Record<string, number>, key: string, by = 1) {
  if (!key) return;
  map[key] = (map[key] ?? 0) + by;
}

function estimateTokenCostUsd(
  model: string,
  inputTokens: number,
  outputTokens: number,
  cacheReadTokens: number,
): number {
  const m = model.toLowerCase();
  let inRate = 3;
  let outRate = 15;
  let cacheRate = 0.3;
  if (m.includes('opus')) {
    inRate = 15;
    outRate = 75;
    cacheRate = 1.5;
  } else if (m.includes('haiku')) {
    inRate = 0.8;
    outRate = 4;
    cacheRate = 0.08;
  }
  return (
    (inputTokens * inRate + outputTokens * outRate + cacheReadTokens * cacheRate) / 1_000_000
  );
}

export interface ClaudeParseResult {
  conversations: NormalizedConversation[];
  extras: ClaudeExtras;
}

function parseClaudeList(
  rawList: unknown[],
  projectsCount: number,
  memoriesCount = 0,
): ClaudeParseResult {
  const conversations: NormalizedConversation[] = [];
  let artifactsCount = 0;
  let webSearchesCount = 0;
  let attachmentsCount = 0;
  const yearly: NonNullable<ClaudeExtras['yearly']> = {};

  const ensureYear = (y: number) => {
    if (!yearly[y]) {
      yearly[y] = {
        artifactsCount: 0,
        webSearchesCount: 0,
        toolCalls: 0,
        tools: {},
        languages: {},
        skills: {},
        totalTokens: 0,
        estimatedApiCostUsd: 0,
      };
    }
    return yearly[y];
  };

  for (let idx = 0; idx < rawList.length; idx++) {
    const conv = rawList[idx] as Record<string, unknown> | null;
    if (!conv || typeof conv !== 'object') continue;

    const rawMsgs = Array.isArray(conv.chat_messages)
      ? conv.chat_messages
      : Array.isArray(conv.messages)
        ? conv.messages
        : [];

    const convCreatedMs = toMs(conv.created_at ?? conv.updated_at);
    const convModel = typeof conv.model === 'string' ? conv.model : undefined;
    const messages: NormalizedMessage[] = [];

    for (const item of rawMsgs) {
      if (!item || typeof item !== 'object') continue;
      const m = item as Record<string, unknown>;
      const sender = String(m.sender ?? m.role ?? '').toLowerCase();
      const role: 'user' | 'assistant' | null =
        sender === 'human' || sender === 'user'
          ? 'user'
          : sender === 'assistant' || sender === 'claude'
            ? 'assistant'
            : null;
      if (!role) continue;

      const tsMs = toMs(m.created_at ?? m.updated_at ?? m.timestamp) || convCreatedMs;
      if (!tsMs) continue;

      const y = new Date(tsMs).getFullYear();
      const yBucket = ensureYear(y);

      if (Array.isArray(m.content)) {
        for (const block of m.content) {
          if (!block || typeof block !== 'object') continue;
          const b = block as Record<string, unknown>;
          if (b.type === 'tool_use') {
            const toolName = String(b.name ?? '');
            const input = b.input as Record<string, unknown> | undefined;
            if (/artifact/i.test(toolName) && (input?.command ?? 'create') === 'create') {
              artifactsCount++;
              yBucket.artifactsCount++;
            }
            if (/web_search/i.test(toolName)) {
              webSearchesCount++;
              yBucket.webSearchesCount++;
            }
          }
        }
      }

      const text = extractClaudeText(m);
      if (!text && role === 'user') continue;

      const attLen = Array.isArray(m.attachments) ? m.attachments.length : 0;
      const filesLen = Array.isArray(m.files) ? m.files.length : 0;
      attachmentsCount += attLen + filesLen;

      // Never fabricate a generic 'claude' model name when web exports omit model
      const rawModel =
        typeof m.model === 'string' && m.model.trim()
          ? m.model.trim()
          : typeof convModel === 'string' && convModel.trim()
            ? convModel.trim()
            : undefined;
      const model = role === 'assistant' ? rawModel : undefined;

      messages.push({
        role,
        text,
        timestampMs: tsMs,
        model,
      });
    }

    if (messages.length === 0) continue;
    messages.sort((a, b) => a.timestampMs - b.timestampMs);

    conversations.push({
      id: typeof conv.uuid === 'string' ? conv.uuid : `claude-${idx}`,
      title:
        typeof conv.name === 'string' && conv.name.trim()
          ? conv.name.trim()
          : typeof conv.title === 'string' && conv.title.trim()
            ? conv.title.trim()
            : 'Untitled',
      createdAtMs: convCreatedMs || messages[0].timestampMs,
      messages,
    });
  }

  return {
    conversations,
    extras: {
      artifactsCount,
      webSearchesCount,
      projectsCount,
      attachmentsCount,
      memoriesCount,
      toolCalls: 0,
      topTools: [],
      topLanguages: [],
      topSkills: [],
      totalTokens: 0,
      estimatedApiCostUsd: 0,
      yearly,
    },
  };
}

export async function parseClaudeWebExport(
  files: File[],
  onStatus: StatusCallback = () => {},
): Promise<ClaudeParseResult> {
  if (!files || files.length === 0) throw new AdapterError('wrong_file');

  const allConversations: NormalizedConversation[] = [];
  let totalArtifacts = 0;
  let totalWebSearches = 0;
  let totalProjects = 0;
  let totalAttachments = 0;
  let totalMemories = 0;
  const mergedYearly: NonNullable<ClaudeExtras['yearly']> = {};

  for (const file of files) {
    if (await isZipFile(file)) {
      onStatus('extracting');
      const zip = await JSZip.loadAsync(file);

      let projEntry: JSZip.JSZipObject | null = zip.files['projects.json'] ?? null;
      let memEntry: JSZip.JSZipObject | null = zip.files['memories.json'] ?? null;
      const candidates: JSZip.JSZipObject[] = [];
      if (zip.files['conversations.json']) {
        candidates.push(zip.files['conversations.json']);
      }

      for (const [path, entry] of Object.entries(zip.files)) {
        if (entry.dir || SKIP_BINARY_EXT.test(path)) continue;
        if (!projEntry && /(^|\/)projects\.json$/i.test(path)) {
          projEntry = entry;
          continue;
        }
        if (!memEntry && /(^|\/)memories\.json$/i.test(path)) {
          memEntry = entry;
          continue;
        }
        if (path === 'conversations.json') continue;
        if (/(^|\/)conversations\.json$/i.test(path)) {
          candidates.unshift(entry);
        } else {
          candidates.push(entry);
        }
      }

      let projectsCount = 0;
      if (projEntry) {
        try {
          const p = JSON.parse(await projEntry.async('string'));
          if (Array.isArray(p)) projectsCount = p.length;
        } catch {
          // Optional projects.json
        }
      }
      totalProjects = Math.max(totalProjects, projectsCount);

      let memoriesCount = 0;
      if (memEntry) {
        try {
          const m = JSON.parse(await memEntry.async('string'));
          if (Array.isArray(m)) memoriesCount = m.length;
          else if (m && typeof m === 'object' && Array.isArray((m as { memories?: unknown }).memories)) {
            memoriesCount = (m as { memories: unknown[] }).memories.length;
          }
        } catch {
          // Optional memories.json
        }
      }
      totalMemories = Math.max(totalMemories, memoriesCount);

      onStatus('reading');
      for (const entry of candidates) {
        try {
          const txt = await entry.async('string');
          const parsed = JSON.parse(txt);
          const list = extractConversationList(parsed, ['chat_messages', 'messages']);
          if (!list) continue;
          const result = parseClaudeList(list, projectsCount, memoriesCount);
          if (result.conversations.length > 0) {
            allConversations.push(...result.conversations);
            totalArtifacts += result.extras.artifactsCount;
            totalWebSearches += result.extras.webSearchesCount;
            totalAttachments += result.extras.attachmentsCount;
            if (result.extras.yearly) {
              for (const [yStr, yb] of Object.entries(result.extras.yearly)) {
                const y = Number(yStr);
                if (!mergedYearly[y]) {
                  mergedYearly[y] = { ...yb, tools: {}, languages: {}, skills: {} };
                } else {
                  mergedYearly[y].artifactsCount += yb.artifactsCount;
                  mergedYearly[y].webSearchesCount += yb.webSearchesCount;
                }
              }
            }
            break;
          }
        } catch {
          // Try next ZIP entry
        }
      }
      continue;
    }

    onStatus('reading');
    const convString = await file.text();
    let rawConv: unknown;
    try {
      rawConv = JSON.parse(convString);
    } catch {
      throw new AdapterError('invalid_json');
    }

    if (
      rawConv &&
      typeof rawConv === 'object' &&
      Array.isArray((rawConv as { data_files?: unknown }).data_files)
    ) {
      const dataFiles = (rawConv as { data_files: unknown[] }).data_files;
      const validLinks: ClaudeManifestLink[] = [];
      for (const item of dataFiles) {
        if (!item || typeof item !== 'object') continue;
        const rec = item as Record<string, unknown>;
        const url = typeof rec.export_url === 'string' ? rec.export_url.trim() : '';
        if (!url.startsWith('https://claude.ai/')) continue;
        validLinks.push({
          filename: typeof rec.filename === 'string' ? rec.filename : 'conversations.zip',
          url,
          category: typeof rec.category === 'string' ? rec.category : 'other',
        });
      }

      const convoLinks = validLinks.filter((l) => l.category === 'conversations');
      const extraLinks = validLinks.filter(
        (l) => l.category === 'projects' || l.category === 'memories',
      );
      const finalLinks = convoLinks.length > 0 ? [...convoLinks, ...extraLinks] : validLinks;
      if (finalLinks.length > 0) {
        const createdAt =
          typeof (rawConv as { created_at?: unknown }).created_at === 'string'
            ? (rawConv as { created_at: string }).created_at
            : undefined;
        throw new ManifestDetectedError(finalLinks, createdAt);
      }
    }

    const rawList = extractConversationList(rawConv, ['chat_messages', 'messages']);
    if (!rawList) continue;

    const result = parseClaudeList(rawList, 0, 0);
    if (result.conversations.length > 0) {
      allConversations.push(...result.conversations);
      totalArtifacts += result.extras.artifactsCount;
      totalWebSearches += result.extras.webSearchesCount;
      totalAttachments += result.extras.attachmentsCount;
      if (result.extras.yearly) {
        for (const [yStr, yb] of Object.entries(result.extras.yearly)) {
          const y = Number(yStr);
          if (!mergedYearly[y]) {
            mergedYearly[y] = { ...yb, tools: {}, languages: {}, skills: {} };
          } else {
            mergedYearly[y].artifactsCount += yb.artifactsCount;
            mergedYearly[y].webSearchesCount += yb.webSearchesCount;
          }
        }
      }
    }
  }

  if (allConversations.length === 0) {
    throw new AdapterError('no_conversations');
  }

  return {
    conversations: allConversations,
    extras: {
      artifactsCount: totalArtifacts,
      webSearchesCount: totalWebSearches,
      projectsCount: totalProjects,
      attachmentsCount: totalAttachments,
      memoriesCount: totalMemories,
      toolCalls: 0,
      topTools: [],
      topLanguages: [],
      topSkills: [],
      totalTokens: 0,
      estimatedApiCostUsd: 0,
      yearly: mergedYearly,
    },
  };
}

export async function parseClaudeCodeFiles(
  files: File[],
  onStatus: StatusCallback = () => {},
): Promise<ClaudeParseResult> {
  onStatus('scanning_jsonl');

  const jsonlEntries: Array<{ name: string; relPath: string; textPromise: () => Promise<string> }> = [];

  for (const file of files) {
    const lower = file.name.toLowerCase();
    if (await isZipFile(file)) {
      onStatus('extracting');
      const zip = await JSZip.loadAsync(file);
      for (const [path, entry] of Object.entries(zip.files)) {
        if (!entry.dir && path.toLowerCase().endsWith('.jsonl')) {
          jsonlEntries.push({
            name: path.split('/').pop() ?? path,
            relPath: path,
            textPromise: () => entry.async('string'),
          });
        }
      }
    } else if (lower.endsWith('.jsonl') || !SKIP_BINARY_EXT.test(lower)) {
      const rel = (file as File & { webkitRelativePath?: string }).webkitRelativePath || file.name;
      jsonlEntries.push({
        name: file.name,
        relPath: rel,
        textPromise: () => file.text(),
      });
    }
  }

  if (jsonlEntries.length === 0) {
    throw new AdapterError('no_jsonl');
  }

  const conversations: NormalizedConversation[] = [];
  const projectNames = new Set<string>();
  const toolsAll: Record<string, number> = {};
  const langsAll: Record<string, number> = {};
  const skillsAll: Record<string, number> = {};
  let totalToolCalls = 0;
  let totalTokens = 0;
  let totalCostUsd = 0;
  const yearly: NonNullable<ClaudeExtras['yearly']> = {};

  const ensureYear = (y: number) => {
    if (!yearly[y]) {
      yearly[y] = {
        artifactsCount: 0,
        webSearchesCount: 0,
        toolCalls: 0,
        tools: {},
        languages: {},
        skills: {},
        totalTokens: 0,
        estimatedApiCostUsd: 0,
      };
    }
    return yearly[y];
  };

  for (let i = 0; i < jsonlEntries.length; i++) {
    const entry = jsonlEntries[i];
    const text = await entry.textPromise();
    const lines = text.split('\n');

    const pathParts = entry.relPath.split(/[\\/]/).filter(Boolean);
    const projectName = pathParts.length >= 2 ? pathParts[pathParts.length - 2] : undefined;
    if (projectName) projectNames.add(projectName);

    const messages: NormalizedMessage[] = [];
    const seenMsgIds = new Set<string>();
    let firstTitle = '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      let rec: Record<string, unknown>;
      try {
        rec = JSON.parse(trimmed) as Record<string, unknown>;
      } catch {
        continue;
      }

      const recType = String(rec.type ?? '').toLowerCase();
      if (recType !== 'user' && recType !== 'assistant') continue;
      if (rec.isMeta === true || rec.isCompactSummary === true) continue;

      const tsMs = toMs(rec.timestamp);
      if (!tsMs) continue;

      const msgObj = (rec.message && typeof rec.message === 'object'
        ? rec.message
        : rec) as Record<string, unknown>;

      const msgId = typeof msgObj.id === 'string' ? msgObj.id : undefined;
      if (msgId && recType === 'assistant') {
        if (seenMsgIds.has(`${msgId}:${rec.uuid ?? ''}`)) continue;
        seenMsgIds.add(`${msgId}:${rec.uuid ?? ''}`);
      }

      const y = new Date(tsMs).getFullYear();
      const yBucket = ensureYear(y);

      const model = typeof msgObj.model === 'string' ? msgObj.model : undefined;
      if (recType === 'assistant' && msgObj.usage && typeof msgObj.usage === 'object') {
        const u = msgObj.usage as Record<string, unknown>;
        const inTok = Number(u.input_tokens ?? 0) || 0;
        const outTok = Number(u.output_tokens ?? 0) || 0;
        const cacheRead = Number(u.cache_read_input_tokens ?? 0) || 0;
        const cacheCreate = Number(u.cache_creation_input_tokens ?? 0) || 0;
        const tokSum = inTok + outTok + cacheRead + cacheCreate;
        totalTokens += tokSum;
        yBucket.totalTokens += tokSum;
        const cost = estimateTokenCostUsd(model ?? 'sonnet', inTok + cacheCreate, outTok, cacheRead);
        totalCostUsd += cost;
        yBucket.estimatedApiCostUsd += cost;
      }

      const content = msgObj.content;
      const textParts: string[] = [];

      if (Array.isArray(content)) {
        for (const block of content) {
          if (!block || typeof block !== 'object') continue;
          const b = block as Record<string, unknown>;
          if (b.type === 'text' && typeof b.text === 'string') {
            textParts.push(b.text);
          } else if (b.type === 'tool_use' && typeof b.name === 'string') {
            const toolName = b.name;
            totalToolCalls++;
            yBucket.toolCalls++;
            incMap(toolsAll, toolName);
            incMap(yBucket.tools, toolName);

            const input = b.input as Record<string, unknown> | undefined;
            if (toolName === 'Skill' && typeof input?.skill === 'string') {
              incMap(skillsAll, `/${input.skill}`);
              incMap(yBucket.skills, `/${input.skill}`);
            }
            const filePath = String(input?.file_path ?? input?.path ?? '');
            const extMatch = /\.([a-zA-Z0-9]+)$/.exec(filePath);
            if (extMatch) {
              const lang = LANG_EXT_MAP[extMatch[1].toLowerCase()];
              if (lang) {
                incMap(langsAll, lang);
                incMap(yBucket.languages, lang);
              }
            }
          }
        }
      } else if (typeof content === 'string') {
        textParts.push(content);
      }

      const body = textParts.join('\n').trim();
      if (recType === 'user' && body.startsWith('/')) {
        const slashCmd = body.split(/\s+/)[0];
        if (slashCmd.length > 1 && slashCmd.length < 32) {
          incMap(skillsAll, slashCmd);
          incMap(yBucket.skills, slashCmd);
        }
      }

      if (!firstTitle && recType === 'user' && body) {
        firstTitle = body.slice(0, 60);
      }

      if (!body && recType === 'user') continue;

      messages.push({
        role: recType,
        text: body,
        timestampMs: tsMs,
        model: recType === 'assistant' ? model ?? 'claude-code' : undefined,
      });
    }

    if (messages.length === 0) continue;
    messages.sort((a, b) => a.timestampMs - b.timestampMs);

    conversations.push({
      id: `cc-${i}`,
      title: projectName ? `${projectName}: ${firstTitle || 'Session'}` : firstTitle || 'Session',
      createdAtMs: messages[0].timestampMs,
      messages,
      projectName,
    });
  }

  if (conversations.length === 0) {
    throw new AdapterError('no_jsonl');
  }

  return {
    conversations,
    extras: {
      artifactsCount: 0,
      webSearchesCount: 0,
      projectsCount: projectNames.size,
      attachmentsCount: 0,
      memoriesCount: 0,
      toolCalls: totalToolCalls,
      topTools: topSorted(toolsAll, 6),
      topLanguages: topSorted(langsAll, 6),
      topSkills: topSorted(skillsAll, 5),
      totalTokens,
      estimatedApiCostUsd: Math.round(totalCostUsd * 100) / 100,
      yearly,
    },
  };
}
