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
  category: 'Prompt' | 'Yapay Zekâ 101';
  format: string;
  size: string;
  desc: string;
  fileUrl: string;
  fileName: string;
  cover: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'Yapay Zekâ' | 'Teknoloji' | 'Haberler';
  date: string;
  readTime: string;
  excerpt: string;
  status: 'Taslak' | 'Yakında';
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
  avatar: '/avatar/selam.webp',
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
    id: '50-claude-animasyonu',
    code: 'ANIMASYON',
    title: '50 Claude animasyonu',
    platform: 'Instagram & TikTok',
    category: 'Ana Video · Prompt',
    duration: '00:58',
    desc: 'Web arayüzleri için hazırlanan 50 mikro-etkileşim ve animasyon promptu. Yorumlara ANIMASYON yazanlar için tüm set burada.',
    cover: '/kapaklar/50-claude-animasyonu.jpg',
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
    id: '50-claude-animasyonu',
    keyword: 'ANIMASYON',
    title: '50 Claude Animasyonu Promptları',
    category: 'Prompt',
    format: 'Markdown (.md)',
    size: '46 KB',
    desc: 'Arayüz ve mikro-etkileşimler için canlı gösterimli 50 animasyon promptu.',
    fileUrl: '/downloads/50-Claude-Animations.md',
    fileName: '50-Claude-Animations.md',
    cover: '/kapaklar/50-claude-animasyonu.jpg',
  },
  {
    id: 'token',
    keyword: 'TOKEN',
    title: 'Token Nedir? (6 Slayt + Video)',
    category: 'Yapay Zekâ 101',
    format: '6 Slayt · Video',
    size: '3 KB',
    desc: 'Yapay zekâda token, token kimliği ve girdi/çıktı kotası anlatımı.',
    fileUrl: '/downloads/yapay-zeka-101-notlar.md',
    fileName: 'yapay-zeka-101-notlar.md',
    cover: '/kapaklar/token.jpg',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'ai-haberler-yakinda',
    title: 'Haftalık Yapay Zekâ & Teknoloji Notları',
    category: 'Haberler',
    date: 'Yakında',
    readTime: '3 dk',
    excerpt: 'Yeni çıkan modeller, açık kaynak araçlar ve günlük iş akışını etkileyen teknoloji haberleri burada toplanacak.',
    status: 'Yakında',
  },
  {
    id: 'agentic-workflow-blog',
    title: 'Ajan Tabanlı Kodlama Araçları Nereye Gidiyor?',
    category: 'Yapay Zekâ',
    date: 'Taslak',
    readTime: '5 dk',
    excerpt: 'MCP sunucuları, yerel araç entegrasyonları ve içerik üreticileri için pratik otomasyon yaklaşımları.',
    status: 'Taslak',
  },
  {
    id: 'icerik-otomasyon-notlari',
    title: 'Kısa Video Üretiminde Teknik Altyapı',
    category: 'Teknoloji',
    date: 'Taslak',
    readTime: '4 dk',
    excerpt: 'Instagram Reels ve TikTok içeriklerini destekleyen kaynak dağıtımı ve dosya paylaşım düzeni.',
    status: 'Taslak',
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
    description: 'Videonun yorumlarında paylaştığım anahtar kelimeyi (örneğin ANIMASYON, TOKEN) not et.',
  },
  {
    step: '03',
    label: '03 İndir',
    title: '03 Dosyayı Buradan İndir',
    description: 'Aşağıdaki kaynak merkezinden ilgili kartı bul ve tek tıkla doğrudan cihazına indir.',
  },
  {
    step: '04',
    label: '04 Oku',
    title: '04 Blog & Haberleri Takip Et',
    description: 'Yakında açılacak blog bölümünde yapay zekâ ve teknoloji gündemini özet yazılarla takip et.',
  },
];
