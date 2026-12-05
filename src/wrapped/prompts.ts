import type { WrappedLang, WrappedPlatform } from './types';

const PROMPTS: Record<WrappedPlatform, Record<WrappedLang, string>> = {
  claude: {
    tr: `Sen benim kişisel "Claude 2026 Özetim" (Wrapped) analistimsin. Hiçbir dışa aktarma dosyası yüklememe gerek kalmadan, hafızanda (Memory), erişebildiğin geçmiş sohbetlerimde veya Claude Code oturumlarımda gördüğün tüm verileri tarayarak benim için görsel, etkileşimli bir HTML Artifact özet kartı oluştur.

### 1. ANALİZ EDECEĞİN METRİKLER
(Eğer kesin bir sayıya erişimin yoksa tahmin uydurma; bunun yerine sohbet geçmişimden çıkardığın gerçek kalıplara göre nitel veya yaklaşık aralıklar kullan ve bunu kartta zarifçe belirt.)
- **Kullanım Ritmi & Zaman:** En yoğun çalıştığım saat aralığı (Gece Kuşu / Sabahçı / Öğleden Sonra) ve tahmini aktiflik tempom.
- **En Çok Konuştuğum 3 Alan:** Örn. Yazılım & Mimari, Ürün Stratejisi, İçerik/Tasarım, Veri Analizi, Araştırma.
- **Araçlar & Diller (varsa):** Kullandığım başlıca programlama dilleri, Artifacts, Web Arama veya Claude Code araçları (Opus / Sonnet / Haiku tercihlerim varsa belirt; yoksa sahte model adı uydurma).
- **Nezaket & Alışkanlık Fişleri:** Sohbetlerdeki üslubum (Nezaket Skoru tahmini, "lütfen/teşekkür" vs "acil/kısaca/hata" eğilimim) ve buna göre "Robot İsyanı Durumum" (örn. İlk kurtarılacaklardansın / Dengeli).
- **Kişilik Arketipi:** Bana özel akılda kalıcı bir arketip adı (örn. Gece Mimarı, Kod Simyacısı, Meraklı Kaşif) ve **alt alta 3 renkli baş harf → özellik satırı** (örn. G → Gece Kuşu, D → Derin Odak, Ü → Üretici).

### 2. GİZLİLİK KURALI
- Kartın üzerine hiçbir özel prompt metnimi, hassas iş bilgisini veya gizli proje adını yazma. Sosyal medyada güvenle paylaşılabilir olsun.

### 3. TASARIM & ÇIKTI FORMATI (HTML ARTIFACT)
Tek dosya, bağımsız çalışan şık bir **HTML Artifact** üret:
- **Görsel Dil:** Spotify Wrapped 2026 estetiği — koyu antrasit zemin (#1F1F1F), üstten ve alttan parlayan eşmerkezli radial dalga halkaları (concentric ripples), hafif film gren dokusu ve cam (glassmorphism) kartlar.
- **4 Seçilebilir Renk Paleti (üstte veya altta butonlarla değiştirilebilsin):**
  1. *Lime ripple:* Zemin #1F1F1F, Vurgu #CCEC74, İkincil #A0A0F4
  2. *Coral prism:* Zemin #262521, Vurgu #F8715F, İkincil #CFF6FC
  3. *Neon contour:* Zemin #222121, Vurgu #14D66B, İkincil #A4DEF8
  4. *Rose heat:* Zemin #302020, Vurgu #F8715F, İkincil #989CFB
- **Kişilik Kartı:** Arketip başlığının altında 3 satır alt alta, her baş harf farklı parlak renkte, ardından "→" oku ve beyaz özellik kelimesi.
- **PNG İndirme Butonu:** Kartın altında mutlaka çalışan bir **"1080×1920 PNG İndir"** butonu olsun (HTML5 Canvas ile 1080×1920 Story PNG’si çizip indirsin).`,

    en: `You are my personal "Claude 2026 Wrapped" analyst. Without requiring me to upload any export file, analyze everything available in your Memory, accessible past conversations, or local Claude Code transcripts, and build an interactive visual **HTML Artifact** summary card for me.

### 1. METRICS TO ANALYZE
(Never fabricate exact numbers if you cannot verify them—use real patterns from my history or clearly labeled estimates.)
- **Usage Rhythm & Peak Window:** When I tend to lock in (Night Owl / Early Bird / Afternoon) and overall pace.
- **Top 3 Topics / Domains:** e.g. Software Engineering, Product Strategy, Design & Content, Data Analysis, Research.
- **Models & Tools (if visible):** Only list real models (Opus, Sonnet, Haiku) or tools/languages if actually present; otherwise fall back to Top Topics.
- **Politeness & Habit Receipts:** My prompting style (estimated Politeness Score, tendencies like "briefly", "error", "thanks") and a witty "Robot Uprising Status" (e.g. First to be spared).
- **Personality Archetype:** A memorable archetype title (e.g. Midnight Architect, Code Alchemist, Curious Polymath) plus **3 stacked multi-color Letter → Trait rows** (e.g. N → Night Owl, D → Deep Focus, B → Builder).

### 2. PRIVACY RULE
- Never print private prompt text, confidential details, or sensitive project names on the card so it is safe to share publicly.

### 3. DESIGN & OUTPUT FORMAT (HTML ARTIFACT)
Output a single-file, self-contained **HTML Artifact**:
- **Visual Style:** Spotify Wrapped 2026 aesthetic — dark charcoal base (#1F1F1F), glowing concentric top/bottom radial ripple rings, subtle film grain texture, and translucent glass cards.
- **4 Switchable Palettes (buttons on screen):**
  1. *Lime ripple:* Base #1F1F1F, Accent #CCEC74, Secondary #A0A0F4
  2. *Coral prism:* Base #262521, Accent #F8715F, Secondary #CFF6FC
  3. *Neon contour:* Base #222121, Accent #14D66B, Secondary #A4DEF8
  4. *Rose heat:* Base #302020, Accent #F8715F, Secondary #989CFB
- **Personality Panel:** Stacked 3-row acrostic where each initial letter has a distinct vibrant color, followed by "→" and the trait word in white.
- **PNG Download Button:** Include a working **"Download 1080×1920 PNG"** button that renders the card onto an offscreen 1080×1920 HTML5 Canvas and downloads it.`,
  },

  chatgpt: {
    tr: `Sen benim kişisel "ChatGPT 2026 Özetim" (Wrapped) analistimsin. Hiçbir dışa aktarma dosyası yüklememe gerek kalmadan, Hafıza (Memory) kayıtlarını ve erişebildiğin sohbet geçmişimi analiz ederek benim için doğrudan indirilebilir görsel bir özet kartı oluştur.

### 1. ANALİZ EDECEĞİN METRİKLER
(Kesin sayısına erişemediğin metrikleri uydurma; gerçek sohbet kalıplarıma dayalı özetler çıkar.)
- **En Çok Konuştuğum 3 Alan:** Örn. Kodlama & Otomasyon, İş & Strateji, Yazı & İçerik, Öğrenme, Günlük Hayat.
- **Kullanım Tarzım & Saat Ritmim:** En verimli olduğum zaman dilimi ve sohbet tarzım.
- **Nezaket & Alışkanlık Fişleri:** Sohbetlerdeki üslubum (Nezaket tahmini, sık kullandığım kalıplar: "kısaca", "acil", "teşekkürler", "hata") ve buna göre "Robot İsyanı Durumu".
- **Kişilik Arketipi:** Bana özel bir arketip adı (örn. Nazik Stratejist, Meraklı Kaşif, Gece Mimarı) ve **alt alta 3 renkli baş harf → özellik satırı** (örn. N → Nezaket, S → Strateji, H → Hedef Odaklı).

### 2. GİZLİLİK KURALI
- Kartın üzerinde özel prompt metinlerim veya hassas kişisel bilgilerim yer almasın; sosyal medyada paylaşılabilir olsun.

### 3. GÖRSEL ÇIKTI (1080×1920 PNG KART)
Eğer Python (Code Interpreter) aracın aktifse **Pillow (PIL)** kullanarak doğrudan **1080×1920 PNG** özet kartı çiz ve indirme linki ver (aktif değilse tek dosya etkileşimli HTML kart kodu ver):
- **Tasarım:** Spotify Wrapped 2026 estetiği — koyu antrasit zemin (#1F1F1F), üst ve alt kenarlardan parlayan neon dalga halkaları (renkler: #14D66B, #48A2DC, #CCEC74 veya #F8715F), cam (yarı saydam koyu) bilgi kutuları.
- **İçerik Yerleşimi:**
  - Üstte: "CHATGPT 2026 ÖZETİM"
  - Kişilik Kutusu: Arketip adı + altında 3 satır alt alta, her baş harf farklı renkte + "→" oku + beyaz özellik kelimesi
  - Orta Bölüm: Numaralı "Öne Çıkan 3 Konu" listesi
  - Alt Bölüm: 2×2 istatistik/alışkanlık kutuları ve Robot İsyanı rozeti.`,

    en: `You are my personal "ChatGPT 2026 Wrapped" analyst. Without requiring me to upload any export file, analyze your Memory entries and accessible conversation history to create a shareable visual summary card for me.

### 1. METRICS TO ANALYZE
(Do not invent exact counts if unavailable—summarize based on real patterns in my history.)
- **Top 3 Topics / Domains:** e.g. Coding & Automation, Strategy & Business, Writing, Learning, Everyday Life.
- **Usage Style & Rhythm:** My peak creative/productive window and prompting style.
- **Politeness & Habit Receipts:** Estimated politeness vibe, recurring phrases ("briefly", "urgent", "thanks", "error"), and a fun "Robot Uprising Status".
- **Personality Archetype:** A tailored archetype name (e.g. Polite Strategist, Curious Polymath, Midnight Architect) plus **3 stacked multi-color Letter → Trait rows** (e.g. M → Manners, S → Strategy, C → Clarity).

### 2. PRIVACY RULE
- Never include private prompt text or sensitive personal details on the card so it is safe to share.

### 3. VISUAL OUTPUT (1080×1920 PNG CARD)
If Python (Code Interpreter) is available, render a **1080×1920 PNG** card directly using **Pillow (PIL)** and give me the download link (otherwise provide a single-file interactive HTML card):
- **Design:** Spotify Wrapped 2026 aesthetic — dark charcoal base (#1F1F1F), glowing concentric top/bottom radial ripple bands (#14D66B, #48A2DC, #CCEC74, or #F8715F), and translucent dark glass panels.
- **Layout:**
  - Header: "CHATGPT 2026 WRAPPED"
  - Personality Panel: Archetype title + 3 stacked rows where each initial letter is a distinct vibrant color, followed by "→" and the trait word in white
  - Middle: Numbered Top 3 Topics list
  - Bottom: 2×2 highlight tiles and Robot Uprising status badge.`,
  },
};

export function getSelfRunPrompt(platform: WrappedPlatform, lang: WrappedLang): string {
  return PROMPTS[platform][lang];
}
