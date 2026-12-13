export type RamTier = 'all' | '4-6' | '8' | '12-16' | '24-32' | '64+';
export type DiskType = 'all' | 'hdd' | 'sata' | 'nvme';

export interface SummaryModelItem {
  id: string;
  modelId: string;
  ramLabel: string;
  diskLabel: string;
  diskSize: string;
  ramMinComfort: string;
  speedSummary: string;
  useCase: string;
  ramTiers: Exclude<RamTier, 'all'>[];
  disks: Exclude<DiskType, 'all'>[];
  category: 'ram' | 'ssd';
}

export interface FullCatalogModel {
  name: string;
  modelId: string;
  group: 'ram' | 'ssd' | 'extra';
  type?: string;
  downloadSize: string;
  freeDisk?: string;
  ramMinComfort: string;
  diskReq?: string;
  speed: string;
  note: string;
  ramTiers: Exclude<RamTier, 'all'>[];
  disks: Exclude<DiskType, 'all'>[];
}

export interface DiskSpeedRow {
  type: string;
  shortLabel: string;
  readSpeedLabel: string;
  readSpeedNum: number;
  maxSpeedNum?: number;
  suitableFor: string;
  criticalNote: string;
}

export interface DecisionMatrixRow {
  ramTier: Exclude<RamTier, 'all'>;
  ramLabel: string;
  hddSata: string;
  singleNvme: string;
  nvmeGpu: string;
}

export interface GpuSpeedDatum {
  model: string;
  cpu: number;
  vulkan: number;
  cuda: number;
}

export interface LadderDatum {
  hardware: string;
  speedLabel: string;
  speedValue: number;
  note: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface DiagramItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  width: number;
  height: number;
}

export interface ScreenshotItem {
  id: string;
  tabLabel: string;
  title: string;
  desc: string;
  src: string;
  width: number;
  height: number;
}

export interface SetupFlagRow {
  flag: string;
  desc: string;
}

export interface TroubleshootRow {
  issue: string;
  solution: string;
}

export const COLIBRI_LINKS = {
  repo: 'https://github.com/JustVugg/colibri',
  releases: 'https://github.com/JustVugg/colibri/releases',
  site: 'https://justvugg.github.io/colibri',
  discord: 'https://discord.gg/RXV83nSZdk',
  instagramPost: 'https://www.instagram.com/p/Dg5TSAPKS0S/',
  sourceCredit: 'JustVugg/colibri (Apache-2.0)',
};

export const RAM_FILTER_OPTIONS: { id: RamTier; label: string }[] = [
  { id: 'all', label: 'Tüm RAM' },
  { id: '4-6', label: '4-6 GB' },
  { id: '8', label: '8 GB' },
  { id: '12-16', label: '12-16 GB' },
  { id: '24-32', label: '24-32 GB' },
  { id: '64+', label: '64 GB+' },
];

export const DISK_FILTER_OPTIONS: { id: DiskType; label: string }[] = [
  { id: 'all', label: 'Tüm Diskler' },
  { id: 'hdd', label: 'HDD' },
  { id: 'sata', label: 'SATA SSD' },
  { id: 'nvme', label: 'NVMe SSD' },
];

export const HERO_TRUST_CARDS = [
  {
    value: '56.000+',
    label: 'GitHub Yıldızı',
    sub: 'Aktif açık kaynak proje',
  },
  {
    value: 'GPU Şart Değil',
    label: 'Ekran Kartı Zorunlu Değil',
    sub: 'CPU, Vulkan, CUDA, Metal',
  },
  {
    value: '%100 Yerel',
    label: 'Tamamen Yerel',
    sub: 'Verin bilgisayardan dışarı çıkmaz',
  },
  {
    value: 'Tek Dosya',
    label: 'Tek Dosya Kurulum',
    sub: 'START-HERE.bat / start-here.sh',
  },
];

export const THREE_LAYERS = [
  {
    step: '01',
    title: 'GPU VRAM (Varsa)',
    desc: 'En sık çağrılan sıcak uzmanlar ve yoğun katmanlar.',
  },
  {
    step: '02',
    title: "Sistem RAM'i",
    desc: 'Her kelimede çalışan çekirdek katmanlar ve öğrenen uzman önbelleği.',
  },
  {
    step: '03',
    title: 'NVMe SSD',
    desc: 'Daha nadir çağrılan uzmanlar; yalnızca yönlendirici (router) istediğinde diskten anlık okunur.',
  },
];

export const REALITY_CHECKS = [
  {
    title: 'Hız Farkı',
    badge: 'Gerçekçi Hız',
    body: "8-16 GB RAM'e sığan küçük ve orta boy modeller (Qwen3-Coder-30B, Inkling-2-Mini, Flint, Bonsai) günlük kullanımda akıcıdır (donanıma göre saniyede 8 ile 30+ token). Buna karşılık 16-32 GB RAM ile SSD'den akan dev modeller (284B, 744B, 2,8T) günlük hızlı sohbet için değil; yerel deneme, araştırma ve gizlilik içindir (saniyede 0,1 ile 1-2 token arası).",
  },
  {
    title: 'Disk Alanı',
    badge: '1,2 GB — 1,56 TB',
    body: 'Başlangıç modelleri 1,2 GB ile 25 GB arası yer ister. Dev modeller ise 80 GB ile 1,56 TB arası boş NVMe disk alanı gerektirir.',
  },
  {
    title: 'SSD Ömrü',
    badge: 'Salt-Okunur (Read-Only)',
    body: "Colibri'nin diskten uzman okuması salt-okunurdur (read-only), yani normal okuma SSD'yi anlamlı düzeyde aşındırmaz. Asıl dikkat etmen gereken iki şey vardır: RAM sınırını aşıp sistemi swap'a (diske yazmaya) düşürmemek ve uzun saatler boyunca okuma yaparken soğutmasız NVMe disklerin ısınmasını takip etmek.",
  },
];

export const ARCHITECTURE_DIAGRAMS: DiagramItem[] = [
  {
    id: 'sparse',
    title: 'MoE Seyreklik Şeması',
    caption: "Her kelimede parametrelerin yalnızca ~%5,4'ü aktif hale gelir (744B GLM-5.2 örneği).",
    src: '/images/colibri/sparse.webp',
    width: 1884,
    height: 412,
  },
  {
    id: 'tiers',
    title: '3 Katmanlı Bellek Hiyerarşisi (VRAM → RAM → NVMe)',
    caption: 'Ağırlıklar kullanım sıklığına göre ekran kartı, sistem belleği ve NVMe SSD arasında paylaştırılır.',
    src: '/images/colibri/tiers.webp',
    width: 1884,
    height: 732,
  },
  {
    id: 'token-path',
    title: "Bir Token'ın 5 Adımlı Yolu",
    caption: 'Route, Union, Place, Overlap ve Learn adımlarıyla her kelime üretimi optimize edilir.',
    src: '/images/colibri/token-path.webp',
    width: 1884,
    height: 574,
  },
];

export const SUMMARY_MODELS: SummaryModelItem[] = [
  {
    id: 'sum-bonsai-4b',
    modelId: 'bonsai-4b / bonsai-9b',
    ramLabel: '4-6 GB RAM',
    diskLabel: 'HDD / SATA / NVMe',
    diskSize: '1,2 GB / 2,6 GB',
    ramMinComfort: '3-4 GB / 4-6 GB RAM',
    speedSummary: 'CPU ~35-39 tok/sn (4B) · CPU ~22 tok/sn (9B)',
    useCase: 'En hafif test ve eski bilgisayarlar.',
    ramTiers: ['4-6', '8', '12-16', '24-32', '64+'],
    disks: ['hdd', 'sata', 'nvme'],
    category: 'ram',
  },
  {
    id: 'sum-inkling2-iq2',
    modelId: 'inkling2-mini-iq2',
    ramLabel: '8 GB RAM',
    diskLabel: 'SATA SSD / NVMe',
    diskSize: '9,1 GB',
    ramMinComfort: 'min 4 / rahat 12 GB',
    speedSummary: 'CPU 8,4 / GPU 47+ tok/sn',
    useCase: 'Sohbet, görsel okuma ve araç kullanımı.',
    ramTiers: ['4-6', '8', '12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
    category: 'ram',
  },
  {
    id: 'sum-qwen3-coder-q3',
    modelId: 'qwen3-coder-q3',
    ramLabel: '8 GB RAM',
    diskLabel: 'SATA SSD / NVMe',
    diskSize: '13,8 GB',
    ramMinComfort: 'min 7 / rahat 15 GB',
    speedSummary: 'CPU 28,9-30,4 tok/sn',
    useCase: '8-16 GB RAM için en iyi kodlama modeli.',
    ramTiers: ['8', '12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
    category: 'ram',
  },
  {
    id: 'sum-qwen3-coder',
    modelId: 'qwen3-coder',
    ramLabel: '8-16 GB RAM',
    diskLabel: 'SATA SSD / NVMe',
    diskSize: '17,7 GB',
    ramMinComfort: 'min 8 / rahat 18 GB',
    speedSummary: 'CPU 26-27,5 / CUDA 124 tok/sn',
    useCase: 'Yüksek kaliteli yerel kodlama.',
    ramTiers: ['8', '12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
    category: 'ram',
  },
  {
    id: 'sum-bonsai-27b',
    modelId: 'bonsai-27b',
    ramLabel: '12-16 GB RAM',
    diskLabel: 'SSD / NVMe',
    diskSize: '7,9 GB',
    ramMinComfort: 'min 10 / rahat 12 GB',
    speedSummary: 'CPU 9,2-14,8 / CUDA 44-75 tok/sn',
    useCase: 'Yoğun (dense) akıl yürütme ve düşünme.',
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
    category: 'ram',
  },
  {
    id: 'sum-qwen36-35b',
    modelId: 'qwen36-35b',
    ramLabel: '16 GB RAM',
    diskLabel: 'NVMe Önerilir',
    diskSize: '23,1 GB',
    ramMinComfort: 'min 10 / rahat 20 GB',
    speedSummary: 'CPU 6 / iGPU 9,9 / CUDA 30-105 tok/sn',
    useCase: 'Günlük güçlü sohbet ve düşünme.',
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
    category: 'ram',
  },
  {
    id: 'sum-qwen38-flash-iq2xs',
    modelId: 'qwen38-flash-next-iq2xs',
    ramLabel: '16-32 GB RAM',
    diskLabel: 'NVMe Şart',
    diskSize: '80 GB',
    ramMinComfort: 'min 16 / rahat 54 GB',
    speedSummary: 'CPU 7,5-8,2 / GPU hibrit 36-56 tok/sn',
    useCase: 'Büyük MoE dünyasına en dengeli giriş.',
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['nvme'],
    category: 'ssd',
  },
  {
    id: 'sum-deepseek-v4-flash',
    modelId: 'deepseek-v4-flash',
    ramLabel: '16-32 GB RAM',
    diskLabel: 'Hızlı NVMe Şart',
    diskSize: '167 GB',
    ramMinComfort: 'min 16 / rahat 32 GB',
    speedSummary: '32 GB CPU 0,93 / RTX 5080 + 2 NVMe 1,5-1,6 tok/sn',
    useCase: '284B dev açık model denemesi.',
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['nvme'],
    category: 'ssd',
  },
  {
    id: 'sum-qwen4-35b',
    modelId: 'qwen4-35b',
    ramLabel: '24-32 GB RAM',
    diskLabel: 'NVMe Önerilir',
    diskSize: '37,1 GB',
    ramMinComfort: 'min 10 / rahat 28 GB',
    speedSummary: 'CPU 9,6-13 / Vulkan 61-65 / CUDA 78-106 tok/sn',
    useCase: 'Yeni nesil görsel + düşünme + araç modeli.',
    ramTiers: ['24-32', '64+'],
    disks: ['sata', 'nvme'],
    category: 'ram',
  },
  {
    id: 'sum-glm-52',
    modelId: 'glm-5.2',
    ramLabel: '16-32 GB RAM',
    diskLabel: 'Hızlı PCIe 4/5 NVMe',
    diskSize: '429 GB',
    ramMinComfort: 'min 16 / rahat 24 GB',
    speedSummary: '25 GB laptop soğuk 0,05-0,1 / 128 GB CPU 1,83 tok/sn',
    useCase: '744B referans dev model (deneysel, yavaş).',
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['nvme'],
    category: 'ssd',
  },
  {
    id: 'sum-mimo-v26-flash',
    modelId: 'mimo-v2.6-flash',
    ramLabel: '32-64 GB RAM',
    diskLabel: 'Hızlı NVMe',
    diskSize: '172 GB',
    ramMinComfort: 'min 32 / rahat 52 GB',
    speedSummary: 'CPU 2,34-3,37 tok/sn',
    useCase: '309B görsel + araç destekli büyük MoE.',
    ramTiers: ['24-32', '64+'],
    disks: ['nvme'],
    category: 'ssd',
  },
  {
    id: 'sum-kimi-k3',
    modelId: 'kimi-k3',
    ramLabel: '32-64 GB RAM',
    diskLabel: '2 TB+ Çift/Hızlı NVMe',
    diskSize: '1,56 TB',
    ramMinComfort: 'min 32 / rahat 64 GB',
    speedSummary: 'token başına ~9,4 sn',
    useCase: '2,8 trilyon parametre, tamamen araştırma amaçlı.',
    ramTiers: ['24-32', '64+'],
    disks: ['nvme'],
    category: 'ssd',
  },
];

// Chart 1: Disk Type Random Read Speed (model_fit.py)
export const DISK_SPEED_CHART: DiskSpeedRow[] = [
  {
    type: 'HDD (Mekanik Disk)',
    shortLabel: 'HDD (Mekanik Disk)',
    readSpeedLabel: '0,12 GB/sn',
    readSpeedNum: 0.12,
    suitableFor: 'Yalnızca tamamı RAM’e sığan küçük modeller (bonsai-4b/9b, inkling2-mini-iq2, qwen3-coder-q3)',
    criticalNote: 'SSD akışlı dev modellerde kullanılamayacak kadar yavaş kalır (NVMe’ye göre ~16 kat yavaş).',
  },
  {
    type: 'SATA SSD (2.5 inç / M.2 SATA)',
    shortLabel: 'SATA SSD',
    readSpeedLabel: '0,45 GB/sn',
    readSpeedNum: 0.45,
    suitableFor: 'RAM’e sığan tüm modeller + düşük beklentili 80-170 GB arası denemeler',
    criticalNote: 'NVMe’ye göre ~4,4 kat yavaştır. 16 GB+ modellerde belirgin bekleme olur.',
  },
  {
    type: 'NVMe SSD (PCIe 3.0 / 4.0)',
    shortLabel: 'Standart NVMe SSD',
    readSpeedLabel: '2,0 GB/sn',
    readSpeedNum: 2.0,
    suitableFor: 'Hem RAM modelleri hem 80-560 GB arası SSD akışlı büyük modeller',
    criticalNote: 'İyi PCIe 4.0 disklerde 3-5 GB/sn; büyük MoE modeller için gerçekçi başlangıç noktasıdır.',
  },
  {
    type: 'Hızlı PCIe 4.0 / Çift NVMe (COLI_MODEL_MIRROR)',
    shortLabel: 'Hızlı PCIe 4.0 / Çift NVMe',
    readSpeedLabel: '4,0 - 8,0+ GB/sn',
    readSpeedNum: 8.0,
    suitableFor: '167 GB - 1,56 TB dev modeller (DeepSeek V4 Flash, GLM-5.2, Kimi K3)',
    criticalNote: 'İki bağımsız NVMe arasında model aynalama (COLI_MODEL_MIRROR) gerçek testte +%37,5 hız artışı vermiştir (PCIe 5.0 / çift NVMe’de ~6-12 GB/sn).',
  },
];

// Chart 2: CPU vs Vulkan vs CUDA (i5-13500 + 62 GB RAM + RTX PRO 4000 24 GB)
export const GPU_SPEED_CHART: GpuSpeedDatum[] = [
  { model: 'Qwen3.6-35B-A3B (Q4)', cpu: 13.9, vulkan: 92.9, cuda: 104.8 },
  { model: 'OLMoE-7B (Q4)', cpu: 47.4, vulkan: 299.4, cuda: 354.6 },
  { model: 'Qwen3.8-Flash-Next (IQ2, 68 GB hibrit)', cpu: 9.3, vulkan: 50.6, cuda: 51.4 },
];

// Chart 3: 744B GLM-5.2 Hardware Speed Ladder
export const GLM_LADDER_CHART: LadderDatum[] = [
  {
    hardware: '25 GB RAM Laptop (soğuk, NVMe)',
    speedLabel: '0,05 - 0,10 tok/sn',
    speedValue: 0.1,
    note: 'Tamamen NVMe akışında soğuk önbellek başlangıcı',
  },
  {
    hardware: 'RTX 5070 Ti Laptop sınıfı sistem',
    speedLabel: '1,07 tok/sn',
    speedValue: 1.07,
    note: 'Dizüstü GPU + RAM + NVMe hibrit çalışma',
  },
  {
    hardware: '128 GB RAM Sadece CPU (Ryzen AI Max+ 395, sıcak)',
    speedLabel: '1,83 tok/sn',
    speedValue: 1.83,
    note: 'Geniş RAM önbelleği ısındığında tek işlemci',
  },
  {
    hardware: '6x RTX 5090 (tüm uzmanlar bellekte)',
    speedLabel: '9,0 - 9,2 tok/sn',
    speedValue: 9.2,
    note: 'Tüm uzmanların VRAM’de durduğu referans tavan',
  },
];

export const FEATURE_CARDS = [
  {
    title: 'Tarayıcı Arayüzü ve Canlı Uzman Haritası (Expert Map)',
    desc: 'Her kelimede modelin içindeki hangi uzmanların ateşlendiğini ve anlık tok/sn, RAM, CPU tüketimini canlı görebilirsin.',
  },
  {
    title: 'Terminal Arayüzü (coli tui)',
    desc: 'Tek C dosyasıyla çalışan, bağımlılıksız tam ekran terminal sohbeti.',
  },
  {
    title: 'Kodlama Ajanlarına Doğrudan Bağlantı',
    desc: 'Yerel OpenAI ve Anthropic API uç noktaları sayesinde Claude Code, Cursor gibi araçları yerel modele bağlayabilirsin.',
  },
  {
    title: 'Mevcut GGUF Dosyalarını İçe Aktar (coli import)',
    desc: "Ollama veya Hugging Face'ten daha önce indirdiğin uyumlu .gguf modellerini dönüştürmeden direkt açar.",
  },
];

export const SCREENSHOT_GALLERY: ScreenshotItem[] = [
  {
    id: 'ui-chat',
    tabLabel: 'Tarayıcı Sohbet',
    title: 'Tarayıcı Sohbet Arayüzü',
    desc: 'Kurulum bitince http://127.0.0.1:8000/ adresinde açılan yerel sohbet ekranı.',
    src: '/images/colibri/ui-chat.webp',
    width: 1440,
    height: 900,
  },
  {
    id: 'ui-monitor',
    tabLabel: 'Canlı Monitör',
    title: 'Canlı Performans Monitörü (CPU, RAM, tok/sn)',
    desc: 'Anlık üretim hızını, RAM kullanımını ve işlemci yükünü canlı grafiklerle izle.',
    src: '/images/colibri/ui-monitor.webp',
    width: 1440,
    height: 900,
  },
  {
    id: 'ui-experts',
    tabLabel: 'Uzman Haritası',
    title: 'Canlı Uzman Haritası (Expert Map)',
    desc: 'Her üretilen kelimede MoE modelinin hangi uzmanlarını ateşlediğini katman katman gösterir.',
    src: '/images/colibri/ui-experts.webp',
    width: 1440,
    height: 900,
  },
  {
    id: 'ui-models',
    tabLabel: 'Modeller',
    title: 'Modeller Ekranı',
    desc: 'Kurulu yerel modelleri ve donanım uyum durumlarını tek ekrandan yönet.',
    src: '/images/colibri/ui-models.webp',
    width: 1180,
    height: 506,
  },
  {
    id: 'tui-chat',
    tabLabel: 'Terminal UI',
    title: 'Terminal Arayüzü (coli tui)',
    desc: 'Tek C dosyasıyla çalışan, bağımlılıksız tam ekran terminal sohbeti + canlı monitör + uzman haritası.',
    src: '/images/colibri/tui-chat.webp',
    width: 1400,
    height: 840,
  },
  {
    id: 'qwen3-coder-web',
    tabLabel: 'Qwen3-Coder',
    title: 'Qwen3-Coder Tarayıcı Örneği',
    desc: '8-16 GB RAM’de yerel kodlama deneyimi sunan Qwen3-Coder arayüz görünümü.',
    src: '/images/colibri/qwen3-coder-web.webp',
    width: 1280,
    height: 900,
  },
  {
    id: 'desktop-chat',
    tabLabel: 'Masaüstü',
    title: 'Masaüstü Uygulaması Görünümü',
    desc: 'Colibri’nin yerel masaüstü penceresi sohbet deneyimi.',
    src: '/images/colibri/desktop-chat.webp',
    width: 1618,
    height: 1072,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-744b-8gb',
    question: "8 GB RAM'li bilgisayarda 744B modeli çalıştırabilir miyim?",
    answer:
      "Hayır. 744B'lik GLM-5.2'nin her zaman RAM'de duran çekirdek kısmı ve önbelleği için en az 16 GB RAM (rahat kullanım için 24 GB+) ve 440 GB boş NVMe alanı gerekir. 8 GB RAM'de Qwen3-Coder-30B (Q3), Inkling-2-Mini (IQ2), Flint (Q3) ve Bonsai-9B gibi modeller çok verimli çalışır.",
  },
  {
    id: 'faq-no-gpu',
    question: 'Ekran kartım yok, yine de çalışır mı?',
    answer:
      'Evet. Colibri varsayılan olarak sadece işlemciyle (CPU) çalışır. Ekran kartı zorunlu değildir; varsa Vulkan veya CUDA ile hızı katlar.',
  },
  {
    id: 'faq-ssd-wear',
    question: "SSD'min ömrünü bitirir mi?",
    answer:
      "Colibri'nin diskten uzman akışı salt-okunurdur (read-only); okuma işlemi SSD'yi ciddi anlamda yıpratmaz. Sadece RAM yetersiz kalıp işletim sistemi diske swap yazmaya başlarsa yıpranma olur, bu yüzden RAM limitine uygun model seçmek ve uzun kullanımlarda NVMe sıcaklığına dikkat etmek yeterlidir.",
  },
  {
    id: 'faq-resume',
    question: 'İnternet kesilirse model indirmesi başa mı döner?',
    answer:
      'Hayır. Aynı kurulum komutunu tekrar çalıştırdığında indirme kaldığı yerden devam eder. Model indikten sonra sohbet tamamen çevrimdışı çalışır.',
  },
  {
    id: 'faq-wsl',
    question: 'WSL kullanıyorum, neden yavaş çalışıyor?',
    answer:
      'WSL içindeysen modelleri kesinlikle /mnt/c/... (Windows diski) altına koyma; Linux dosya sistemindeki varsayılan ~/colibri-models klasörünü kullan.',
  },
  {
    id: 'faq-uninstall',
    question: 'Beğenmezsem nasıl tamamen silerim?',
    answer:
      'coli stop ile durdur, colibri-models klasörünü ve indirdiğin colibri klasörünü sil. Sisteme gizli servis veya kayıt defteri girdisi bırakmaz.',
  },
];

// Full RAM + Disk Decision Matrix (File 2, Section 2)
export const DECISION_MATRIX: DecisionMatrixRow[] = [
  {
    ramTier: '4-6',
    ramLabel: '4 - 6 GB RAM',
    hddSata: 'bonsai-4b (1,2 GB) veya bonsai-9b (2,6 GB)',
    singleNvme: 'bonsai-9b (2,6 GB) veya inkling2-mini-iq2 (9,1 GB)',
    nvmeGpu: 'Aynı modeller Vulkan/CUDA ile çok yüksek hızda (50-180 tok/sn)',
  },
  {
    ramTier: '8',
    ramLabel: '8 GB RAM',
    hddSata: 'bonsai-9b (2,6 GB), inkling2-mini-iq2 (9,1 GB), qwen3-coder-q3 (13,8 GB)',
    singleNvme: 'En iyi başlangıç: qwen3-coder-q3 (13,8 GB) veya qwen3-coder (17,7 GB), flint-q3 (18,5 GB)',
    nvmeGpu: '8-12 GB VRAM varsa bonsai-27b veya qwen38-27b-iq2 çok verimli çalışır',
  },
  {
    ramTier: '12-16',
    ramLabel: '12 - 16 GB RAM',
    hddSata: "RAM'den hızlı çalışanlar: qwen3-coder-q3 (13,8 GB), bonsai-27b (7,9 GB), qwen36-35b (23,1 GB)",
    singleNvme: 'Hızlı günlük kullanım: qwen3-coder (17,7 GB) veya qwen36-35b (23,1 GB). Dev model denemesi için: qwen38-flash-next-iq2xs (80 GB) veya deepseek-v4-flash-reap (85 GB)',
    nvmeGpu: '16-24 GB VRAM ile qwen3-coder / flint 80-125 tok/sn; qwen38-flash-next-iq2xs 36-56 tok/sn',
  },
  {
    ramTier: '24-32',
    ramLabel: '24 - 32 GB RAM',
    hddSata: "RAM'den hızlı: qwen36-35b (23,1 GB), qwen38-27b (17,7 GB), flint (25,1 GB), qwen4-35b (37,1 GB)",
    singleNvme: 'Günlük güçlü kullanım: qwen36-35b / qwen4-35b. Büyük SSD akışı: deepseek-v4-flash (167 GB), qwen38-flash-next (186 GB), glm-5.2 (429 GB - yavaş)',
    nvmeGpu: '24 GB VRAM + NVMe: qwen4-35b 61-106 tok/sn, deepseek-v4-flash IQ1_S 6-11 tok/sn',
  },
  {
    ramTier: '64+',
    ramLabel: '64 GB+ RAM',
    hddSata: 'Tüm küçük/orta modeller + 30-50 GB RAM önbellekli büyük modeller',
    singleNvme: 'mimo-v2.6-flash (172 GB), mimo-v2.6-pro (564 GB), 2 TB boş alan varsa kimi-k3 (1,56 TB - çok yavaş)',
    nvmeGpu: 'Çift NVMe + 24 GB+ VRAM ile büyük MoE modellerde 2-11+ tok/sn aralığı',
  },
];

// Full Catalog (File 2, Section 3: A + B + C — all 29 models verbatim)
export const FULL_CATALOG_MODELS: FullCatalogModel[] = [
  // A. RAM'den Çalışan Hızlı Modeller
  {
    name: 'Ternary-Bonsai-2-4B',
    modelId: 'bonsai-4b',
    group: 'ram',
    downloadSize: '1,2 GB',
    freeDisk: '4 GB',
    ramMinComfort: '3 / 4 GB',
    diskReq: 'Herhangi (HDD/SSD)',
    speed: 'CPU 34,8-39,2 · Vulkan 109-111 · CUDA 176-183 (A/D)',
    note: "Çok eski/düşük RAM'li PC'de hızlı test",
    ramTiers: ['4-6', '8', '12-16', '24-32', '64+'],
    disks: ['hdd', 'sata', 'nvme'],
  },
  {
    name: 'Ternary-Bonsai-2-9B',
    modelId: 'bonsai-9b',
    group: 'ram',
    downloadSize: '2,6 GB',
    freeDisk: '5 GB',
    ramMinComfort: '4 / 6 GB',
    diskReq: 'Herhangi (HDD/SSD)',
    speed: 'CPU 21,6-23,3 · Vulkan 56,8-60,5 · CUDA 101-105 (A/D)',
    note: "4-8 GB RAM'li hafif laptoplar",
    ramTiers: ['4-6', '8', '12-16', '24-32', '64+'],
    disks: ['hdd', 'sata', 'nvme'],
  },
  {
    name: 'Inkling-2-Mini (2-bit)',
    modelId: 'inkling2-mini-iq2',
    group: 'ram',
    downloadSize: '9,1 GB',
    freeDisk: '12 GB',
    ramMinComfort: '4 / 12 GB',
    diskReq: 'SATA SSD / NVMe',
    speed: 'CPU 8,4 · Vulkan 47,1-47,7 · CUDA 47,7-49,3 (D)',
    note: "8 GB RAM'de sohbet + görsel okuma + araçlar",
    ramTiers: ['4-6', '8', '12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
  },
  {
    name: 'Qwen3-Coder-30B (3-bit)',
    modelId: 'qwen3-coder-q3',
    group: 'ram',
    downloadSize: '13,8 GB',
    freeDisk: '17 GB',
    ramMinComfort: '7 / 15 GB',
    diskReq: 'SATA SSD / NVMe',
    speed: 'CPU 28,9-30,4 (A)',
    note: '8-16 GB RAM için en iyi kodlama modeli',
    ramTiers: ['8', '12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
  },
  {
    name: 'Qwen3-Coder-30B (4-bit)',
    modelId: 'qwen3-coder',
    group: 'ram',
    downloadSize: '17,7 GB',
    freeDisk: '21 GB',
    ramMinComfort: '8 / 18 GB',
    diskReq: 'SATA SSD / NVMe',
    speed: 'CPU 26,1-27,5 (A) · Vulkan 107,5-109 · CUDA 124 (D)',
    note: "16-24 GB RAM'de yüksek kalite kodlama",
    ramTiers: ['8', '12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
  },
  {
    name: 'Flint 40B MoE (3-bit)',
    modelId: 'flint-q3',
    group: 'ram',
    downloadSize: '18,5 GB',
    freeDisk: '21 GB',
    ramMinComfort: '7 / 21 GB',
    diskReq: 'SATA SSD / NVMe',
    speed: 'CPU 16,6-24,3 (A) · Vulkan 102-107 · CUDA 116-119 (D)',
    note: "16 GB RAM'de hafif genel metin ve araçlar",
    ramTiers: ['8', '12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
  },
  {
    name: 'Inkling-2-Mini (4-bit)',
    modelId: 'inkling2-mini',
    group: 'ram',
    downloadSize: '18,3 GB',
    freeDisk: '21 GB',
    ramMinComfort: '6 / 21 GB',
    diskReq: 'SATA SSD / NVMe',
    speed: 'CPU 8,0-8,1 · Vulkan 40,1-41,1 · CUDA 42,5-43,2 (D)',
    note: "16-24 GB RAM'de metin + görsel okuma",
    ramTiers: ['8', '12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
  },
  {
    name: 'Flint 40B MoE (4-bit)',
    modelId: 'flint',
    group: 'ram',
    downloadSize: '25,1 GB',
    freeDisk: '28 GB',
    ramMinComfort: '8 / 28 GB',
    diskReq: "NVMe önerilir (8 GB'da)",
    speed: 'CPU 9,9-18,8 (A) · Vulkan 69,4-82,3 · CUDA 87,6-90,6 (D)',
    note: "24-32 GB RAM'de genel amaçlı metin",
    ramTiers: ['8', '12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
  },
  {
    name: 'Ternary-Bonsai-2.5-27B',
    modelId: 'bonsai-27b',
    group: 'ram',
    downloadSize: '7,9 GB',
    freeDisk: '11 GB',
    ramMinComfort: '10 / 12 GB',
    diskReq: 'Herhangi SSD',
    speed: 'CPU 9,2-14,8 (MTP) · Vulkan 17,6-30,6 · CUDA 44,3-74,7',
    note: "12-16 GB RAM'de yoğun (dense) düşünme modeli",
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
  },
  {
    name: 'Qwen3.8-27B (2-bit)',
    modelId: 'qwen38-27b-iq2',
    group: 'ram',
    downloadSize: '8,6 GB',
    freeDisk: '11 GB',
    ramMinComfort: '10 / 12 GB',
    diskReq: 'Herhangi SSD',
    speed: 'CPU 7,3-10,3 (A) · Vulkan 15,8-18,6 · CUDA 46,4-71,9 (D)',
    note: "8-12 GB VRAM'li ekran kartları",
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
  },
  {
    name: 'Qwen3.6-35B-A3B',
    modelId: 'qwen36-35b',
    group: 'ram',
    downloadSize: '23,1 GB',
    freeDisk: '26 GB',
    ramMinComfort: '10 / 20 GB',
    diskReq: 'NVMe önerilir',
    speed: 'CPU 6,0 · iGPU Vulkan 9,9 (A) · CUDA 30,0 (C) / 104,8 (D)',
    note: "16-24 GB RAM'de genel sohbet + düşünme",
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
  },
  {
    name: 'Qwen4-35B-A3B (IQ3)',
    modelId: 'qwen4-35b-iq3',
    group: 'ram',
    downloadSize: '38,2 GB',
    freeDisk: '41 GB',
    ramMinComfort: '8 / 18 GB',
    diskReq: 'NVMe',
    speed: 'Vulkan 79-80 · CUDA 105-132 (D)',
    note: "16-24 GB RAM'de görsel + düşünme + araçlar",
    ramTiers: ['8', '12-16', '24-32', '64+'],
    disks: ['nvme'],
  },
  {
    name: 'Qwen4-35B-A3B (Q4)',
    modelId: 'qwen4-35b',
    group: 'ram',
    downloadSize: '37,1 GB',
    freeDisk: '40 GB',
    ramMinComfort: '10 / 28 GB',
    diskReq: 'NVMe',
    speed: 'CPU 9,6-13 · Vulkan 61-65 · CUDA 78-106 (D)',
    note: "32 GB RAM'de en dengeli yeni nesil MoE",
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['nvme'],
  },
  {
    name: 'Qwen3.8-27B (4-bit)',
    modelId: 'qwen38-27b',
    group: 'ram',
    downloadSize: '17,7 GB',
    freeDisk: '21 GB',
    ramMinComfort: '20 / 24 GB',
    diskReq: 'Herhangi SSD',
    speed: 'CPU 5,3-7,8 (A) · Vulkan 18,5-26,9 · CUDA 39,4-57,5 (D)',
    note: "24-32 GB RAM'de yoğun (dense) akıl yürütme",
    ramTiers: ['24-32', '64+'],
    disks: ['sata', 'nvme'],
  },

  // B. SSD'den Akan Dev Modeller
  {
    name: 'Qwen3.8-Flash-Next (2-bit)',
    modelId: 'qwen38-flash-next-iq2xs',
    group: 'ssd',
    downloadSize: '80,0 GB',
    freeDisk: '84 GB',
    ramMinComfort: '16 / 54 GB',
    diskReq: 'NVMe SSD',
    speed: 'CPU 7,5-8,2 · Vulkan 36,3-36,7 · CUDA 55,8-56,6 (D, hibrit)',
    note: "16-32 GB RAM'de dev modele en yumuşak geçiş",
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['nvme'],
  },
  {
    name: 'Qwen3.8-Flash-Next (3-bit)',
    modelId: 'qwen38-flash-next-iq3',
    group: 'ssd',
    downloadSize: '87,8 GB',
    freeDisk: '92 GB',
    ramMinComfort: '16 / 62 GB',
    diskReq: 'NVMe SSD',
    speed: 'Vulkan 33,0-33,4 · CUDA 41,5-41,6 (D, hibrit)',
    note: '24 GB VRAM + 64 GB RAM sistemlerde çok güçlü',
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['nvme'],
  },
  {
    name: 'DeepSeek V4 Flash REAP 150B',
    modelId: 'deepseek-v4-flash-reap',
    group: 'ssd',
    downloadSize: '84,7 GB',
    freeDisk: '89 GB',
    ramMinComfort: '16 / 32 GB',
    diskReq: 'NVMe SSD',
    speed: 'Resmi tabloda henüz ölçüm yok',
    note: "256 uzmanın 132'si ile hafifletilmiş sürüm",
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['nvme'],
  },
  {
    name: 'DeepSeek V4 Flash (284B)',
    modelId: 'deepseek-v4-flash',
    group: 'ssd',
    downloadSize: '166,9 GB',
    freeDisk: '173 GB',
    ramMinComfort: '16 / 32 GB',
    diskReq: 'Hızlı NVMe SSD',
    speed: '32 GB CPU: 0,93 · 63 GB CPU: 1,24 · RTX 5080 + 2 NVMe: 1,5-1,6',
    note: 'Saniyede ~1 kelime; yerel derin analiz için',
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['nvme'],
  },
  {
    name: 'Qwen3.8-Flash-Next FP8 (125B)',
    modelId: 'qwen38-flash-next',
    group: 'ssd',
    downloadSize: '185,6 GB',
    freeDisk: '192 GB',
    ramMinComfort: '24 / 32 GB',
    diskReq: 'Hızlı NVMe SSD',
    speed: 'CPU 1,91-2,56 (int4 uzmanla 3,99) (A)',
    note: "32 GB+ RAM'de görsel ve araç desteği",
    ramTiers: ['24-32', '64+'],
    disks: ['nvme'],
  },
  {
    name: 'MiMo-V2.6 Flash (309B)',
    modelId: 'mimo-v2.6-flash',
    group: 'ssd',
    downloadSize: '171,8 GB',
    freeDisk: '178 GB',
    ramMinComfort: '32 / 52 GB',
    diskReq: 'Hızlı NVMe SSD',
    speed: 'CPU 2,34-3,37 (A)',
    note: "32-64 GB RAM'de görsel + araç destekli büyük MoE",
    ramTiers: ['24-32', '64+'],
    disks: ['nvme'],
  },
  {
    name: 'GLM-5.2 (744B, int4 + MTP)',
    modelId: 'glm-5.2',
    group: 'ssd',
    downloadSize: '429,3 GB',
    freeDisk: '440 GB',
    ramMinComfort: '16 / 24 GB',
    diskReq: 'Hızlı PCIe 4/5 NVMe',
    speed: '25 GB laptop soğuk: 0,05-0,1 · 128 GB CPU: 1,83 · 6x RTX 5090: 9,0-9,2',
    note: "Referans dev model; normal PC'de çok yavaş (deneysel)",
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['nvme'],
  },
  {
    name: 'GLM-5.3 (744B, MTP yok)',
    modelId: 'glm-5.3',
    group: 'ssd',
    downloadSize: '419,3 GB',
    freeDisk: '430 GB',
    ramMinComfort: '16 / 24 GB',
    diskReq: 'Hızlı PCIe 4/5 NVMe',
    speed: 'Resmi tabloda henüz ölçüm yok',
    note: 'Spekülatif hızlandırma (MTP) olmadan saf 744B',
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['nvme'],
  },
  {
    name: 'MiMo-V2.6 Pro (1,02T)',
    modelId: 'mimo-v2.6-pro',
    group: 'ssd',
    downloadSize: '563,6 GB',
    freeDisk: '577 GB',
    ramMinComfort: '54 / 64 GB',
    diskReq: 'Hızlı PCIe 4/5 NVMe',
    speed: 'CPU 0,66-0,79 (A)',
    note: '64 GB RAM iş istasyonları için',
    ramTiers: ['64+'],
    disks: ['nvme'],
  },
  {
    name: 'Inkling (975B)',
    modelId: 'inkling',
    group: 'ssd',
    downloadSize: '514,1 GB',
    freeDisk: '527 GB',
    ramMinComfort: '120 / 128 GB (dönüşümle 25 GB)',
    diskReq: 'Hızlı PCIe 4/5 NVMe',
    speed: '0,25 (187 GB RAM + RTX A6000)',
    note: 'İndirildiği haliyle 128 GB RAM ister',
    ramTiers: ['64+'],
    disks: ['nvme'],
  },
  {
    name: 'Kimi K3 / K3.1 Pro (2,8T)',
    modelId: 'kimi-k3 / kimi-k3.1-pro',
    group: 'ssd',
    downloadSize: '1.561 GB (1,56 TB)',
    freeDisk: '1,60 TB',
    ramMinComfort: '32 / 64 GB',
    diskReq: '2 TB+ Hızlı / Çift NVMe',
    speed: 'Token başına ~9,4 saniye (6,3 GB/sn okumada)',
    note: 'En büyük açık model; tamamen araştırma / deneysel',
    ramTiers: ['24-32', '64+'],
    disks: ['nvme'],
  },

  // C. Görsel Üretim ve Karar Modelleri
  {
    name: 'Qwen-Image-2.1',
    modelId: 'qwen-image-2.1',
    group: 'extra',
    type: 'Metinden Görsel',
    downloadSize: '33,1 GB',
    ramMinComfort: '12 / 18 GB',
    speed: "8 çekirdek CPU'da 768x512 = 2 dk 40 sn",
    note: 'Sadece ticari olmayan kullanım',
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
  },
  {
    name: 'Qwen-Image-2.1-Turbo',
    modelId: 'qwen-image-2.1-turbo',
    group: 'extra',
    type: 'Metinden Görsel (8 adım)',
    downloadSize: '32,5 GB',
    ramMinComfort: '12 / 18 GB',
    speed: '1024x1024: CUDA 24 sn · Vulkan 47 sn (D)',
    note: 'Sadece ticari olmayan kullanım',
    ramTiers: ['12-16', '24-32', '64+'],
    disks: ['sata', 'nvme'],
  },
  {
    name: 'Laya',
    modelId: 'Manuel kurulum',
    group: 'extra',
    type: 'Karar (System One)',
    downloadSize: '0,85 GB',
    ramMinComfort: '1,7 GB',
    speed: 'Tek soru 219 ms (i7-1355U)',
    note: 'Sohbet etmez, olasılıklı karar verir',
    ramTiers: ['4-6', '8', '12-16', '24-32', '64+'],
    disks: ['hdd', 'sata', 'nvme'],
  },
  {
    name: 'GLiNER2.5-Decide',
    modelId: 'Manuel kurulum',
    group: 'extra',
    type: 'Karar (System One)',
    downloadSize: '1,95 GB',
    ramMinComfort: '1,9 GB',
    speed: 'Tek soru 294 ms (i7-1355U)',
    note: 'Sohbet etmez, sınıflandırma/karar verir',
    ramTiers: ['4-6', '8', '12-16', '24-32', '64+'],
    disks: ['hdd', 'sata', 'nvme'],
  },
];

export const GPU_OS_NOTES = [
  {
    title: 'Ekran kartı yok (Sadece CPU)',
    body: 'Tüm modeller çalışır. 2013 sonrası AVX2 destekli bir işlemci gerekir (daha eski işlemciler için ARCH=x86-64-v2 ile derleme gerekir ve yaklaşık 2,4 kat yavaş çalışır).',
  },
  {
    title: 'Entegre GPU (AMD Radeon 780M, Intel Iris Xe vb.)',
    body: "RAM'i CPU ile paylaşır. Colibri entegre GPU'da Vulkan'ı yalnızca gerçekten hızlandırdığı ölçülen modellerde (qwen36, qwen3-coder, qwen38-flash-next) otomatik açar; örneğin Radeon 780M'de Qwen3.6 6,0 tok/sn'den 9,9 tok/sn'ye çıkar.",
  },
  {
    title: 'Harici AMD / Intel / NVIDIA GPU (Vulkan 1.2)',
    body: "Derleyici gerekmeden hazır Windows/Linux sürümüyle çalışır. RTX PRO 4000 (24 GB) üzerinde Qwen3.6-35B CPU'da 13,9 tok/sn iken Vulkan ile 92,9 tok/sn verir.",
  },
  {
    title: 'NVIDIA RTX 30 / 40 / 50 Serisi (CUDA)',
    body: "En hızlı seçenektir. Aynı kartta Qwen3.6-35B CUDA ile 104,8 tok/sn, Qwen3-Coder-30B 124 tok/sn verir. Windows'ta CUDA Toolkit kurmadan yalnızca resmi windows-x86_64-cuda.zip paketini aynı klasöre açmak yeterlidir.",
  },
  {
    title: 'Apple Silicon (M1 / M2 / M3 / M4 / M5)',
    body: "Birleşik bellek (Unified Memory) ve dahili hızlı NVMe sayesinde özellikle 32-128 GB Mac'lerde çok verimlidir. Hazır macOS sürümünde COLI_METAL=1 ile Metal hızlandırması açılabilir.",
  },
];

export const SETUP_FLAGS: SetupFlagRow[] = [
  {
    flag: '--list',
    desc: 'Tüm modelleri senin bilgisayarına göre inceler; hangisinin neden sığmadığını açıkça yazar.',
  },
  {
    flag: '--model ID',
    desc: 'Listeden belirli bir modeli seçer (ör. --model qwen3-coder-q3, --model bonsai-9b).',
  },
  {
    flag: '--dir KLASOR',
    desc: 'Model dosyalarının indirileceği diski/klasörü değiştirir (varsayılan ~/colibri-models).',
  },
  {
    flag: '--yes',
    desc: 'Hiç soru sormadan önerilen en uygun modeli otomatik kurar.',
  },
  {
    flag: '--backend vulkan / cuda / cpu',
    desc: "Çalışma motorunu elle seçer (--no-gpu yalnızca CPU'da çalıştırır).",
  },
  {
    flag: '--model-dir KLASOR',
    desc: 'Daha önce indirdiğin bir model klasörünü yeniden indirmeden bağlar.',
  },
  {
    flag: '--reconfigure',
    desc: 'Farklı bir modele geçmek için seçim ekranını tekrar açar.',
  },
];

export const TROUBLESHOOT_ROWS: TroubleshootRow[] = [
  {
    issue: 'İndirme internet kopunca yarım kaldı',
    solution:
      'Endişelenme, aynı START-HERE.bat veya ./start-here.sh komutunu tekrar çalıştır. Kaldığı bayttan otomatik devam eder.',
  },
  {
    issue: 'WSL kullanıyorum ama aşırı yavaş',
    solution:
      'Modeli sakın /mnt/c/... (Windows diski) altına koyma; WSL üzerinden /mnt/c kat kat yavaştır. Linux dosya sistemindeki varsayılan ~/colibri-models klasörünü kullan.',
  },
  {
    issue: 'needs N GB free for the download hatası',
    solution:
      'Varsayılan diskte yer kalmamıştır. --dir D:\\colibri-models ile boş alanı geniş başka bir NVMe/SSD göster.',
  },
  {
    issue: 'no avx2 fma bmi2 işlemci hatası',
    solution:
      "2013 öncesi (Haswell öncesi Intel / 2015 öncesi AMD) bir işlemcin var. Hazır paket çalışmaz; repoyu klonlayıp cd colibri/c içinde make qwen36 ARCH=x86-64-v2 (Windows MSYS2 UCRT64'te make qwen36.exe ARCH=x86-64-v2) ile derle.",
  },
  {
    issue: 'GPU derlemesi veya CUDA hatası verdi',
    solution:
      "START-HERE.bat --backend vulkan ile Vulkan'a geç veya --no-gpu ile tamamen CPU'da çalıştır. Logları görmek için coli logs --install yaz.",
  },
  {
    issue: "Windows'ta colibri.exe çift tıklayınca kapanıyor",
    solution:
      'Normaldir; colibri.exe motorun kendisidir. Her zaman START-HERE.bat veya coli.cmd üzerinden çalıştır.',
  },
];
