export type WrappedPlatform = 'chatgpt' | 'claude';
export type WrappedLang = 'tr' | 'en';
export type ClaudeSourceMode = 'web-export' | 'claude-code';
export type ShareThemeId =
  | 'lime_ripple'
  | 'coral_prism'
  | 'neon_contour'
  | 'rose_heat'
  | 'party_glow'
  | 'album_crate';
export type ShareAspect = 'story' | 'square';
export type YearSelection = number | 'all';
export type HabitWordId = 'urgent' | 'short' | 'error' | 'retry' | 'thanks';

export interface WrappedReceipts {
  latestNightTime: string | null;
  novelsEquivalent: number;
  habitWords: Array<{ id: HabitWordId; count: number }>;
  robotUprisingStatus: 'safe' | 'neutral' | 'risky';
}

export interface ClaudeManifestLink {
  filename: string;
  url: string;
  category: string;
}

export interface NormalizedMessage {
  role: 'user' | 'assistant';
  text: string;
  timestampMs: number;
  model?: string;
}

export interface NormalizedConversation {
  id: string;
  title: string;
  createdAtMs: number;
  messages: NormalizedMessage[];
  projectName?: string;
}

export interface NamedCount {
  name: string;
  count: number;
}

export interface ClaudeExtras {
  artifactsCount: number;
  webSearchesCount: number;
  projectsCount: number;
  attachmentsCount: number;
  memoriesCount: number;
  toolCalls: number;
  topTools: NamedCount[];
  topLanguages: NamedCount[];
  topSkills: NamedCount[];
  totalTokens: number;
  estimatedApiCostUsd: number;
  /** Optional per-year token/cost/tool breakdowns for accurate year filtering */
  yearly?: Record<
    number,
    {
      artifactsCount: number;
      webSearchesCount: number;
      toolCalls: number;
      tools: Record<string, number>;
      languages: Record<string, number>;
      skills: Record<string, number>;
      totalTokens: number;
      estimatedApiCostUsd: number;
    }
  >;
}

export type ArchetypeId =
  | 'midnight_architect'
  | 'polite_strategist'
  | 'code_alchemist'
  | 'curious_polymath'
  | 'sprint_operator'
  | 'deep_researcher';

export type ThemeId =
  | 'coding'
  | 'writing'
  | 'learning'
  | 'brainstorming'
  | 'data'
  | 'business'
  | 'creative'
  | 'daily';

export interface ThemeStat {
  id: ThemeId;
  count: number;
  pct: number;
}

export interface WrappedStats {
  platform: WrappedPlatform;
  sourceMode: ClaudeSourceMode | 'standard';
  year: YearSelection;
  availableYears: number[];
  firstConversationDate: string | null; // ISO date YYYY-MM-DD
  daysSinceFirst: number;
  totalConversations: number;
  totalMessages: number;
  userMessages: number;
  assistantMessages: number;
  totalWords: number;
  estimatedHours: number;
  activeDays: number;
  longestStreak: number;
  yoyGrowthPct: number | null;
  hourlyDistribution: number[]; // length 24
  weekdayDistribution: number[]; // length 7 (0 = Monday .. 6 = Sunday)
  dailyCounts: Record<string, number>; // YYYY-MM-DD -> message count
  peakDay: { date: string; count: number } | null;
  peakHour: number;
  peakWeekday: number; // 0 = Monday .. 6 = Sunday
  topModels: NamedCount[];
  politenessScore: number; // 0-100
  politeCount: number;
  themes: ThemeStat[];
  archetype: ArchetypeId;
  firstPrompt: string | null;
  longestPromptWords: number;
  longestConversationTitle: string | null;
  longestConversationMessages: number;
  receipts: WrappedReceipts;
  isDemo?: boolean;
  // Optional Claude-specific metrics
  artifactsCount?: number;
  webSearchesCount?: number;
  projectsCount?: number;
  attachmentsCount?: number;
  memoriesCount?: number;
  toolCalls?: number;
  topTools?: NamedCount[];
  topLanguages?: NamedCount[];
  topSkills?: NamedCount[];
  totalTokens?: number;
  estimatedApiCostUsd?: number;
}

export type WorkerRequest =
  | {
      type: 'parse';
      requestId: number;
      platform: WrappedPlatform;
      sourceMode: ClaudeSourceMode | 'standard';
      files: File[];
      targetYear?: YearSelection;
    }
  | {
      type: 'recompute';
      requestId: number;
      targetYear: YearSelection;
    };

export type WorkerResponse =
  | {
      type: 'status';
      requestId: number;
      messageKey: 'extracting' | 'reading' | 'computing' | 'scanning_jsonl';
      detail?: string;
    }
  | {
      type: 'result';
      requestId: number;
      stats: WrappedStats;
    }
  | {
      type: 'manifest';
      requestId: number;
      links: ClaudeManifestLink[];
      createdAt?: string;
    }
  | {
      type: 'error';
      requestId: number;
      errorKey: 'wrong_file' | 'no_conversations' | 'empty_year' | 'invalid_json' | 'no_jsonl';
      detail?: string;
    };
