import JSZip from 'jszip';
import type { NormalizedConversation, NormalizedMessage } from '../types';

export type StatusCallback = (
  key: 'extracting' | 'reading' | 'computing' | 'scanning_jsonl',
  detail?: string,
) => void;

export class AdapterError extends Error {
  errorKey: 'wrong_file' | 'no_conversations' | 'invalid_json' | 'no_jsonl';
  constructor(
    errorKey: 'wrong_file' | 'no_conversations' | 'invalid_json' | 'no_jsonl',
    message?: string,
  ) {
    super(message ?? errorKey);
    this.errorKey = errorKey;
  }
}

export async function isZipFile(file: File): Promise<boolean> {
  if (file.size < 4) return false;
  const buf = await file.slice(0, 4).arrayBuffer();
  const bytes = new Uint8Array(buf);
  return bytes[0] === 0x50 && bytes[1] === 0x4b; // 'PK'
}

const SKIP_BINARY_EXT = /\.(png|jpe?g|webp|gif|svg|pdf|mp3|mp4|wav|ogg|m4a|mov|woff2?|ttf|ico)$/i;

export function extractConversationList(
  rawData: unknown,
  itemKeys: string[],
): unknown[] | null {
  if (Array.isArray(rawData)) {
    return rawData;
  }
  if (!rawData || typeof rawData !== 'object') {
    return null;
  }
  const obj = rawData as Record<string, unknown>;

  for (const key of ['conversations', 'data', 'chats', 'items']) {
    if (Array.isArray(obj[key])) {
      return obj[key] as unknown[];
    }
  }

  for (const key of itemKeys) {
    if (obj[key] && typeof obj[key] === 'object') {
      return [obj];
    }
  }

  for (const val of Object.values(obj)) {
    if (Array.isArray(val) && val.length > 0 && typeof val[0] === 'object' && val[0] !== null) {
      const first = val[0] as Record<string, unknown>;
      if (itemKeys.some((k) => k in first)) {
        return val;
      }
    }
  }

  return null;
}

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

function extractOpenAIText(content: unknown): string {
  if (!content || typeof content !== 'object') {
    return typeof content === 'string' ? content : '';
  }
  const c = content as Record<string, unknown>;
  if (Array.isArray(c.parts)) {
    const parts: string[] = [];
    for (const part of c.parts) {
      if (typeof part === 'string') {
        parts.push(part);
      } else if (part && typeof part === 'object') {
        const p = part as Record<string, unknown>;
        if (typeof p.text === 'string') parts.push(p.text);
      }
    }
    return parts.join('\n').trim();
  }
  if (typeof c.text === 'string') return c.text.trim();
  return '';
}

function parseChatGPTList(rawList: unknown[]): NormalizedConversation[] {
  const conversations: NormalizedConversation[] = [];

  for (let idx = 0; idx < rawList.length; idx++) {
    const conv = rawList[idx] as Record<string, unknown> | null;
    if (!conv || typeof conv !== 'object') continue;

    const convCreatedMs = toMs(conv.create_time ?? conv.update_time);
    const defaultModel =
      typeof conv.default_model_slug === 'string' ? conv.default_model_slug : undefined;

    const messages: NormalizedMessage[] = [];

    if (conv.mapping && typeof conv.mapping === 'object') {
      const mapping = conv.mapping as Record<string, Record<string, unknown>>;
      for (const node of Object.values(mapping)) {
        const msg = node?.message as Record<string, unknown> | undefined;
        if (!msg || typeof msg !== 'object') continue;

        const author = msg.author as Record<string, unknown> | undefined;
        const roleRaw = String(author?.role ?? '').toLowerCase();
        if (roleRaw !== 'user' && roleRaw !== 'assistant') continue;

        const text = extractOpenAIText(msg.content);
        if (!text && roleRaw === 'user') continue;

        const tsMs = toMs(msg.create_time) || convCreatedMs;
        if (!tsMs) continue;

        const metadata = msg.metadata as Record<string, unknown> | undefined;
        const model =
          typeof metadata?.model_slug === 'string'
            ? metadata.model_slug
            : roleRaw === 'assistant'
              ? defaultModel
              : undefined;

        messages.push({
          role: roleRaw,
          text,
          timestampMs: tsMs,
          model,
        });
      }
    }

    if (messages.length === 0) continue;
    messages.sort((a, b) => a.timestampMs - b.timestampMs);

    conversations.push({
      id: typeof conv.id === 'string' ? conv.id : `cgpt-${idx}`,
      title: typeof conv.title === 'string' && conv.title.trim() ? conv.title.trim() : 'Untitled',
      createdAtMs: convCreatedMs || messages[0].timestampMs,
      messages,
    });
  }

  return conversations;
}

export async function parseChatGPTExport(
  files: File[],
  onStatus: StatusCallback = () => {},
): Promise<NormalizedConversation[]> {
  const file = files[0];
  if (!file) throw new AdapterError('wrong_file');

  if (await isZipFile(file)) {
    onStatus('extracting');
    const zip = await JSZip.loadAsync(file);

    const candidates: JSZip.JSZipObject[] = [];
    if (zip.files['conversations.json']) {
      candidates.push(zip.files['conversations.json']);
    }
    for (const [path, entry] of Object.entries(zip.files)) {
      if (entry.dir || SKIP_BINARY_EXT.test(path)) continue;
      if (path === 'conversations.json') continue;
      if (/(^|\/)conversations\.json$/i.test(path)) {
        candidates.unshift(entry);
      } else {
        candidates.push(entry);
      }
    }

    onStatus('reading');
    for (const entry of candidates) {
      try {
        const txt = await entry.async('string');
        const parsed = JSON.parse(txt);
        const list = extractConversationList(parsed, ['mapping']);
        if (!list) continue;
        const conversations = parseChatGPTList(list);
        if (conversations.length > 0) return conversations;
      } catch {
        // Try next ZIP entry
      }
    }

    throw new AdapterError('no_conversations');
  }

  onStatus('reading');
  const jsonString = await file.text();
  let rawData: unknown;
  try {
    rawData = JSON.parse(jsonString);
  } catch {
    throw new AdapterError('invalid_json');
  }

  const rawList = extractConversationList(rawData, ['mapping']);
  if (!rawList) {
    throw new AdapterError('no_conversations');
  }

  const conversations = parseChatGPTList(rawList);
  if (conversations.length === 0) {
    throw new AdapterError('no_conversations');
  }

  return conversations;
}
