import type { WrappedLang, WrappedPlatform, WrappedStats, YearSelection } from './types';

function generateDailyCounts(year: number, density: number): Record<string, number> {
  const counts: Record<string, number> = {};
  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const dayIdx = Math.floor((d.getTime() - start.getTime()) / 86_400_000);
    const wave = Math.sin(dayIdx * 0.27) + Math.cos(dayIdx * 0.11);
    if (wave > density) {
      const k = `${year}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      counts[k] = Math.max(2, Math.round((wave + 1.8) * 9));
    }
  }
  return counts;
}

export function getDemoStats(
  platform: WrappedPlatform,
  lang: WrappedLang,
  year: YearSelection = 2026,
): WrappedStats {
  const targetYearNum = year === 'all' ? 2026 : year;
  const multiplier = year === 'all' ? 1.85 : year === 2025 ? 0.72 : 1;

  if (platform === 'chatgpt') {
    const dailyCounts = generateDailyCounts(targetYearNum, -0.35);
    return {
      platform: 'chatgpt',
      sourceMode: 'standard',
      year,
      availableYears: [2026, 2025],
      firstConversationDate: '2024-02-14',
      daysSinceFirst: 1025,
      totalConversations: Math.round(418 * multiplier),
      totalMessages: Math.round(6420 * multiplier),
      userMessages: Math.round(3180 * multiplier),
      assistantMessages: Math.round(3240 * multiplier),
      totalWords: Math.round(118400 * multiplier),
      estimatedHours: Math.round(142 * multiplier),
      activeDays: year === 'all' ? 394 : 214,
      longestStreak: 23,
      yoyGrowthPct: year === 'all' ? null : year === 2026 ? 48 : 31,
      hourlyDistribution: [
        95, 62, 34, 18, 12, 16, 38, 84, 190, 340, 460, 490, 380, 410, 520, 495, 440, 390, 350, 420,
        485, 510, 440, 220,
      ],
      weekdayDistribution: [940, 1080, 1120, 1010, 890, 680, 700],
      dailyCounts,
      peakDay: { date: `${targetYearNum}-10-14`, count: 64 },
      peakHour: 14,
      peakWeekday: 2,
      topModels: [
        { name: 'GPT-4o', count: Math.round(2180 * multiplier) },
        { name: 'o3', count: Math.round(610 * multiplier) },
        { name: 'GPT-5', count: Math.round(310 * multiplier) },
        { name: 'GPT-4o mini', count: Math.round(140 * multiplier) },
      ],
      politenessScore: 34,
      politeCount: Math.round(1081 * multiplier),
      themes: [
        { id: 'coding', count: 1120, pct: 35 },
        { id: 'writing', count: 760, pct: 24 },
        { id: 'brainstorming', count: 540, pct: 17 },
        { id: 'learning', count: 450, pct: 14 },
        { id: 'data', count: 310, pct: 10 },
      ],
      archetype: 'polite_strategist',
      firstPrompt:
        lang === 'tr'
          ? 'İstanbul’dan Lizbon’a 5 günlük sakin bir rota çıkarır mısın, iyi kahveciler dahil?'
          : 'Can you plan a relaxed 5-day Lisbon itinerary with specialty coffee spots?',
      longestConversationTitle:
        lang === 'tr'
          ? 'Fintech Ürün Yol Haritası & KPI Takibi'
          : 'Fintech Product Roadmap & KPI Tracking',
      longestPromptWords: 184,
      longestConversationMessages: 148,
      receipts: {
        latestNightTime: '02:47',
        novelsEquivalent: Math.max(0.1, Math.round((Math.round(118400 * multiplier) / 50_000) * 10) / 10),
        habitWords: [
          { id: 'thanks', count: Math.round(412 * multiplier) },
          { id: 'short', count: Math.round(198 * multiplier) },
          { id: 'urgent', count: Math.round(84 * multiplier) },
          { id: 'error', count: Math.round(62 * multiplier) },
          { id: 'retry', count: Math.round(39 * multiplier) },
        ],
        robotUprisingStatus: 'safe',
      },
      isDemo: true,
    };
  }

  // Claude sample (includes Claude Code + Web extras)
  const dailyCounts = generateDailyCounts(targetYearNum, -0.45);
  return {
    platform: 'claude',
    sourceMode: 'claude-code',
    year,
    availableYears: [2026, 2025],
    firstConversationDate: '2024-06-08',
    daysSinceFirst: 910,
    totalConversations: Math.round(312 * multiplier),
    totalMessages: Math.round(7840 * multiplier),
    userMessages: Math.round(3410 * multiplier),
    assistantMessages: Math.round(4430 * multiplier),
    totalWords: Math.round(146200 * multiplier),
    estimatedHours: Math.round(186 * multiplier),
    activeDays: year === 'all' ? 352 : 228,
    longestStreak: 29,
    yoyGrowthPct: year === 'all' ? null : year === 2026 ? 67 : 42,
    hourlyDistribution: [
      180, 145, 92, 48, 22, 18, 28, 72, 165, 310, 420, 445, 390, 430, 470, 510, 480, 410, 395, 450,
      540, 620, 690, 490,
    ],
    weekdayDistribution: [1120, 1280, 1190, 1340, 1080, 890, 940],
    dailyCounts,
    peakDay: { date: `${targetYearNum}-11-03`, count: 78 },
    peakHour: 22,
    peakWeekday: 3,
    topModels: [
      { name: 'Claude Sonnet 4.5', count: Math.round(2840 * multiplier) },
      { name: 'Claude Opus 4.1', count: Math.round(920 * multiplier) },
      { name: 'Claude 3.7 Sonnet', count: Math.round(490 * multiplier) },
      { name: 'Claude Haiku 4.5', count: Math.round(180 * multiplier) },
    ],
    politenessScore: 28,
    politeCount: Math.round(954 * multiplier),
    themes: [
      { id: 'coding', count: 1680, pct: 49 },
      { id: 'creative', count: 620, pct: 18 },
      { id: 'learning', count: 480, pct: 14 },
      { id: 'data', count: 380, pct: 11 },
      { id: 'writing', count: 250, pct: 8 },
    ],
    archetype: 'midnight_architect',
    firstPrompt:
      lang === 'tr'
        ? 'Python’da 2 milyon satırlık CSV dosyasını RAM’i şişirmeden nasıl temizlerim?'
        : 'How can I clean a 2M-row CSV file in Python without blowing up memory?',
    longestConversationTitle:
      lang === 'tr'
        ? 'Gerçek Zamanlı Veri Akışı & Performans Optimizasyonu'
        : 'Real-Time Data Pipeline & Performance Tuning',
    longestPromptWords: 246,
    longestConversationMessages: 192,
    receipts: {
      latestNightTime: '03:42',
      novelsEquivalent: Math.max(0.1, Math.round((Math.round(146200 * multiplier) / 50_000) * 10) / 10),
      habitWords: [
        { id: 'error', count: Math.round(310 * multiplier) },
        { id: 'thanks', count: Math.round(284 * multiplier) },
        { id: 'retry', count: Math.round(142 * multiplier) },
        { id: 'short', count: Math.round(96 * multiplier) },
        { id: 'urgent', count: Math.round(54 * multiplier) },
      ],
      robotUprisingStatus: 'safe',
    },
    isDemo: true,
    artifactsCount: Math.round(64 * multiplier),
    webSearchesCount: Math.round(118 * multiplier),
    projectsCount: 14,
    attachmentsCount: Math.round(86 * multiplier),
    memoriesCount: 22,
    toolCalls: Math.round(2490 * multiplier),
    topTools: [
      { name: 'Read', count: Math.round(890 * multiplier) },
      { name: 'Edit', count: Math.round(670 * multiplier) },
      { name: 'Bash', count: Math.round(520 * multiplier) },
      { name: 'Grep', count: Math.round(260 * multiplier) },
      { name: 'Write', count: Math.round(150 * multiplier) },
    ],
    topLanguages: [
      { name: 'TypeScript', count: Math.round(940 * multiplier) },
      { name: 'CSS', count: Math.round(310 * multiplier) },
      { name: 'Python', count: Math.round(220 * multiplier) },
      { name: 'JSON', count: Math.round(140 * multiplier) },
    ],
    topSkills: [
      { name: '/compact', count: Math.round(42 * multiplier) },
      { name: '/plan', count: Math.round(28 * multiplier) },
      { name: '/review', count: Math.round(19 * multiplier) },
    ],
    totalTokens: Math.round(18_420_000 * multiplier),
    estimatedApiCostUsd: Math.round(142.6 * multiplier * 100) / 100,
  };
}
