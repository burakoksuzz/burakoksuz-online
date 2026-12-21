export interface VideoItem {
  id: string;
  code: string;
  title: string;
  platform: 'Instagram' | 'TikTok' | 'Instagram & TikTok';
  category: string;
  duration: string;
  desc: string;
  cover: string;
  videoUrl?: string;
  socialUrl: string;
  downloadId?: string;
  featured?: boolean;
}

export interface DownloadResource {
  id: string;
  keyword: string;
  title: string;
  category: 'Prompt' | 'Yapay Zekâ 101' | 'Test' | 'Rehber';
  format: string;
  size: string;
  desc: string;
  fileUrl: string;
  fileName: string;
  cover: string;
}

export interface WorkStep {
  step: string;
  label: string;
  title: string;
  description: string;
}

export const SITE_PROFILE = {
  name: 'Burak Öksüz',
  role: 'AI & Teknoloji İçerik Üreticisi',
  prevNote: 'Instagram & TikTok.',
  bio: 'Yapay zekâ araçları, otomasyonlar ve pratik yazılım deneyleri üzerine kısa videolar üretiyorum. Videolara yorum yapanlar için tüm dosyalar burada.',
  location: 'İzmir, Türkiye',
  availabilityText: 'Yeni videolar yayında',
  avatar: '/avatar/profil.webp',
  avatarAlt: 'Burak Öksüz portre avatarı',
  instagramUrl: 'https://www.instagram.com/burakoksuz.tech/',
  tiktokUrl: 'https://www.tiktok.com/@burakoksuz.ai',
  linkedinUrl: 'https://www.linkedin.com/in/burakoksuzz/',
  siteUrl: 'https://burakoksuz.online',
  email: 'iletisim@burakoksuz.online',
  instagramHandle: '@burakoksuz.tech',
  tiktokHandle: '@burakoksuz.ai',
  linkedinHandle: 'in/burakoksuzz',
};

export const ABOUT_INFO = {
  title: 'Hakkımda',
  summary:
    '25 yaşındayım ve 2024 yılında Dokuz Eylül Üniversitesi Endüstri Mühendisliği bölümünden mezun oldum. Yaklaşık 2,5 yıldır bir finansal teknoloji şirketinde iş analisti olarak çalışıyorum. Bunun yanında 3 yıldır yapay zekâ alanında aktif olarak araştırmalar ve uygulamalı çalışmalar yürütüyorum; özellikle bilgisayar görüşü (computer vision) üzerine projeler geliştirdim. Şu anda ise yapay zekâ odağında görüntü oluşturma, ses oluşturma, yeni model incelemeleri, açık kaynak repo analizleri ve teknoloji içerikleri üretiyorum.',
};

export const VIDEOS: VideoItem[] = [
  {
    id: 'sinema',
    code: 'SİNEMA',
    title: 'Video Kredisi Yakmadan Kodla Sinematik Video (8 Repo)',
    platform: 'Instagram & TikTok',
    category: 'Rehber · Açık Kaynak',
    duration: '00:48',
    desc: 'Runway, Kling veya Veo kredisi yakmadan HTML5 Canvas, Three.js, Remotion ve headless Blender koduyla ürün reklamı ve 3D animasyon üretmenin 3 katmanlı açık kaynak haritası. Yorumlara SİNEMA yazanlar için tüm repolar, testler ve Evrensel AI rehberi burada.',
    cover: '/kapaklar/sinema.jpg',
    videoUrl: '/video/sinema.mp4',
    socialUrl: 'https://www.instagram.com/p/DhBMqx7Bqvn/',
    downloadId: 'sinema',
    featured: true,
  },
  {
    id: 'colibri',
    code: 'MODEL',
    title: "8 GB RAM'le Yerel Yapay Zeka: Colibri",
    platform: 'Instagram & TikTok',
    category: 'Rehber · Açık Kaynak',
    duration: '01:00',
    desc: "Pahalı ekran kartı olmadan kendi bilgisayarındaki RAM ve NVMe SSD ile açık kaynak MoE yapay zeka modellerini çalıştıran Colibri motoru. Yorumlara MODEL yazanlar için tüm RAM/SSD tablosu ve kurulum rehberi burada.",
    cover: '/kapaklar/colibri.jpg',
    videoUrl: '/video/colibri.mp4',
    socialUrl: 'https://www.instagram.com/p/Dg5TSAPKS0S/',
    downloadId: 'colibri',
    featured: true,
  },
  {
    id: 'bilge',
    code: 'BİLGE',
    title: "TÜBİTAK BİLGE: Türkiye'nin yerli ChatGPT'si mi?",
    platform: 'Instagram & TikTok',
    category: 'Haber · Açık Model',
    duration: '01:03',
    desc: "TÜBİTAK BİLGEM'in 1 trilyon kelimelik Türkçe veriyle geliştirdiği 5 açık ağırlıklı BİLGE modeli, kıyaslama sonuçları ve gerçekçi değerlendirme. Yorumlara BİLGE yazanlar için tüm teknik özet ve kaynakça burada.",
    cover: '/kapaklar/bilge.jpg',
    videoUrl: '/video/bilge.mp4',
    socialUrl: 'https://www.instagram.com/burakoksuz.tech/',
    downloadId: 'bilge',
    featured: true,
  },
  {
    id: 'fast',
    code: 'FAST',
    title: "Windows'ta AI ajanlarını hızlandırma: fastsh",
    platform: 'Instagram & TikTok',
    category: 'Rehber · Açık Kaynak',
    duration: '01:08',
    desc: "Windows'ta Claude Code, Antigravity, Codex CLI ve Cursor komutlarını 248x'e kadar hızlandıran açık kaynak Rust MCP aracı. Yorumlara FAST yazanlar için tüm kurulum rehberi ve gerçek test sonuçları burada.",
    cover: '/kapaklar/fast.jpg',
    videoUrl: '/video/fast.mp4',
    socialUrl: 'https://www.instagram.com/burakoksuz.tech/',
    downloadId: 'fast',
    featured: true,
  },
  {
    id: '50-claude-animasyonu',
    code: 'HARAKET · #ANIMASYON',
    title: '50 Claude animasyonu',
    platform: 'Instagram & TikTok',
    category: 'Ana Video · Prompt',
    duration: '00:54',
    desc: 'Web arayüzleri için hazırlanan 50 mikro-etkileşim ve animasyon promptu. Yorumlara HARAKET veya ANIMASYON yazanlar için tüm set burada.',
    cover: '/kapaklar/50-claude-animasyonu.png',
    videoUrl: '/video/animasyon.mp4',
    socialUrl: 'https://www.instagram.com/burakoksuz.tech/',
    downloadId: '50-claude-animasyonu',
    featured: true,
  },
  {
    id: 'token',
    code: 'TOKEN',
    title: 'Token nedir?',
    platform: 'Instagram & TikTok',
    category: 'Yapay Zekâ 101',
    duration: '00:49',
    desc: 'Token mantığı, token kimliği ve kullanım kotası sınırlarını 6 slaytta ve videoda incele.',
    cover: '/kapaklar/token.jpg',
    videoUrl: '/video/token.mp4',
    socialUrl: 'https://www.tiktok.com/@burakoksuz.ai',
    downloadId: 'token',
  },
];

export const DOWNLOADS: DownloadResource[] = [
  {
    id: 'claude-widget-promptlari',
    keyword: 'WIDGET',
    title: "Claude ile Kod Yazmadan Kendi Telefon Widget'ını Yap (36 Hareketli Örnek)",
    category: 'Prompt',
    format: '36 Hareketli MP4 · Tek Paket (.zip)',
    size: '16,2 KB',
    desc: "Claude mobil uygulamasının Home Screen Widgets (Beta) özelliğiyle kod yazmadan tek promptla yapılabilen 36 canlı telefon widget'ı, hareketli önizlemeleri, kopyala-yapıştır promptları ve tek ZIP paketi.",
    fileUrl: '/downloads/Claude-Widget-Prompt-Paketi.zip',
    fileName: 'Claude-Widget-Prompt-Paketi.zip',
    cover: '/kapaklar/claude-widget-promptlari.jpg',
  },
  {
    id: 'tbb-rehber',
    keyword: 'REHBER',
    title: 'Dilekçeyi Yapay Zekâ Yazdı. Ücret Düşer mi? — TBB Tavsiye Rehberi',
    category: 'Rehber',
    format: 'Resmî PDF · 44 Sayfa · 28 Ağustos 2026',
    size: '635 KB',
    desc: 'Türkiye Barolar Birliği Bilişim ve Teknoloji Hukuku Komisyonu tarafından yayımlanan "Avukatlar İçin Yapay Zekâ Kullanımı Tavsiye Rehberi"nin videodaki 4 kritik noktası ve 44 sayfalık resmî PDF dosyası.',
    fileUrl: '/dosyalar/TBB_Avukatlar_Icin_Yapay_Zeka_Kullanimi_Tavsiye_Rehberi.pdf',
    fileName: 'TBB_Avukatlar_Icin_Yapay_Zeka_Kullanimi_Tavsiye_Rehberi.pdf',
    cover: '/kapaklar/yapay-zeka-rolleri.jpg',
  },
  {
    id: 'site',
    keyword: 'SİTE',
    title: 'Yapay Zeka Gibi Görünmeyen Web Siteleri (3 Katmanlı Kurulum)',
    category: 'Rehber',
    format: 'Evrensel AI Rehberi (.md) · 3 Katman + Hazır Prompt',
    size: '6,4 KB',
    desc: 'Taste Skill, Emil Kowalski Skills + Impeccable, Playwright CLI ve isteğe bağlı Figma MCP ile 3 katmanlı kurulum komutları, hazır üretim promptu ve indirilebilir Evrensel AI Rehberi.',
    fileUrl: '/downloads/claude-3-katman-site-kurulum-rehberi.md',
    fileName: 'claude-3-katman-site-kurulum-rehberi.md',
    cover: '/kapaklar/yapay-zeka-rolleri.jpg',
  },
  {
    id: 'shannon',
    keyword: 'KALKAN',
    title: 'Shannon AI Güvenlik Testi — Yerel Kurulum Rehberi',
    category: 'Rehber',
    format: 'İnteraktif Rehber · CLI · .md',
    size: '4,9 KB',
    desc: 'Açık kaynak yapay zeka güvenlik ajanı Shannon (KeygraphHQ/shannon) ile yalnızca yerel test ortamında kanıtlı sızma testi kurulumu, maliyet karşılaştırması ve indirilebilir MD dokümanı.',
    fileUrl: '/downloads/shannon-kurulum-rehberi.md',
    fileName: 'shannon-kurulum-rehberi.md',
    cover: '/kapaklar/yapay-zeka-rolleri.jpg',
  },
  {
    id: 'ig-yt-skill',
    keyword: 'IG-YT SKILL',
    title: 'Instagram ve YouTube İçin 24 Uzman AI Skill (Türkçe Doğallık Altyapılı)',
    category: 'Rehber',
    format: 'Tek Paket (.zip) · 24 Modül + Türkçe Altyapı',
    size: '17,2 KB',
    desc: "13 Instagram ve 11 YouTube açık kaynak AI skill modülünü tek klasörle Claude Code, Codex ya da Antigravity'ye ekle; 2 geçişli ve 4 deterministik kapılı Türkçe doğallık altyapısını tek ZIP paketiyle otomatik kur.",
    fileUrl: '/downloads/ig-yt-agent-skill-turkce-paket.zip',
    fileName: 'ig-yt-agent-skill-turkce-paket.zip',
    cover: '/kapaklar/ig-yt-skill.jpg',
  },
  {
    id: 'kafa-performans',
    keyword: 'KAFA',
    title: 'Kafa Performans: Blender kuklasını gerçek yüze çevir',
    category: 'Rehber',
    format: 'Blender Rig (.blend) · Promptlar · Modeller',
    size: '17 MB',
    desc: "Blender'da 3B bir kafayı müziğe göre oynat, video modeliyle gerçekçi bir yüze çevir. Hazır kafa.blend rig'i, kopyalanabilir promptlar ve Reference to Video model önerileri.",
    fileUrl: '/downloads/kafa-performans/kafa.blend',
    fileName: 'kafa.blend',
    cover: '/kapaklar/kafa-performans.jpg',
  },
  {
    id: 'sculta',
    keyword: 'SCULTA',
    title: "1 GB'lık Blender'a Rakip 1,7 MB Rust 3D Motoru: Sculta",
    category: 'Rehber',
    format: 'İnteraktif Rehber · MCP · .md',
    size: '6,1 KB',
    desc: 'Yapay zeka ajanlarının tek satır komutla ve sıfır GPU ile hatasız 3D model ve CAD parçası üretmesi için yazılmış açık kaynaklı Sculta motoru, 6 gerçek model örneği, MCP kurulum komutları ve Kurulum MD dokümanı.',
    fileUrl: '/downloads/sculta-kurulum-rehberi.md',
    fileName: 'sculta-kurulum-rehberi.md',
    cover: '/images/sculta/readme_hero.png',
  },
  {
    id: 'sinema',
    keyword: 'SİNEMA',
    title: 'Video Kredisi Yakmadan Kodla Sinematik Video (3 Katman · 8 Repo)',
    category: 'Rehber',
    format: 'İnteraktif Rehber · 8 Repo · .md',
    size: '15 KB',
    desc: 'Runway, Kling veya Veo kredisi harcamadan kodla ürün reklamı, 3D animasyon ve motion grafik üretmenin 3 katmanlı açık kaynak haritası, Windows test sonuçları, kurulum komutları ve Evrensel AI (.md) rehberi.',
    fileUrl: '/downloads/kodla-sinematik-video-kurulum-rehberi.md',
    fileName: 'kodla-sinematik-video-kurulum-rehberi.md',
    cover: '/kapaklar/sinema.jpg',
  },
  {
    id: 'colibri',
    keyword: 'MODEL',
    title: "8 GB RAM'le Yerel Yapay Zeka: Colibri Rehberi",
    category: 'Rehber',
    format: 'İnteraktif Rehber · Tablo · Kurulum',
    size: '29 Model',
    desc: "Pahalı sunucu ekran kartı olmadan kendi bilgisayarındaki RAM ve NVMe SSD ile büyük açık kaynak MoE yapay zeka modellerini çalıştıran Colibri motoru, interaktif RAM/SSD uyum tablosu ve Windows/macOS/Linux kurulum rehberi.",
    fileUrl: '/downloads/colibri-kurulum-rehberi.md',
    fileName: 'colibri-kurulum-rehberi.md',
    cover: '/kapaklar/colibri.jpg',
  },
  {
    id: 'bilge',
    keyword: 'BİLGE',
    title: "TÜBİTAK BİLGE: 5 Açık Türkçe Dil Modeli & Kıyaslamalar",
    category: 'Rehber',
    format: 'İnceleme · Markdown · Video',
    size: '8 KB',
    desc: "TÜBİTAK BİLGEM'in yayınladığı 5 BİLGE modeli (1B, 9B, 27B ve Embedding), VRAM gereksinimleri, kıyaslama tabloları, lisans kuralları ve resmî kaynakça.",
    fileUrl: '/downloads/tubitak-bilge-rehberi.md',
    fileName: 'tubitak-bilge-rehberi.md',
    cover: '/kapaklar/bilge.jpg',
  },
  {
    id: 'fast',
    keyword: 'FAST',
    title: "Windows'ta AI Ajanlarını Hızlandırma: fastsh",
    category: 'Rehber',
    format: 'Rehber · Markdown · Video',
    size: '13,5 KB',
    desc: "Windows'ta Claude Code, Antigravity, Codex CLI ve Cursor komutlarını hızlandıran açık kaynak Rust MCP aracı. 3 tur gerçek test verileri ve adım adım kurulum rehberi.",
    fileUrl: '/downloads/fastsh-kurulum-rehberi.md',
    fileName: 'fastsh-kurulum-rehberi.md',
    cover: '/kapaklar/fast.jpg',
  },
  {
    id: 'openreply',
    keyword: 'KURULUM',
    title: 'OpenReply Doküman Portalı ($0 Instagram DM Otomasyonu)',
    category: 'Rehber',
    format: 'Portal · ZIP · MD · PDF',
    size: '215 KB',
    desc: 'ManyChat’e açık kaynak alternatif OpenReply için $0 bulut mimarisi, 12 gerçek hata çözümü, AI Skill paketi ve kurulum rehberi.',
    fileUrl: '/downloads/openreply-rehberi.md',
    fileName: 'openreply-rehberi.md',
    cover: '/kapaklar/yapay-zeka-rolleri.jpg',
  },
  {
    id: 'openreply-akis',
    keyword: 'KURULUM · AKIŞ',
    title: 'OpenReply Animasyonlu İnteraktif Akış Şeması',
    category: 'Rehber',
    format: 'İnteraktif Akış Şeması',
    size: 'Canlı',
    desc: 'Instagram yorumundan Meta Webhook, Vercel, Redis, Oracle 7/24 Worker ve Follow Gate döngüsüne canlı simülasyonlu mimari şema.',
    fileUrl: '/downloads/openreply/openreply-kurulum-akisi.pdf',
    fileName: 'openreply-kurulum-akisi.pdf',
    cover: '/kapaklar/yapay-zeka-rolleri.jpg',
  },
  {
    id: '50-claude-animasyonu',
    keyword: 'HARAKET · #ANIMASYON',
    title: '50 Claude Animasyonu Promptları',
    category: 'Prompt',
    format: 'Markdown (.md)',
    size: '106 KB',
    desc: 'Arayüz ve mikro-etkileşimler için canlı gösterimli 50 animasyon promptu.',
    fileUrl: '/downloads/50-Claude-Animations.md',
    fileName: '50-Claude-Animations.md',
    cover: '/kapaklar/50-claude-animasyonu.png',
  },
  {
    id: 'caveman-testi',
    keyword: 'CAVEMAN · #TOKEN',
    title: 'Caveman Testi: Gerçek mi, Abartı mı?',
    category: 'Test',
    format: 'Markdown (.md)',
    size: '18 KB',
    desc: '174 çalıştırmalık A/B/C testi: caveman cevabı kısaltıyor ama faturayı düşürmüyor.',
    fileUrl: '/downloads/caveman-test-raporu.md',
    fileName: 'caveman-test-raporu.md',
    cover: '/kapaklar/context-window.jpg',
  },
  {
    id: 'claude-token-direktifleri',
    keyword: 'DİREKTİF',
    title: "Claude'un Kendi Mühendislerinden Direktifler",
    category: 'Rehber',
    format: 'Markdown (.md)',
    size: '5,4 KB',
    desc: "Claude'da araçsız daha az token harcamak için 10 yöntem.",
    fileUrl: '/downloads/claude-token-direktifleri.md',
    fileName: 'claude-token-direktifleri.md',
    cover: '/kapaklar/token.jpg',
  },
];

export const WORK_STEPS: WorkStep[] = [
  {
    step: '01',
    label: '01 İzle',
    title: '01 Videoyu İzle',
    description: 'Instagram veya TikTok’ta paylaştığım yapay zekâ ve teknoloji videolarından ilgini çekeni izle.',
  },
  {
    step: '02',
    label: '02 Yorum',
    title: '02 Anahtar Kelimeyi Gör',
    description: 'Videonun yorumlarında paylaştığım anahtar kelimeyi (örneğin HARAKET veya ANIMASYON) not et.',
  },
  {
    step: '03',
    label: '03 İndir',
    title: '03 Dosyayı Buradan İndir',
    description: 'Aşağıdaki kaynak merkezinden ilgili kartı bul ve tek tıkla doğrudan cihazına indir.',
  },
  {
    step: '04',
    label: '04 Takip Et',
    title: '04 Yeni İçerikleri Kaçırma',
    description: 'Yeni yapay zekâ videoları ve incelemeler için @burakoksuz.tech ve @burakoksuz.ai hesaplarını takip et.',
  },
];
