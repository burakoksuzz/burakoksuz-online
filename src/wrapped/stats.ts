import type {
  ArchetypeId,
  ClaudeExtras,
  ClaudeSourceMode,
  HabitWordId,
  NamedCount,
  NormalizedConversation,
  ThemeId,
  ThemeStat,
  WrappedPlatform,
  WrappedStats,
  YearSelection,
} from './types';

const GAP_CAP_MS = 15 * 60 * 1000; // 15 min max gap between consecutive messages

function toDateKey(ms: number): string {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function normalizeModelName(raw: string | undefined, platform: WrappedPlatform): string | null {
  if (!raw) return null;
  const m = raw.toLowerCase().trim();
  if (!m || m === 'claude' || m === 'claude-code' || m === 'unknown') return null;

  if (platform === 'chatgpt') {
    if (m.includes('gpt-5')) return 'GPT-5';
    if (m.includes('gpt-4.5')) return 'GPT-4.5';
    if (m.includes('gpt-4o-mini')) return 'GPT-4o mini';
    if (m.includes('gpt-4o') || m.includes('chatgpt-4o')) return 'GPT-4o';
    if (m.includes('o4-mini')) return 'o4-mini';
    if (m.includes('o3-mini')) return 'o3-mini';
    if (m.includes('o3')) return 'o3';
    if (m.includes('o1-mini')) return 'o1-mini';
    if (m.includes('o1')) return 'o1';
    if (m.includes('gpt-4-turbo') || m.includes('gpt-4')) return 'GPT-4';
    if (m.includes('text-davinci') || m.includes('gpt-3.5')) return 'GPT-3.5';
    if (m === 'auto') return 'Auto';
    return raw;
  }

  // Claude models (Opus, Sonnet, Haiku)
  if (m.includes('opus-4-5') || m.includes('opus-4.5')) return 'Claude Opus 4.5';
  if (m.includes('opus-4-1') || m.includes('opus-4.1')) return 'Claude Opus 4.1';
  if (m.includes('opus-4')) return 'Claude Opus 4';
  if (m.includes('sonnet-4-5') || m.includes('sonnet-4.5')) return 'Claude Sonnet 4.5';
  if (m.includes('sonnet-4')) return 'Claude Sonnet 4';
  if (m.includes('haiku-4-5') || m.includes('haiku-4.5')) return 'Claude Haiku 4.5';
  if (m.includes('3-7-sonnet') || m.includes('3.7-sonnet')) return 'Claude 3.7 Sonnet';
  if (m.includes('3-5-sonnet') || m.includes('3.5-sonnet')) return 'Claude 3.5 Sonnet';
  if (m.includes('3-5-haiku') || m.includes('3.5-haiku')) return 'Claude 3.5 Haiku';
  if (m.includes('3-opus') || m.includes('3.0-opus')) return 'Claude 3 Opus';
  if (m.includes('opus')) return 'Claude Opus';
  if (m.includes('sonnet')) return 'Claude Sonnet';
  if (m.includes('haiku')) return 'Claude Haiku';
  return raw;
}

const POLITE_REGEX =
  /\b(please|thanks|thank you|thx|appreciate|grateful|sorry|pardon|excuse me|lütfen|teşekkür|teşekkürler|sağ ol|sağol|rica ederim|eline sağlık|kolay gelsin|kusura bakma|affedersin)\b/i;

const HABIT_PATTERNS: Array<{ id: HabitWordId; regex: RegExp }> = [
  { id: 'urgent', regex: /\b(acil|hemen|çabuk|urgent|asap|quickly)\b/i },
  { id: 'short', regex: /\b(kısaca|özetle|kısa tut|briefly|tldr|summarize|short)\b/i },
  { id: 'error', regex: /\b(hata|çalışmıyor|bozuldu|error|bug|broken|failed)\b/i },
  { id: 'retry', regex: /\b(olmadı|tekrar|yanlış|baştan|didn't work|try again|wrong|still)\b/i },
  { id: 'thanks', regex: /\b(teşekkür|sağ ol|sağol|eline sağlık|thanks|thank you|thx)\b/i },
];

const THEME_PATTERNS: Array<{ id: ThemeId; regex: RegExp }> = [
  {
    id: 'coding',
    regex:
      /\b(code|bug|error|typescript|javascript|python|react|api|sql|git|docker|css|html|node|function|component|regex|kod|hata|yazılım|derle|sunucu|veritabanı|fonksiyon)\b/i,
  },
  {
    id: 'writing',
    regex:
      /\b(write|email|essay|blog|caption|post|rewrite|summarize|translate|tone|draft|yaz|metin|makale|özetle|çevir|e-posta|düzenle|senaryo|başlık)\b/i,
  },
  {
    id: 'learning',
    regex:
      /\b(explain|what is|how does|why|learn|study|teach|concept|example|difference|nedir|nasıl|neden|anlat|öğren|örnek|farkı|mantığı)\b/i,
  },
  {
    id: 'brainstorming',
    regex:
      /\b(idea|brainstorm|strategy|plan|roadmap|name|suggest|creative|pitch|fikir|strateji|plan|öner|yol haritası|isim|konsept)\b/i,
  },
  {
    id: 'data',
    regex:
      /\b(data|excel|csv|chart|metric|sql|analytics|table|formula|report|veri|analiz|tablo|grafik|rapor|istatistik|formül)\b/i,
  },
  {
    id: 'business',
    regex:
      /\b(cv|resume|interview|startup|product|marketing|sales|client|contract|pricing|iş|mülakat|ürün|pazarlama|satış|müşteri|fiyat|sunum)\b/i,
  },
  {
    id: 'creative',
    regex:
      /\b(design|ui|ux|logo|color|prompt|image|video|animation|figma|tasarım|renk|görsel|video|animasyon|arayüz|illüstrasyon)\b/i,
  },
  {
    id: 'daily',
    regex:
      /\b(recipe|travel|workout|book|movie|gift|health|sleep|yemek|tarif|seyahat|kitap|film|spor|hediye|günlük)\b/i,
  },
];

function computeLongestStreak(dayKeys: string[]): number {
  if (dayKeys.length === 0) return 0;
  const sorted = [...new Set(dayKeys)].sort();
  let best = 1;
  let cur = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = Date.parse(`${sorted[i - 1]}T00:00:00Z`);
    const next = Date.parse(`${sorted[i]}T00:00:00Z`);
    const diffDays = Math.round((next - prev) / 86_400_000);
    if (diffDays === 1) {
      cur++;
      if (cur > best) best = cur;
    } else if (diffDays > 1) {
      cur = 1;
    }
  }
  return best;
}

function resolveArchetype(params: {
  peakHour: number;
  politenessScore: number;
  topTheme: ThemeId | undefined;
  longestStreak: number;
  avgMsgsPerConvo: number;
  sourceMode: ClaudeSourceMode | 'standard';
}): ArchetypeId {
  const { peakHour, politenessScore, topTheme, longestStreak, avgMsgsPerConvo, sourceMode } = params;
  if (peakHour >= 22 || peakHour <= 4) return 'midnight_architect';
  if (sourceMode === 'claude-code' || topTheme === 'coding') return 'code_alchemist';
  if (politenessScore >= 32) return 'polite_strategist';
  if (longestStreak >= 14) return 'sprint_operator';
  if (avgMsgsPerConvo >= 14 || topTheme === 'data') return 'deep_researcher';
  return 'curious_polymath';
}

function topCounts(map: Record<string, number>, limit = 6): NamedCount[] {
  return Object.entries(map)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([name, count]) => ({ name, count }));
}

export function computeWrappedStats(
  conversations: NormalizedConversation[],
  platform: WrappedPlatform,
  sourceMode: ClaudeSourceMode | 'standard',
  requestedYear?: YearSelection,
  extras?: ClaudeExtras,
): WrappedStats {
  const yearCounts: Record<number, number> = {};
  let earliestMs = Infinity;

  for (const conv of conversations) {
    for (const msg of conv.messages) {
      if (!msg.timestampMs) continue;
      if (msg.timestampMs < earliestMs) earliestMs = msg.timestampMs;
      const y = new Date(msg.timestampMs).getFullYear();
      if (y >= 2020 && y <= 2030) {
        yearCounts[y] = (yearCounts[y] ?? 0) + 1;
      }
    }
  }

  const availableYears = Object.keys(yearCounts)
    .map(Number)
    .sort((a, b) => b - a);

  const resolvedYear: YearSelection =
    requestedYear === 'all'
      ? 'all'
      : typeof requestedYear === 'number' && yearCounts[requestedYear]
        ? requestedYear
        : availableYears[0] ?? new Date().getFullYear();

  const hourlyDistribution = Array.from({ length: 24 }, () => 0);
  const weekdayDistribution = Array.from({ length: 7 }, () => 0);
  const dailyCounts: Record<string, number> = {};
  const modelCounts: Record<string, number> = {};
  const themeCounts: Record<ThemeId, number> = {
    coding: 0,
    writing: 0,
    learning: 0,
    brainstorming: 0,
    data: 0,
    business: 0,
    creative: 0,
    daily: 0,
  };

  let totalConversations = 0;
  let totalMessages = 0;
  let userMessages = 0;
  let assistantMessages = 0;
  let totalWords = 0;
  let politeCount = 0;
  let activeMs = 0;
  let prevYearMsgs = 0;
  let firstPrompt: string | null = null;
  let firstPromptMs = Infinity;
  let longestPromptWords = 0;
  let longestConversationTitle: string | null = null;
  let longestConversationMessages = 0;
  let bestNightRank = -1;
  let latestNightTime: string | null = null;
  const habitCounts: Record<HabitWordId, number> = {
    urgent: 0,
    short: 0,
    error: 0,
    retry: 0,
    thanks: 0,
  };

  for (const conv of conversations) {
    const msgsInScope = conv.messages.filter((m) => {
      if (!m.timestampMs) return false;
      if (resolvedYear === 'all') return true;
      return new Date(m.timestampMs).getFullYear() === resolvedYear;
    });

    if (typeof resolvedYear === 'number') {
      prevYearMsgs += conv.messages.filter(
        (m) => m.timestampMs && new Date(m.timestampMs).getFullYear() === resolvedYear - 1,
      ).length;
    }

    if (msgsInScope.length === 0) continue;

    totalConversations++;
    if (msgsInScope.length > longestConversationMessages) {
      longestConversationMessages = msgsInScope.length;
      longestConversationTitle = conv.title;
    }

    let lastTs = 0;
    for (const msg of msgsInScope) {
      totalMessages++;
      const d = new Date(msg.timestampMs);
      const dk = toDateKey(msg.timestampMs);
      dailyCounts[dk] = (dailyCounts[dk] ?? 0) + 1;

      hourlyDistribution[d.getHours()]++;
      // Convert JS getDay() (0=Sun..6=Sat) to 0=Mon..6=Sun
      const wd = (d.getDay() + 6) % 7;
      weekdayDistribution[wd]++;

      if (lastTs > 0 && msg.timestampMs > lastTs) {
        activeMs += Math.min(msg.timestampMs - lastTs, GAP_CAP_MS);
      } else if (lastTs === 0) {
        activeMs += 90_000; // 1.5 min baseline for opening a conversation
      }
      if (msg.timestampMs > lastTs) lastTs = msg.timestampMs;

      if (msg.role === 'user') {
        userMessages++;
        const msgWords = countWords(msg.text);
        totalWords += msgWords;
        if (msgWords > longestPromptWords) longestPromptWords = msgWords;

        if (msg.timestampMs < firstPromptMs && msg.text.trim()) {
          firstPromptMs = msg.timestampMs;
          firstPrompt = msg.text.trim().slice(0, 140);
        }

        if (POLITE_REGEX.test(msg.text)) {
          politeCount++;
        }

        const hr = d.getHours();
        if (hr >= 23 || hr <= 4) {
          const rank = (hr >= 23 ? hr - 23 : hr + 1) * 60 + d.getMinutes();
          if (rank > bestNightRank) {
            bestNightRank = rank;
            latestNightTime = `${String(hr).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
          }
        }

        for (const h of HABIT_PATTERNS) {
          if (h.regex.test(msg.text)) {
            habitCounts[h.id]++;
          }
        }

        for (const pattern of THEME_PATTERNS) {
          if (pattern.regex.test(msg.text)) {
            themeCounts[pattern.id]++;
          }
        }
      } else {
        assistantMessages++;
        const modelLabel = normalizeModelName(msg.model, platform);
        if (modelLabel) {
          modelCounts[modelLabel] = (modelCounts[modelLabel] ?? 0) + 1;
        }
      }
    }
  }

  const activeDayKeys = Object.keys(dailyCounts);
  const activeDays = activeDayKeys.length;
  const longestStreak = computeLongestStreak(activeDayKeys);

  let peakDay: { date: string; count: number } | null = null;
  for (const [date, count] of Object.entries(dailyCounts)) {
    if (!peakDay || count > peakDay.count) {
      peakDay = { date, count };
    }
  }

  let peakHour = 14;
  let maxHourVal = -1;
  hourlyDistribution.forEach((val, idx) => {
    if (val > maxHourVal) {
      maxHourVal = val;
      peakHour = idx;
    }
  });

  let peakWeekday = 0;
  let maxWdVal = -1;
  weekdayDistribution.forEach((val, idx) => {
    if (val > maxWdVal) {
      maxWdVal = val;
      peakWeekday = idx;
    }
  });

  const topModels = topCounts(modelCounts, 5);
  const politenessScore =
    userMessages > 0 ? Math.min(100, Math.round((politeCount / userMessages) * 100)) : 0;

  const totalThemeHits = Object.values(themeCounts).reduce((sum, n) => sum + n, 0);
  const themes: ThemeStat[] = (Object.entries(themeCounts) as Array<[ThemeId, number]>)
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, count]) => ({
      id,
      count,
      pct: totalThemeHits > 0 ? Math.round((count / totalThemeHits) * 100) : 0,
    }));

  const yoyGrowthPct =
    typeof resolvedYear === 'number' && prevYearMsgs > 0
      ? Math.round(((totalMessages - prevYearMsgs) / prevYearMsgs) * 100)
      : null;

  const firstConversationDate = Number.isFinite(earliestMs) ? toDateKey(earliestMs) : null;
  const daysSinceFirst = Number.isFinite(earliestMs)
    ? Math.max(1, Math.floor((Date.now() - earliestMs) / 86_400_000))
    : 0;

  const avgMsgsPerConvo = totalConversations > 0 ? totalMessages / totalConversations : 0;
  const archetype = resolveArchetype({
    peakHour,
    politenessScore,
    topTheme: themes[0]?.id,
    longestStreak,
    avgMsgsPerConvo,
    sourceMode,
  });

  // Merge Claude extras (filtered by year if available)
  let scopedExtras: Partial<WrappedStats> = {};
  if (extras && platform === 'claude') {
    if (typeof resolvedYear === 'number' && extras.yearly?.[resolvedYear]) {
      const y = extras.yearly[resolvedYear];
      scopedExtras = {
        artifactsCount: y.artifactsCount,
        webSearchesCount: y.webSearchesCount,
        projectsCount: extras.projectsCount,
        attachmentsCount: extras.attachmentsCount,
        memoriesCount: extras.memoriesCount,
        toolCalls: y.toolCalls,
        topTools: topCounts(y.tools, 5),
        topLanguages: topCounts(y.languages, 5),
        topSkills: topCounts(y.skills, 5),
        totalTokens: y.totalTokens,
        estimatedApiCostUsd: Math.round(y.estimatedApiCostUsd * 100) / 100,
      };
    } else {
      scopedExtras = {
        artifactsCount: extras.artifactsCount,
        webSearchesCount: extras.webSearchesCount,
        projectsCount: extras.projectsCount,
        attachmentsCount: extras.attachmentsCount,
        memoriesCount: extras.memoriesCount,
        toolCalls: extras.toolCalls,
        topTools: extras.topTools,
        topLanguages: extras.topLanguages,
        topSkills: extras.topSkills,
        totalTokens: extras.totalTokens,
        estimatedApiCostUsd: extras.estimatedApiCostUsd,
      };
    }
  }

  return {
    platform,
    sourceMode,
    year: resolvedYear,
    availableYears,
    firstConversationDate,
    daysSinceFirst,
    totalConversations,
    totalMessages,
    userMessages,
    assistantMessages,
    totalWords,
    estimatedHours: Math.max(1, Math.round(activeMs / 3_600_000)),
    activeDays,
    longestStreak,
    yoyGrowthPct,
    hourlyDistribution,
    weekdayDistribution,
    dailyCounts,
    peakDay,
    peakHour,
    peakWeekday,
    topModels,
    politenessScore,
    politeCount,
    themes,
    archetype,
    firstPrompt,
    longestPromptWords,
    longestConversationTitle,
    longestConversationMessages,
    receipts: {
      latestNightTime,
      novelsEquivalent: Math.max(0.1, Math.round((totalWords / 50_000) * 10) / 10),
      habitWords: (Object.entries(habitCounts) as Array<[HabitWordId, number]>)
        .filter(([, count]) => count > 0)
        .sort((a, b) => b[1] - a[1])
        .map(([id, count]) => ({ id, count })),
      robotUprisingStatus:
        politenessScore >= 25 ? 'safe' : politenessScore >= 10 ? 'neutral' : 'risky',
    },
    ...scopedExtras,
  };
}
