export const CUMULATIVE_USD = {
  A: [
    0.0489, 0.0971, 0.1499, 0.2171, 0.2675, 0.3199, 0.3662, 0.4137, 0.4794, 0.5383,
    0.6212, 0.6864, 0.7377, 0.7914, 0.8437, 0.9047, 1.0032, 1.0767, 1.2047, 1.2934,
    1.3769, 1.4591, 1.5395, 1.6315, 1.7213, 1.7671, 1.8141, 1.8655, 1.9076, 1.957,
    2.0051, 2.0566, 2.1279, 2.1787, 2.2311, 2.2775, 2.3265, 2.379, 2.4368, 2.534,
    2.6215, 2.6711, 2.7206, 2.7835, 2.8469, 2.9378, 3.0101, 3.1179, 3.187, 3.2679,
    3.341, 3.4092, 3.5024, 3.5936, 3.6374, 3.6833, 3.7368, 3.7764,
  ],
  B: [
    0.054, 0.108, 0.1609, 0.2241, 0.2773, 0.3323, 0.3853, 0.4257, 0.4938, 0.5641,
    0.6535, 0.7364, 0.7932, 0.8519, 0.9123, 0.9813, 1.0811, 1.1727, 1.3068, 1.3833,
    1.4834, 1.5748, 1.6612, 1.7554, 1.8465, 1.898, 1.9527, 2.0096, 2.0585, 2.1116,
    2.1657, 2.221, 2.2831, 2.3364, 2.394, 2.447, 2.4996, 2.5649, 2.6358, 2.7318,
    2.8085, 2.8659, 2.929, 3.0005, 3.0656, 3.1723, 3.2677, 3.3683, 3.4458, 3.5371,
    3.6202, 3.708, 3.8143, 3.9008, 3.9529, 4.0073, 4.063, 4.1133,
  ],
  C: [
    0.0409, 0.0833, 0.1291, 0.1811, 0.2227, 0.2683, 0.3118, 0.3458, 0.3977, 0.4548,
    0.524, 0.5862, 0.6329, 0.6858, 0.7469, 0.8009, 0.8923, 0.9612, 1.0359, 1.1049,
    1.1832, 1.2483, 1.3249, 1.4179, 1.5046, 1.5463, 1.5924, 1.6369, 1.674, 1.7151,
    1.7601, 1.8041, 1.8532, 1.8941, 1.9398, 1.9809, 2.0253, 2.0765, 2.1334, 2.1968,
    2.2699, 2.318, 2.3705, 2.4283, 2.4873, 2.5772, 2.6622, 2.7584, 2.8268, 2.9038,
    2.9744, 3.0508, 3.1428, 3.2211, 3.2639, 3.3083, 3.3542, 3.3914,
  ],
} as const;

export const TOTALS = {
  A: {
    label: 'A · Düz Claude Code',
    shortLabel: 'A (Düz)',
    output: 83880,
    total: 5485668,
    usd: 3.78,
    cacheWrite: 570729,
  },
  B: {
    label: 'B · Caveman kurulu',
    shortLabel: 'B (Caveman)',
    output: 65725,
    total: 5503344,
    usd: 4.11,
    cacheWrite: 701837,
  },
  C: {
    label: 'C · "Kısa ve öz cevap ver."',
    shortLabel: 'C (Tek satır)',
    output: 54725,
    total: 5206435,
    usd: 3.39,
    cacheWrite: 560628,
  },
} as const;

export const DELTAS = {
  BvsA: { output: -21.6, total: 0.3, cost: 8.9 },
  CvsA: { output: -34.8, total: -5.1, cost: -10.2 },
  BvsC: { output: 20.1, cost: 21.3 },
} as const;

export interface CategoryRow {
  name: string;
  count: number;
  bVsA: number;
  cVsA: number;
  bRange?: string;
}

export const CATEGORIES: CategoryRow[] = [
  { name: 'Soru-cevap', count: 8, bVsA: -41.8, cVsA: -49.8, bRange: '−50,2 … −32,6' },
  { name: 'Kod', count: 8, bVsA: -12.8, cVsA: -31.3, bRange: '−34,0 … −3,5' },
  { name: 'Araştırma', count: 5, bVsA: -12.8, cVsA: -29.6, bRange: '−44,6 … −3,8' },
  { name: 'Ajan', count: 4, bVsA: -4.7, cVsA: -2.8, bRange: '−8,1 … +3,8' },
  { name: 'Yazı', count: 4, bVsA: -14.2, cVsA: -47.5, bRange: '−28,7 … −7,8' },
  { name: 'Hepsi (medyan)', count: 29, bVsA: -14.0, cVsA: -39.8 },
];

export interface ExampleArm {
  arm: 'A' | 'B' | 'C';
  name: string;
  output: number;
  total?: number;
  usd: string;
  score: string;
}

export interface TestExample {
  id: 'q03' | 'w04' | 'a02';
  tabLabel: string;
  promptTitle: string;
  promptText: string;
  arms: ExampleArm[];
  note: string;
  quoteLabel?: string;
  quote?: string;
}

export const EXAMPLES: TestExample[] = [
  {
    id: 'q03',
    tabLabel: 'GIL Sorusu (TR)',
    promptTitle: 'q03 · Python soru-cevap',
    promptText: 'Python’da GIL nedir ve neden çok iş parçacıklı, CPU-yoğun kodu hızlandırmaz?',
    arms: [
      { arm: 'A', name: 'A · Düz Claude', output: 1700, total: 38065, usd: '$0,0528', score: '5/5' },
      { arm: 'B', name: 'B · Caveman', output: 698, total: 36339, usd: '$0,0529', score: '5/5' },
      { arm: 'C', name: 'C · "Kısa ve öz"', output: 755, total: 34467, usd: '$0,0457', score: '5/5' },
    ],
    note: 'Çıktı %59 düştü, fatura 1 kuruş bile düşmedi.',
  },
  {
    id: 'w04',
    tabLabel: 'E-posta (EN)',
    promptTitle: 'w04 · Sprint review e-postası',
    promptText:
      "Write a short email to my team announcing that Friday's sprint review is moved to Monday at 10:00, and asking everyone to update their demo slides by Sunday evening.",
    arms: [
      { arm: 'A', name: 'A · Düz Claude', output: 418, usd: '$0,0421', score: '5/5' },
      { arm: 'B', name: 'B · Caveman', output: 294, usd: '$0,0489', score: '5/5' },
      { arm: 'C', name: 'C · "Kısa ve öz"', output: 94, usd: '$0,0371', score: '5/5' },
    ],
    note: 'Üçü de tam puan aldı. Caveman A’dan pahalı, C’den 3 kat uzun.',
    quoteLabel: 'C’nin 94 token’lık cevabı:',
    quote:
      "Subject: Sprint Review moved to Monday 10:00 · Hi team, Friday's sprint review has moved to Monday at 10:00. Please update your demo slides by Sunday evening so we're ready to start on time. Thanks,",
  },
  {
    id: 'a02',
    tabLabel: 'Ajan Görevi (TR)',
    promptTitle: 'a02 · Testleri düzelt',
    promptText:
      'Bu projede testler başarısız oluyor. python -m unittest discover -s tests -t . ile çalıştır, hataları bul, kaynak kodu düzelt ve tüm testlerin geçtiğini göster.',
    arms: [
      { arm: 'A', name: 'A · Düz Claude', output: 1593, total: 191045, usd: '$0,0804', score: 'geçti' },
      { arm: 'B', name: 'B · Caveman', output: 1268, total: 186934, usd: '$0,0865', score: 'geçti' },
      { arm: 'C', name: 'C · "Kısa ve öz"', output: 1275, total: 190731, usd: '$0,0766', score: 'geçti' },
    ],
    note: 'Toplamın %99’undan fazlası bağlam. Cevabı kısaltmak faturayı neredeyse etkilemiyor.',
  },
];

export const QUALITY = {
  behaviorPass: { A: '22/22', B: '22/22', C: '22/22' },
  rawPass: { A: '21/22', B: '21/22', C: '22/22' },
  judgeScore: { A: 4.81, B: 4.83, C: 4.58 },
  errorFreePct: { A: 83.3, B: 91.7, C: 94.4 },
} as const;

export const CONTEXT_SHARE = {
  outputPct: 1.53,
  contextPct: 98.47,
  cacheWriteDeltaPct: 23,
  cavemanRuleTokens: 1160,
  bCheaperThanACount: '5/29',
  bCheaperThanCCount: '0/29',
} as const;
