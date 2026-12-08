export interface OpenReplyCapability {
  id: string;
  title: string;
  desc: string;
  tag: string;
}

export interface OpenReplyStackLayer {
  layer: string;
  service: string;
  region: string;
  cost: string;
  role: string;
  note: string;
}

export interface OpenReplyTrap {
  id: number;
  category: 'Meta & Webhook' | 'Vercel & Redis' | 'Worker & Yerel' | 'DM & Follow Gate';
  severity: 'Kritik' | 'Dikkat';
  symptom: string;
  cause: string;
  fix: string;
  code?: string;
}

export interface OpenReplySetupStage {
  id: string;
  stageNum: string;
  title: string;
  subtitle: string;
  duration: string;
  accent: 'cobalt' | 'amber' | 'emerald' | 'ink';
  summary: string;
  checklist: string[];
  trapNote: string;
  command?: string;
}

export interface SkillFolderFile {
  path: string;
  name: string;
  folder: string;
  badge: string;
  summary: string;
  content: string;
}

export interface FlowNodeSpec {
  id: string;
  stepNum: string;
  title: string;
  shortLabel: string;
  service: string;
  cost: string;
  accent: 'instagram' | 'cobalt' | 'ink' | 'red' | 'emerald' | 'amber';
  latency: string;
  x: number;
  y: number;
  w: number;
  h: number;
  summary: string;
  details: string[];
  envKeys: string[];
  criticalTrap: string;
}

export interface SimulationStep {
  nodeId: string;
  edgeId?: string;
  title: string;
  narration: string;
  payloadPreview: string;
  statusTag: string;
  durationMs: number;
}

export const OPENREPLY_CAPABILITIES: OpenReplyCapability[] = [
  {
    id: 'comment-dm',
    title: 'Yorum → DM Otomasyonu',
    desc: 'Seçtiğin gönderiye, sonraki Reels’e veya tüm gönderilere anahtar kelime tanımlarsın; yorum geldiği anda resmi özel mesaj gider.',
    tag: 'Graph API',
  },
  {
    id: 'public-reply',
    title: 'Yoruma Herkese Açık Yanıt',
    desc: 'DM gönderirken yorumun altına rastgele varyasyonlarla “DM kutuna bıraktım” gibi doğal yanıtlar bırakarak etkileşimi canlı tutar.',
    tag: 'Varyasyonlu',
  },
  {
    id: 'story-dm',
    title: 'Story Yanıtı & Direkt DM',
    desc: 'Sadece gönderi yorumlarında değil; Hikayelere yazılan anahtar kelimelerde ve doğrudan gelen DM’lerde de aynı kurguyu tetikler.',
    tag: 'Çoklu Tetik',
  },
  {
    id: 'follow-gate',
    title: 'Takip Şartı (Follow Gate)',
    desc: 'Linki paylaşmadan önce is_user_follow_business ile takip durumunu kontrol eder; takip etmiyorsa “Önce takip et, sonra butona bas” mesajı gönderir.',
    tag: 'Dönüşüm',
  },
  {
    id: 'ctr',
    title: 'Tıklama Takibi (CTR)',
    desc: 'DM içine en fazla 2 adet tıklanabilir link butonu ekler ve hangi kampanyanın ne kadar tıklama getirdiğini panelde ölçer.',
    tag: 'Analitik',
  },
];

export const OPENREPLY_REALITIES = [
  {
    num: '01',
    title: 'Tek bir uygulama değil, 2 ayrı süreçtir',
    desc: 'Web arayüzü ve webhook’ları karşılayan Next.js uygulaması ile arka planda BullMQ kuyruğunu dinleyip DM gönderen sürekli açık bir Worker süreci gerekir.',
  },
  {
    num: '02',
    title: 'Meta Developer Paneli sabır ister',
    desc: 'Ekim 2026 sonrası açılan yeni Meta uygulamalarında eski Instagram Login kaldırıldı. Unified Login, Business Portfolio ve Permissions and features adımlarını eksiksiz geçmek şart.',
  },
  {
    num: '03',
    title: 'Kendi hesabın için App Review şart değil',
    desc: 'SaaS olarak başkalarına açmayacaksan şirket belgesi veya Meta onayı gerekmez. Hesabını Instagram Tester ekleyip uygulamayı Live yapman yeterli — ve test bitince de Tester rolünden çıkmamalısın.',
  },
];

export const OPENREPLY_CLOUD_STACK: OpenReplyStackLayer[] = [
  {
    layer: 'Web & Webhook',
    service: 'Vercel (Hobby)',
    region: 'Edge / EU',
    cost: '$0 / ay',
    role: 'Yönetim paneli, Magic Link girişi ve Meta /api/webhook uç noktası',
    note: 'Build sırasında prisma migrate deploy tabloları otomatik kurar.',
  },
  {
    layer: 'Veritabanı',
    service: 'Neon (PostgreSQL)',
    region: 'Frankfurt (eu-central-1)',
    cost: '$0 / ay',
    role: 'Kampanyalar, bağlı hesaplar, şifreli tokenlar ve DM logları',
    note: 'Serverless Postgres; 0,5 GB ücretsiz plan bireysel hesaplar için fazlasıyla yeterli.',
  },
  {
    layer: 'Kuyruk & Rate Limit',
    service: 'Redis Cloud (30 MB TCP)',
    region: 'Frankfurt (eu-central-1)',
    cost: '$0 / ay',
    role: 'BullMQ gönderim kuyruğu ve saatlik hız sınırı yönetimi',
    note: 'Upstash HTTP Redis BullMQ ile çalışmaz; mutlaka standart TCP Redis kullan.',
  },
  {
    layer: '7/24 Worker',
    service: 'Oracle Cloud Always Free VM',
    region: 'Germany Central (Frankfurt)',
    cost: '$0 / ay',
    role: 'Sürekli ayakta kalan Ubuntu 24.04 + Node 22 + pm2 DM işçisi',
    note: 'VM.Standard.E2.1.Micro (1 GB RAM) + 1 GB swap ile sorunsuz çalışır.',
  },
];

export const OPENREPLY_DECISIONS = [
  {
    num: 'Karar 1',
    title: 'Kurulum Modu',
    options: [
      { label: '7/24 Ücretsiz Bulut ($0/ay)', desc: 'Vercel + Neon + Redis Cloud + Oracle Always Free VM. Bilgisayar kapalıyken de saniyeler içinde DM atar.', recommended: true },
      { label: 'Hızlı Ücretli Bulut (~$5/ay)', desc: 'Vercel Hobby (Web) + Railway (Worker + Postgres + Redis). Sunucu kurulumu istemeyenler için.' },
      { label: 'Bilgisayarda Yerel Test ($0)', desc: 'Docker Desktop + cloudflared / ngrok HTTPS tüneli. Deneme ve video çekimi için ideal.' },
    ],
  },
  {
    num: 'Karar 2',
    title: 'Instagram Bağlantısı',
    options: [
      { label: 'Kendi Meta Uygulaman (Ücretsiz)', desc: 'App Review gerekmez, tüm özellikler açık ve gönderi sınırı yoktur.', recommended: true },
      { label: 'Zernio (Ücretli Köprü)', desc: 'Meta paneliyle uğraştırmaz ama yine kendi sunucun gerekir ve son 25 gönderiyle sınırlıdır.' },
    ],
  },
  {
    num: 'Karar 3',
    title: 'Giriş E-postası (Magic Link)',
    options: [
      { label: 'Gmail SMTP (Domain Gerekmez)', desc: '2FA + 16 haneli Uygulama Şifresi ile ücretsiz. Kullanıcı adındaki @ yerine mutlaka %40 yazılır.', recommended: true },
      { label: 'Resend (Özel Domain)', desc: 'Ayda 3.000 e-posta ücretsiz; doğrulanmış özel domain gerektirir.' },
    ],
  },
];

export const OPENREPLY_TRAPS: OpenReplyTrap[] = [
  {
    id: 1,
    category: 'Meta & Webhook',
    severity: 'Kritik',
    symptom: 'Meta Use Cases ekranında Instagram görünmüyor',
    cause: 'Soldaki filtre varsayılan olarak “Featured (6)” seçili gelir ve Instagram bu listede yer almaz.',
    fix: 'Sol filtreden “All (20)” veya “Business messaging (3)” seç, ardından “Manage messaging & content on Instagram” kutusunu işaretle.',
  },
  {
    id: 2,
    category: 'Meta & Webhook',
    severity: 'Kritik',
    symptom: 'business_management izni konfigürasyonda çıkmıyor',
    cause: 'Configuration editörü yalnızca uygulamaya daha önce eklenmiş izinleri listeler; doğrudan aratınca “No matching results” verir.',
    fix: 'Önce Kullanım durumları → Özelleştir → Permissions and features altından business_management yanındaki “+ Ekle” butonuna bas; sonra Facebook Login for Business → Configurations → Edit içine dön.',
  },
  {
    id: 3,
    category: 'DM & Follow Gate',
    severity: 'Kritik',
    symptom: 'İlk DM gidiyor ama “Linki Gönder” / “Takip Ettim” butonuna basınca 2. mesaj gelmiyor',
    cause: 'DM içi buton tıklamaları messages değil messaging_postbacks webhook alanından gelir (veya eski ManyChat bağlantısı thread owner kalmıştır).',
    fix: 'Webhook aboneliklerinde comments ve messages yanında mutlaka messaging_postbacks alanını da aç. Eski ManyChat varsa Meta Business Suite → Conversation routing altından kontrolü OpenReply’a devret.',
  },
  {
    id: 4,
    category: 'Vercel & Redis',
    severity: 'Kritik',
    symptom: '/api/health 20 saniye bekleyip zaman aşımına düşüyor',
    cause: 'Redis Cloud CLI sekmesinden kopyalarken URL’nin başında “redis-cli -u ” ön eki kalmıştır ve ioredis sonsuz bağlanmayı dener.',
    fix: 'REDIS_URL değerinin doğrudan redis://default:...@host:port ile başladığını doğrula ve Vercel’de Redeploy yap.',
    code: 'REDIS_URL=redis://default:<SIFRE>@<HOST>:<PORT>',
  },
  {
    id: 5,
    category: 'Worker & Yerel',
    severity: 'Kritik',
    symptom: 'Worker “DATABASE_URL environment variable is required” hatası veriyor',
    cause: 'npm run worker komutu tsx çalıştırır; tsx aracı Windows ve birçok Linux ortamında .env dosyasını kendiliğinden yüklemez.',
    fix: 'Worker’ı mutlaka --env-file=.env bayrağıyla başlat.',
    code: 'npx tsx --env-file=.env worker/dm-worker.ts',
  },
  {
    id: 6,
    category: 'Vercel & Redis',
    severity: 'Kritik',
    symptom: 'Magic Link giriş e-postasındaki link eski/yanlış adrese veya modeme gidiyor',
    cause: 'NEXTAUTH_URL ilk deployda geçici değerde kalmış veya güncellendikten sonra Redeploy atlanmıştır.',
    fix: 'Vercel → Settings → Environment Variables içindeki NEXTAUTH_URL değerini kalıcı https://<proje>.vercel.app yap ve mutlaka Redeploy al.',
  },
  {
    id: 7,
    category: 'Worker & Yerel',
    severity: 'Dikkat',
    symptom: 'Yerel tünelde panel sayfaları boş gri kutularda (skeleton) takılı kalıyor',
    cause: 'next dev (Turbopack) modundaki çok parçalı JS chunk’ları cloudflared / ngrok tüneli üzerinden takılabiliyor.',
    fix: 'Yerel testte next dev yerine production build alıp başlat.',
    code: 'npm run build && npm run start',
  },
  {
    id: 8,
    category: 'Meta & Webhook',
    severity: 'Dikkat',
    symptom: 'Webhook doğrulamasında “couldn’t be validated” hatası alınıyor',
    cause: 'Tünel adresi kopmuş/değişmiş olabilir veya Callback URL başında https:// (hatta tek bir h harfi) eksik kalmıştır.',
    fix: 'Önce tarayıcıdan /api/health açıldığını doğrula, ardından Callback URL’nin eksiksiz https://<DOMAIN>/api/webhook olduğunu kontrol et.',
  },
  {
    id: 9,
    category: 'Meta & Webhook',
    severity: 'Dikkat',
    symptom: 'Data deletion instructions URL reddediliyor (“should represent a valid URL”)',
    cause: 'App domains veya Category alanı boştur ya da Meta doğrulayıcısı trycloudflare.com gibi geçici tünel domainlerini engelliyordur.',
    fix: 'App settings → Basic altında App domains ve Category alanlarını doldur; yerel testte geçici olarak kendi domainini veya https://openreply.diwen.dev/data-deletion kullan.',
  },
  {
    id: 10,
    category: 'DM & Follow Gate',
    severity: 'Dikkat',
    symptom: 'Kendi tanımlamadığın “Bize ulaştığınız için teşekkürler” mesajı gidiyor',
    cause: 'Meta Business Suite veya Instagram’ın kendi varsayılan “Anında Yanıt (Instant Reply)” otomasyonu açıktır.',
    fix: 'business.facebook.com → Gelen Kutusu → Otomasyonlar → Anında Yanıt ve Instagram → Hoş geldiniz mesajı ayarlarını kapat.',
  },
  {
    id: 11,
    category: 'DM & Follow Gate',
    severity: 'Dikkat',
    symptom: 'İlk açılış DM’inde {link} yazısı linke dönüşmüyor',
    cause: '{link} değişkeni yalnızca en sondaki “a DM with a link” mesajında çözülür.',
    fix: 'Açılış DM’ine {link} yazma; kullanıcıyı sadece butonla 2. adıma yönlendir.',
  },
  {
    id: 12,
    category: 'Meta & Webhook',
    severity: 'Kritik',
    symptom: 'Test bitince hesap koptu veya kendi yorumun otomasyonu tetiklemiyor',
    cause: 'App Review olmadan Live modda sadece Instagram Tester rolündeki hesaplar bağlanır; ayrıca Meta kendi hesabından attığın yorumu kendi otomasyonuna tetikletmez.',
    fix: 'Kendini asla Instagram Tester rolünden çıkarma ve canlı testi mutlaka farklı bir Instagram hesabından yorum atarak yap.',
  },
];

export const ORACLE_SETUP_COMMANDS = `# 1) 1 GB RAM makine rahat çalışsın diye 1 GB swap ekle
sudo fallocate -l 1G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

# 2) Node.js 22, git ve pm2 kur
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs git
sudo npm install -g pm2

# 3) OpenReply kur (Vercel ile birebir aynı .env içeriğini ~/openreply/.env içine koy)
git clone --depth 1 https://github.com/diwenne/openreply.git ~/openreply
cd ~/openreply
npm install
npm run db:generate

# 4) Worker'ı pm2 ile 7/24 başlat ve reboot sonrası otomatik açılmasını sağla
pm2 start "npx tsx --env-file=.env worker/dm-worker.ts" --name openreply-worker
pm2 save
sudo pm2 startup systemd -u ubuntu --hp /home/ubuntu`;

export const LOCAL_SETUP_COMMANDS = `# 1) Repoyu klonla ve bağımlılıkları kur
git clone https://github.com/diwenne/openreply.git
cd openreply
npm install
cp .env.example .env

# 2) Docker Desktop ile PostgreSQL + Redis kaldır ve tabloları oluştur
docker compose up -d
npm run db:generate
npm run db:migrate

# 3) Terminal 1: HTTPS tüneli başlat (çıkan adresi .env -> NEXTAUTH_URL yap)
cloudflared tunnel --url http://localhost:3000

# 4) Terminal 2: Production build ile web uygulamasını başlat (next dev yerine!)
npm run build && npm run start

# 5) Terminal 3: Worker'ı --env-file=.env ile başlat
npx tsx --env-file=.env worker/dm-worker.ts`;

export const ENV_TEMPLATE_TEXT = `# Uygulama Adresi (Web ve Worker'da birebir aynı olmalı)
NEXTAUTH_URL=https://<SENIN_DOMAININ_VEYA_VERCEL_ADRESIN>

# Rastgele Gizli Anahtarlar
# Üretmek için: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
NEXTAUTH_SECRET=<RASTGELE_32_BYTE_BASE64>
CRON_SECRET=<RASTGELE_32_BYTE_BASE64>

# 64 karakter hex (Web ve Worker'da BİREBİR AYNI olmalı, değişirse hesaplar kopar!)
# Üretmek için: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
ENCRYPTION_KEY=<RASTGELE_64_KARAKTER_HEX>

# Veritabanı ve Kuyruk
DATABASE_URL=postgresql://<KULLANICI>:<SIFRE>@<HOST>/<DB>?sslmode=require
REDIS_URL=redis://default:<SIFRE>@<HOST>:<PORT>

# Giriş E-postası (Seçenek A: Resend | Seçenek B: Gmail/SMTP)
# RESEND_API_KEY=re_...
EMAIL_SERVER=smtps://<MAIL_KULLANICI>%40gmail.com:<16_HANELI_UYGULAMA_SIFRESI>@smtp.gmail.com:465
EMAIL_FROM=OpenReply <<SENIN_MAILIN@gmail.com>>
ALLOWED_EMAILS=<SENIN_MAILIN@gmail.com>

# Meta Developer (Unified Login - Ekim 2026+)
META_GRAPH_API_VERSION=v25.0
META_LOGIN_CONFIG_ID=<UNIFIED_LOGIN_CONFIGURATION_ID>
META_APP_ID=<META_APP_ID>
FACEBOOK_APP_SECRET=<META_APP_SECRET>
WEBHOOK_VERIFY_TOKEN=<RASTGELE_DOGRULAMA_METNI>

# Hız Sınırı Koruması (Instagram geçici engellerini önlemek için önerilir)
COMMENT_DM_MAX_PER_HOUR=90`;

export const AI_ASSISTANT_PROMPT = `Ekteki OpenReply Skill paketini (SKILL.md ve references/ altındaki dosyaları) oku.
Kod bilmeyen bir kullanıcıya OpenReply'ı sıfırdan kurduruyormuş gibi benimle adım adım ilerle:
1. Tek seferde sadece 1 aşama ver ve ekranımda ne gördüğümü sor.
2. Gizli anahtarlarımı asla sohbete yazdırma, doğrudan .env veya Vercel paneline girmemi iste.
3. Meta Unified Login, business_management, messaging_postbacks, Redis URL temizliği ve worker --env-file=.env tuzaklarını her adımda kontrol et.
Hazırsan ilk karar sorularıyla başla.`;

export const SKILL_FOLDER_FILES: SkillFolderFile[] = [
  {
    path: 'skill/SKILL.md',
    name: 'SKILL.md',
    folder: 'skill/',
    badge: 'Ana Talimat',
    summary: 'Claude, Codex, Antigravity ve Gemini için davranış kuralları, 3 başlangıç kararı, 7 adımlık kurulum sırası ve güvenlik kuralları.',
    content: `name: openreply-kurulum-rehberi
description: OpenReply (diwenne/openreply) açık kaynak Instagram yorum-DM otomasyonunu sıfırdan, kod bilmeyen bir kullanıcıya bile adım adım kurduran AI asistanı kılavuzu.

• Tek seferde en fazla 2-3 net adım verir, her aşamada ekran doğrulaması ister.
• ENCRYPTION_KEY, FACEBOOK_APP_SECRET, DATABASE_URL gibi sırları asla sohbete yazdırmaz.
• Kurulum modu (Yerel / $0 Bulut / Railway), Instagram bağlantısı (Kendi Meta App / Zernio) ve Magic Link (Gmail SMTP / Resend) kararlarını baştan netleştirir.
• 7 adımlı akışla Fork → Anahtar üretimi → Neon/Redis → Vercel Deploy → Oracle pm2 Worker → Meta Unified Login → Canlı Test sürecini yönetir.`,
  },
  {
    path: 'skill/references/bulut-ucretsiz-mimari.md',
    name: 'bulut-ucretsiz-mimari.md',
    folder: 'skill/references/',
    badge: '$0 Bulut',
    summary: 'Vercel Hobby + Neon PostgreSQL + Redis Cloud 30 MB TCP + Oracle Cloud Always Free VM (Frankfurt) kurulum adımları ve pm2 komutları.',
    content: `4 Ücretsiz Bulut Servisi (Önerilen Bölge: Frankfurt / eu-central-1):
1. GitHub Fork: diwenne/openreply (Public kalabilir, .env yüklenmez)
2. Neon PostgreSQL: Connection String al
3. Redis Cloud: 30 MB Free TCP (Upstash HTTP çalışmaz; "redis-cli -u " ön ekini sil!)
4. Vercel Hobby: Import → Env gir → Deploy → Kalıcı URL'yi NEXTAUTH_URL yap → Redeploy
5. Oracle Always Free VM: Önce VCN Wizard ile internet çıkışlı ağ aç → Ubuntu 24.04 + VM.Standard.E2.1.Micro → 1 GB swap + Node 22 + pm2 → npx tsx --env-file=.env worker/dm-worker.ts
6. Doğrulama: /api/health → HTTP 200, status: "ok", worker.healthy: true`,
  },
  {
    path: 'skill/references/meta-unified-login.md',
    name: 'meta-unified-login.md',
    folder: 'skill/references/',
    badge: 'Meta API',
    summary: 'Ekim 2026 sonrası değişen Meta Developer Unified Login, gizli filtre tuzağı, Business Portfolio, business_management ve 3 Webhook aboneliği.',
    content: `6 Kritik Meta Developer Adımı (Ekim 2026+):
1. Business App aç → Use cases filtresini "Featured (6)" yerine "All (20)" veya "Business messaging (3)" yap → Manage messaging & content on Instagram seç.
2. API setup with Unified login → "+ Business portfolio" ile portföy bağla.
3. Redirect URL kaydet: https://<DOMAIN>/api/instagram/callback → Configuration ID al.
4. Önce Permissions and features → business_management "+ Ekle", sonra Configurations → Edit içinden seç ve ads_* tiklerini kaldır.
5. App roles → Instagram Tester ekle → Telefondan "Tester invites" kabul et (ve rolü asla silme!).
6. Webhook: comments + messages + messaging_postbacks abone ol → App settings → Basic (/privacy, /terms, /data-deletion) → Publish (Live).`,
  },
  {
    path: 'skill/references/sorun-giderme.md',
    name: 'sorun-giderme.md',
    folder: 'skill/references/',
    badge: '12 Çözüm',
    summary: 'Gerçek kurulumda karşılaşılan 12 hata belirtisi, kök nedenleri ve tek hamlede çözüm tablosu.',
    content: `Kapsanan 12 Gerçek Hata:
• Meta Use Cases'te Instagram görünmüyor (Featured filtresi)
• business_management konfigürasyonda çıkmıyor
• Webhook doğrulama hatası (couldn't be validated)
• Data deletion URL tünel reddi (trycloudflare.com)
• Magic Link yanlış adrese gidiyor (NEXTAUTH_URL + Redeploy)
• /api/health 20 sn zaman aşımı (REDIS_URL başında redis-cli -u)
• next dev boş gri kutularda takılıyor (npm run build && start)
• Worker DATABASE_URL hatası (--env-file=.env)
• Butona basınca 2. mesaj gitmiyor (messaging_postbacks / ManyChat routing)
• İstenmeyen "Teşekkürler" mesajı (Meta Business Suite Anında Yanıt)
• Açılış DM'inde {link} dönüşmüyor`,
  },
  {
    path: 'skill/references/yerel-kurulum-windows.md',
    name: 'yerel-kurulum-windows.md',
    folder: 'skill/references/',
    badge: 'Yerel Test',
    summary: 'Windows / macOS üzerinde Docker Desktop + cloudflared tüneli ile hızlı test kurulumu ve 2 kritik yerel tuzak.',
    content: `Gereksinimler: Node.js 20+, Docker Desktop, cloudflared (veya ngrok)
1. git clone https://github.com/diwenne/openreply.git && npm install
2. docker compose up -d && npm run db:generate && npm run db:migrate
3. cloudflared tunnel --url http://localhost:3000 → URL'yi NEXTAUTH_URL yap
4. next dev yerine production çalıştır: npm run build && npm run start
5. Worker'ı ayrı terminalde başlat: npx tsx --env-file=.env worker/dm-worker.ts`,
  },
  {
    path: 'skill/templates/env.template',
    name: 'env.template',
    folder: 'skill/templates/',
    badge: 'Şablon',
    summary: 'Web (Vercel) ve Worker (Oracle VM) arasında birebir senkron tutulması gereken eksiksiz ortam değişkeni şablonu.',
    content: ENV_TEMPLATE_TEXT,
  },
];

export const SETUP_ROADMAP_STAGES: OpenReplySetupStage[] = [
  {
    id: 'stage-1',
    stageNum: '01',
    title: 'Altyapı Hazırlığı',
    subtitle: 'GitHub Fork + Neon + Redis Cloud + Mail',
    duration: '~5 dk',
    accent: 'cobalt',
    summary: 'Tüm servisleri aynı bölgede (Frankfurt / eu-central-1) ücretsiz planla açıp bağlantı adreslerini hazırlarsın.',
    checklist: [
      'diwenne/openreply reposunu GitHub hesabına Fork’la (Public kalabilir)',
      'Neon.tech’te Frankfurt bölgesinde ücretsiz PostgreSQL aç',
      'Redis Cloud’da 30 MB Free TCP Redis aç (“redis-cli -u ” ön ekini temizle)',
      'Gmail 2FA + 16 haneli Uygulama Şifresi (@ yerine %40) veya Resend hazırla',
    ],
    trapNote: 'Upstash HTTP Redis BullMQ ile çalışmaz; mutlaka TCP Redis Cloud kullan.',
    command: 'node -e "console.log(require(\'crypto\').randomBytes(32).toString(\'hex\'))"',
  },
  {
    id: 'stage-2',
    stageNum: '02',
    title: 'Vercel Web & Webhook',
    subtitle: 'Deploy + Kalıcı HTTPS + Redeploy',
    duration: '~5 dk',
    accent: 'ink',
    summary: 'Next.js panelini ve Meta’nın veri göndereceği /api/webhook uç noktasını Vercel Hobby üzerinde kalıcı HTTPS ile yayınlarsın.',
    checklist: [
      'Fork’ladığın repoyu vercel.com/new üzerinden import et',
      'Tüm .env değişkenlerini girip ilk Deploy’u al (Prisma tabloları otomatik kurulur)',
      'Oluşan kalıcı https://<proje>.vercel.app adresini NEXTAUTH_URL içine yaz',
      'Değişikliğin geçerli olması için mutlaka Redeploy al ve /api/health kontrol et',
    ],
    trapNote: 'NEXTAUTH_URL güncellendikten sonra Redeploy atlanırsa giriş e-postası eski adrese gider.',
  },
  {
    id: 'stage-3',
    stageNum: '03',
    title: 'Meta Unified Login & Webhook',
    subtitle: 'Business Portfolio + 3 Webhook İzni + Live',
    duration: '~15 dk',
    accent: 'amber',
    summary: 'Ekim 2026 sonrası yeni Meta Developer panelinde Unified Login, business_management izni ve 3 zorunlu webhook aboneliğini bağlarsın.',
    checklist: [
      'Business App aç, filtreyi “All (20)” yap ve Manage messaging & content on Instagram seç',
      'Business Portfolio bağla, /api/instagram/callback Redirect URL kaydet ve Configuration oluştur',
      'Önce Permissions and features → business_management “+ Ekle”, sonra Configuration Edit’te seç',
      'Instagram Tester ekle, telefondan kabul et (ve rolü asla silme!)',
      'Webhook: comments + messages + messaging_postbacks abone ol ve uygulamayı Live yap',
    ],
    trapNote: 'messaging_postbacks açılmazsa DM içindeki “Linki Gönder” / “Takip Ettim” butonları çalışmaz.',
  },
  {
    id: 'stage-4',
    stageNum: '04',
    title: 'Oracle Cloud 7/24 Worker',
    subtitle: 'Always Free Ubuntu VM + pm2',
    duration: '~15 dk',
    accent: 'emerald',
    summary: 'Vercel serverless olduğu için kapanır; kuyruğu 7/24 dinleyen ve hız sınırını yöneten Worker’ı Oracle Always Free sunucusunda ayağa kaldırırsın.',
    checklist: [
      'Oracle Cloud (Germany Central - Frankfurt) içinde VCN Wizard ile internet çıkışlı ağ oluştur',
      'Canonical Ubuntu 24.04 + VM.Standard.E2.1.Micro (1 GB RAM) instance aç',
      '1 GB swap alanı, Node.js 22 ve pm2 kur; Vercel ile birebir aynı .env dosyasını yerleştir',
      'Worker’ı pm2 + --env-file=.env ile başlat ve pm2 startup ile kalıcı yap',
    ],
    trapNote: 'Web ve Worker birebir aynı DATABASE_URL, REDIS_URL, NEXTAUTH_URL ve 64 hex ENCRYPTION_KEY kullanmalıdır.',
    command: 'pm2 start "npx tsx --env-file=.env worker/dm-worker.ts" --name openreply-worker',
  },
  {
    id: 'stage-5',
    stageNum: '05',
    title: 'Canlı Test & Follow Gate',
    subtitle: 'Yorum → Takip Kontrolü → Otomatik Link',
    duration: '~5 dk',
    accent: 'emerald',
    summary: 'Magic Link ile panele girip Instagram hesabını bağlar, farklı bir hesaptan yorum atarak tüm otomasyon zincirini doğrulayabilirsin.',
    checklist: [
      '/api/health üzerinde database, redis ve worker.healthy: true gör',
      'Settings → Connect Instagram ile İşletme/İçerik Üreticisi hesabını bağla',
      'Farklı bir Instagram hesabından anahtar kelime yorumu atıp açılış DM + Follow Gate’i test et',
      'Meta Business Suite → Otomasyonlar → “Anında Yanıt”ı kapat',
    ],
    trapNote: 'Kendi hesabından attığın yorum otomasyonu tetiklemez; testi mutlaka ikinci bir hesaptan yap.',
  },
];

// Interactive Flowchart Nodes (coordinate space: 1000 x 560)
export const FLOW_NODES: FlowNodeSpec[] = [
  {
    id: 'instagram',
    stepNum: '01',
    title: 'Instagram Kullanıcısı',
    shortLabel: 'Yorum / Story / DM',
    service: 'Instagram App',
    cost: 'Ücretsiz',
    accent: 'instagram',
    latency: '0 ms',
    x: 34,
    y: 72,
    w: 196,
    h: 104,
    summary: 'Kullanıcı gönderine anahtar kelime (“REHBER”) yazar, Story’ye yanıt verir veya DM içindeki butona tıklar.',
    details: [
      'Gönderi / Reels yorumu, Story yanıtı veya direkt DM ile tetiklenir',
      'Kendi hesabından atılan yorumlar Meta kuralı gereği tetiklenmez',
      'Hesap mutlaka İşletme (Business) veya İçerik Üreticisi (Creator) olmalıdır',
    ],
    envKeys: ['META_APP_ID'],
    criticalTrap: 'Testi kendi hesabından değil, mutlaka farklı bir Instagram hesabından yap.',
  },
  {
    id: 'meta',
    stepNum: '02',
    title: 'Meta Graph API & Webhook',
    shortLabel: '3 Webhook Alanı',
    service: 'Meta Developers',
    cost: '$0 / ay',
    accent: 'amber',
    latency: '~120 ms',
    x: 282,
    y: 72,
    w: 204,
    h: 104,
    summary: 'Resmi Instagram Graph API olayı yakalar ve tanımlı HTTPS webhook uç noktana imzalı JSON olarak iletir.',
    details: [
      'Şifre veya tarayıcı botu yok — %100 resmi Graph API (ban riski yok)',
      'comments, messages ve messaging_postbacks alanlarının üçü de açık olmalı',
      'App Review gerekmez; Instagram Tester rolü + Live modu yeterli',
    ],
    envKeys: ['META_GRAPH_API_VERSION', 'META_LOGIN_CONFIG_ID', 'WEBHOOK_VERIFY_TOKEN', 'FACEBOOK_APP_SECRET'],
    criticalTrap: 'messaging_postbacks aboneliği unutulursa DM içindeki “Linki Gönder / Takip Ettim” butonları çalışmaz!',
  },
  {
    id: 'vercel',
    stepNum: '03',
    title: 'Web Paneli & Webhook',
    shortLabel: '/api/webhook (Vercel)',
    service: 'Vercel Hobby',
    cost: '$0 / ay',
    accent: 'cobalt',
    latency: '~45 ms',
    x: 538,
    y: 72,
    w: 204,
    h: 104,
    summary: 'Next.js uygulaması /api/webhook üzerinden isteği doğrular, aktif kampanyayı eşler ve işi anında kuyruğa bırakır.',
    details: [
      'Serverless fonksiyon milisaniyeler içinde Meta’ya 200 OK döner',
      'Magic Link ile şifresiz yönetim paneli ve CTR tıklama istatistikleri sunar',
      'Build aşamasında prisma migrate deploy ile veritabanı şemasını güncel tutar',
    ],
    envKeys: ['NEXTAUTH_URL', 'NEXTAUTH_SECRET', 'EMAIL_SERVER', 'ALLOWED_EMAILS'],
    criticalTrap: 'Kalıcı Vercel domaini alındıktan sonra NEXTAUTH_URL güncellenip mutlaka Redeploy yapılmalı.',
  },
  {
    id: 'data',
    stepNum: '04',
    title: 'Redis Cloud + Neon DB',
    shortLabel: 'BullMQ & PostgreSQL',
    service: 'Redis + Neon (Frankfurt)',
    cost: '$0 / ay',
    accent: 'red',
    latency: '~25 ms',
    x: 786,
    y: 72,
    w: 184,
    h: 104,
    summary: 'BullMQ gönderim kuyruğu ve saatlik hız sayacı Redis Cloud’da; kampanyalar, şifreli tokenlar ve loglar Neon PostgreSQL’de tutulur.',
    details: [
      'Redis Cloud 30 MB Free TCP planı (Upstash HTTP çalışmaz)',
      'Neon PostgreSQL Frankfurt bölgesinde düşük gecikmeli depolama',
      'Access tokenlar 64 hex karakterlik ENCRYPTION_KEY ile şifrelenir',
    ],
    envKeys: ['DATABASE_URL', 'REDIS_URL', 'ENCRYPTION_KEY'],
    criticalTrap: 'REDIS_URL kopyalanırken başındaki “redis-cli -u ” temizlenmezse /api/health 20 sn bekleyip zaman aşımına düşer.',
  },
  {
    id: 'worker',
    stepNum: '05',
    title: '7/24 Oracle VM Worker',
    shortLabel: 'pm2 + Rate Limiter',
    service: 'Oracle Always Free',
    cost: '$0 / ay',
    accent: 'emerald',
    latency: '~180 ms',
    x: 538,
    y: 258,
    w: 224,
    h: 106,
    summary: 'Sürekli açık Ubuntu 24.04 sunucusundaki pm2 işçisi kuyruğu çeker, 90 DM/saat hız sınırını korur ve takip durumunu sorgular.',
    details: [
      'COMMENT_DM_MAX_PER_HOUR=90 ayarıyla Instagram geçici engellerini önler',
      '5 dakikada bir kaçan yorumları tarayarak güvenilirlik sağlar',
      'Web (Vercel) ile birebir aynı 4 çekirdek .env değişkenini paylaşır',
    ],
    envKeys: ['COMMENT_DM_MAX_PER_HOUR=90', 'DATABASE_URL', 'REDIS_URL', 'ENCRYPTION_KEY'],
    criticalTrap: 'Worker’ı npm run worker yerine mutlaka “npx tsx --env-file=.env worker/dm-worker.ts” ile başlat.',
  },
  {
    id: 'gate',
    stepNum: '06',
    title: 'Follow Gate Kontrolü',
    shortLabel: 'Takip Ediyor mu?',
    service: 'is_user_follow_business',
    cost: 'Dahili',
    accent: 'ink',
    latency: '~95 ms',
    x: 268,
    y: 258,
    w: 204,
    h: 106,
    summary: 'Worker, Meta Graph API’den kullanıcının hesabını takip edip etmediğini anlık sorgular ve akışı iki kola ayırır.',
    details: [
      'Takip etmiyorsa önce nazik bir “Takip et → Takip Ettim butonuna bas” DM’i atar',
      'Kullanıcı butona basınca messaging_postbacks ile yeniden kontrol tetiklenir',
      'Takip doğrulandığı anda tıklanabilir link kartı gönderilir',
    ],
    envKeys: ['META_GRAPH_API_VERSION'],
    criticalTrap: 'Follow Gate kapalıysa kullanıcı doğrudan Link DM’ine geçer; açıksa messaging_postbacks şarttır.',
  },
  {
    id: 'follow-dm',
    stepNum: '6A',
    title: 'Takip Daveti DM’i',
    shortLabel: 'Hayır → Butonla Dön',
    service: 'Postback Döngüsü',
    cost: 'Resmi DM',
    accent: 'amber',
    latency: '~140 ms',
    x: 34,
    y: 422,
    w: 266,
    h: 100,
    summary: '“Önce hesabımı takip et, ardından aşağıdaki ‘Takip Ettim’ butonuna bas!” mesajı gider. Buton tıklanınca döngü Meta Webhook’a geri döner.',
    details: [
      'Açılış DM’inde {link} değişkeni kullanılmaz, sadece postback butonu konur',
      'Buton tıklaması messaging_postbacks olayıyla Worker’ı tekrar tetikler',
      'Kullanıcı takip ettikten sonra 2. kontrolde link anında açılır',
    ],
    envKeys: ['WEBHOOK_VERIFY_TOKEN'],
    criticalTrap: 'Meta Business Suite’teki varsayılan “Anında Yanıt” açıksa bu mesajın üstüne ekstra karşılama mesajı gider — kapat!',
  },
  {
    id: 'link-dm',
    stepNum: '6B',
    title: 'Link DM + Yorum Yanıtı',
    shortLabel: 'Evet → CTR Link + Yanıt',
    service: 'Tamamlandı',
    cost: 'CTR Takipli',
    accent: 'emerald',
    latency: '~160 ms',
    x: 380,
    y: 422,
    w: 292,
    h: 100,
    summary: 'Kullanıcıya en fazla 2 tıklanabilir link butonlu son DM gider; eşzamanlı olarak yorumun altına rastgele varyasyonla “DM kutuna bıraktım!” yazılır.',
    details: [
      '{link} değişkeni yalnızca bu son “a DM with a link” adımında çalışır',
      'Tıklama sayısı (CTR) Neon veritabanına ve Vercel paneline anlık işlenir',
      'Toplam uçtan uca süre genellikle 1 saniyenin altındadır',
    ],
    envKeys: ['DATABASE_URL'],
    criticalTrap: 'Her şey yeşil: /api/health → status: "ok" ve worker.healthy: true.',
  },
];

export const SIMULATION_SCENARIOS: Record<'follower' | 'non-follower', {
  label: string;
  badge: string;
  desc: string;
  steps: SimulationStep[];
}> = {
  follower: {
    label: 'Takip Eden Kullanıcı',
    badge: 'Direkt Akış',
    desc: 'Kullanıcı zaten takipçin: yorumdan 1 saniyenin altında direkt link butonlu DM ve herkese açık yorum yanıtı gider.',
    steps: [
      {
        nodeId: 'instagram',
        title: '1. Yorum Geldi: “REHBER”',
        narration: 'Takipçin Reels videonun altına “REHBER” yorumunu bıraktı.',
        payloadPreview: 'event: comment · user: @ahmet.dev · text: "REHBER"',
        statusTag: 'Tetiklendi',
        durationMs: 1700,
      },
      {
        nodeId: 'meta',
        edgeId: 'e-ig-meta',
        title: '2. Meta Webhook İmzalı İstek Attı',
        narration: 'Instagram Graph API yorumu yakaladı ve comments webhook aboneliğiyle sunucuna iletti.',
        payloadPreview: 'POST /api/webhook · field: "comments" · signature: sha256 ✓',
        statusTag: '~120 ms',
        durationMs: 1800,
      },
      {
        nodeId: 'vercel',
        edgeId: 'e-meta-vercel',
        title: '3. Vercel Kampanyayı Eşleştirdi',
        narration: 'Next.js /api/webhook anahtar kelimeyi eşledi, Meta’ya anında 200 OK döndü ve işi kuyruğa yazdı.',
        payloadPreview: 'campaign: "openreply-rehber" · match: true · status: 200 OK',
        statusTag: '~45 ms',
        durationMs: 1800,
      },
      {
        nodeId: 'data',
        edgeId: 'e-vercel-data',
        title: '4. Redis BullMQ & Neon Loglandı',
        narration: 'Gönderim görevi Redis Cloud kuyruğuna eklendi; şifreli token ve kampanya detayı Neon’dan okundu.',
        payloadPreview: 'queue: dm-jobs · rate: 14/90 hr · db: neon_eu_central ✓',
        statusTag: '~25 ms',
        durationMs: 1800,
      },
      {
        nodeId: 'worker',
        edgeId: 'e-data-worker',
        title: '5. Oracle 7/24 Worker İşi Çekti',
        narration: 'Always Free Ubuntu VM üzerindeki pm2 işçisi saatlik hız sınırını (14/90) onayladı.',
        payloadPreview: 'pm2: openreply-worker · rateLimit: OK · checking follow...',
        statusTag: '~180 ms',
        durationMs: 1900,
      },
      {
        nodeId: 'gate',
        edgeId: 'e-worker-gate',
        title: '6. Follow Gate: Takip Ediyor ✓',
        narration: 'Meta API sorgusu is_user_follow_business: true döndü. Kullanıcı doğrudan link aşamasına geçti.',
        payloadPreview: 'is_user_follow_business: true → branch: LINK_DM',
        statusTag: 'Onaylandı',
        durationMs: 1900,
      },
      {
        nodeId: 'link-dm',
        edgeId: 'e-gate-link',
        title: '7. Link DM + Yorum Yanıtı Gönderildi!',
        narration: 'Tıklanabilir link kartı DM kutusuna düştü, yorumun altına “DM kutuna bıraktım!” yazıldı ve CTR sayacı başladı.',
        payloadPreview: 'DM sent (200) · publicReply: "DM kutuna bıraktım!" · CTR: active',
        statusTag: 'Tamamlandı',
        durationMs: 2600,
      },
    ],
  },
  'non-follower': {
    label: 'Takip Etmeyen (Follow Gate)',
    badge: 'Döngülü Akış',
    desc: 'Kullanıcı henüz takip etmiyor: önce takip daveti gider, “Takip Ettim” butonuna basınca messaging_postbacks ile link açılır.',
    steps: [
      {
        nodeId: 'instagram',
        title: '1. Yorum Geldi: “REHBER”',
        narration: 'Hesabını henüz takip etmeyen bir ziyaretçi Reels altına “REHBER” yazdı.',
        payloadPreview: 'event: comment · user: @zeynep.ai · text: "REHBER"',
        statusTag: 'Tetiklendi',
        durationMs: 1600,
      },
      {
        nodeId: 'meta',
        edgeId: 'e-ig-meta',
        title: '2. Meta Webhook Yorumu İletti',
        narration: 'Resmi Graph API yorumu comments alanı üzerinden Vercel’e gönderdi.',
        payloadPreview: 'POST /api/webhook · field: "comments"',
        statusTag: '~120 ms',
        durationMs: 1500,
      },
      {
        nodeId: 'vercel',
        edgeId: 'e-meta-vercel',
        title: '3. Vercel Kuyruğa Ekledi',
        narration: 'Kampanya eşleşti, iş BullMQ kuyruğuna bırakıldı.',
        payloadPreview: 'campaign: "openreply-rehber" · followGate: enabled',
        statusTag: '~45 ms',
        durationMs: 1500,
      },
      {
        nodeId: 'data',
        edgeId: 'e-vercel-data',
        title: '4. Redis & Neon Hazır',
        narration: 'Kuyruk işi ve şifreli erişim anahtarı hazırlandı.',
        payloadPreview: 'queue: dm-jobs · rate: 15/90 hr',
        statusTag: '~25 ms',
        durationMs: 1400,
      },
      {
        nodeId: 'worker',
        edgeId: 'e-data-worker',
        title: '5. Oracle Worker Takip Kontrolüne Geçti',
        narration: 'pm2 işçisi hız limitini onaylayıp Follow Gate kontrolünü başlattı.',
        payloadPreview: 'pm2: openreply-worker · verifying follow status...',
        statusTag: '~180 ms',
        durationMs: 1600,
      },
      {
        nodeId: 'gate',
        edgeId: 'e-worker-gate',
        title: '6. Follow Gate: Henüz Takip Etmiyor!',
        narration: 'Meta API is_user_follow_business: false döndü. Link gizlenip takip daveti koluna yönlendirildi.',
        payloadPreview: 'is_user_follow_business: false → branch: FOLLOW_PROMPT',
        statusTag: 'Takip Gerekli',
        durationMs: 1900,
      },
      {
        nodeId: 'follow-dm',
        edgeId: 'e-gate-follow',
        title: '7. Takip Daveti + “Takip Ettim” Butonu',
        narration: 'Kullanıcıya “Önce takip et, sonra butona bas” DM’i gitti. Kullanıcı takip edip butona tıkladı!',
        payloadPreview: 'button_click: "TAKIP_ETTIM" → triggers messaging_postbacks',
        statusTag: 'Buton Tıklandı',
        durationMs: 2200,
      },
      {
        nodeId: 'meta',
        edgeId: 'e-follow-loop',
        title: '8. Postback Döngüsü (messaging_postbacks)',
        narration: 'Buton tıklaması messaging_postbacks webhook’uyla tekrar sisteme döndü — bu abonelik şart!',
        payloadPreview: 'POST /api/webhook · field: "messaging_postbacks" ✓',
        statusTag: 'Postback',
        durationMs: 1900,
      },
      {
        nodeId: 'gate',
        edgeId: 'e-worker-gate',
        title: '9. İkinci Kontrol: Artık Takip Ediyor ✓',
        narration: 'Worker yeniden sorguladı: is_user_follow_business: true! Kilit açıldı.',
        payloadPreview: 'is_user_follow_business: true → unlock LINK_DM',
        statusTag: 'Kilit Açıldı',
        durationMs: 1800,
      },
      {
        nodeId: 'link-dm',
        edgeId: 'e-gate-link',
        title: '10. Link DM Gönderildi + Yeni Takipçi!',
        narration: 'Hem yeni takipçi kazandın hem de kullanıcı tıklanabilir rehber linkine saniyeler içinde ulaştı.',
        payloadPreview: 'DM sent (200) · newFollower: +1 · CTR: active',
        statusTag: 'Başarılı',
        durationMs: 2600,
      },
    ],
  },
};
