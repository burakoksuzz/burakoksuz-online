# Kodla Sinematik Video Üretme - Evrensel AI Kurulum ve 3 Katmanlı Rehber (8 Açık Kaynak Repo)

Bu doküman, video üretim kredisi (Runway, Kling, Veo vb.) harcamadan yalnızca kodla ürün reklamı, 3D animasyon ve motion grafik üretmek için hazırlanmıştır. Hem kendin adım adım kurabilir hem de bu `.md` dosyasını doğrudan **Claude Code, OpenAI Codex CLI, Google Antigravity veya Cursor** sohbetine atarak kurulumu ve ilk render'ı ajanına yaptırabilirsin.

*Güncelleme: 16 Aralık 2026 · Tüm repo linkleri, yıldız sayıları ve yerel Windows test sonuçları doğrulanmıştır.*

---

## AI Ajanları İçin Doğrudan Yürütme Protokolü (Claude Code / Codex / Antigravity / Cursor)

> **Kullanıcı bu dosyayı sana verip kurulum veya video üretimi istediğinde aşağıdaki sırayı izle:**
> 1. **Ön ortam kontrolü (salt-okunur):** `node -v` (22+ önerilir), `python --version` (3.9+), `ffmpeg -version`, kurulu Chrome/Chromium/Edge varlığı ve Katman 3 istendiyse `blender --version` kontrol et.
> 2. **Kullanıcıya katman seçtir:**
>    - **Katman 1 (`sarpstar/cinecode`):** Sıfır npm/pip paketi. Hızlı başlangıç, 3D ürün reklamı ve sesli motion için en temiz yol.
>    - **Katman 2 (`Vincentwei1021/video-shotcraft`):** 124 hazır çekim reçetesiyle Remotion tabanlı SaaS/ürün reklamı (`npm install` gerektirir).
>    - **Katman 3 (`Leonxlnx/escapement` + Blender):** Gerçek 3D ışık/fizik sinema kalitesi (Blender gerektirir).
> 3. **Kullandığın AI aracına göre skill kurulum dizinini seç:**
>    - **Claude Code:** `~/.claude/skills/<skill-adi>` (veya proje içi `.claude/skills/<skill-adi>`)
>    - **Codex CLI:** `~/.codex/skills/<skill-adi>` (veya proje içi `.agents/skills/<skill-adi>`)
>    - **Antigravity:** `~/.agents/skills/<skill-adi>` (veya proje içi `.agents/skills/<skill-adi>`)
>    - **Cursor:** `.cursor/rules/` veya proje içi `skills/<skill-adi>`
> 4. **Yerel test kuralı:** İlk render bittikten sonra videodan en az 3 kare (baş, orta, son) çıkarıp görsel kontrol yap (yazı taşması, siyah ekran, kesik kadraj var mı bak).
> 5. **Dürüstlük kuralı:** Video API kredisi sıfırdır ama 30-60 saniyelik bir film 100-250 ajan adımı kadar LLM token'ı tüketebilir; bunu kullanıcıya en başta şeffaf söyle. Gerçek insan yüzü / canlı kamera çekimi için uygun değildir.

---

## 1. Videoda Anlattığımız 3 Katmanlı Sistem (8 Açık Kaynak Repo)

### Katman 1: Temel Motor ve Yönetmen (Sıfır Paketle Hızlı Başlangıç)
| Repo | Yıldız | Ne İşe Yarar? |
|---|---|---|
| **[sarpstar/cinecode](https://github.com/sarpstar/cinecode)** | 3.489 | Türk geliştirici Sarp Yıldız'ın sıfır npm/pip paketli motoru. HTML5 Canvas + Three.js + WebGL2 + Web Audio + FFmpeg ile görüntü ve sesi tek seferde üretir. 58 hazır stil reçetesi, -14 LUFS ses mastering ve Türkçe desteği vardır. |
| **[kiselas/every-frame-is-code](https://github.com/kiselas/every-frame-is-code)** | 132 | Claude Code, Codex ve ChatGPT için kare-kare deterministik HTML/JS, GLSL shader ve Three.js sahne üretim skill'i. |

### Katman 2: Ürün Reklamı ve Hazır Çekim Kütüphaneleri
| Repo | Yıldız | Ne İşe Yarar? |
|---|---|---|
| **[Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft)** | 27.223 | Remotion tabanlı sinematik ürün reklamı skill'i: **124 hazır çekim reçetesi, 150 motion önizleme, 39 SFX, 5 BGM**, beat-sync ve CapCut/JianYing dışa aktarma. |
| **[sub-level/marketing-videos](https://github.com/sub-level/marketing-videos)** | 93 | Remotion + AI görsel/klip hattını birleştiren SaaS lansman filmi altyapısı. |
| **[mylxsw/cinematic-video-skill](https://github.com/mylxsw/cinematic-video-skill)** | 52 | Tek satırlık özetten doğrulamalı sinematik motion film, özgün müzik (`Remotion + numpy`) ve otomatik kare denetimi. |
| **[berlinify/motion-lab](https://github.com/berlinify/motion-lab)** | 42 | 3 kodla render hattını + gerçek kamera kaydı analizi ve kurgu skill'lerini tek pakette toplar. |

*(Bonus stil arşivi: [Vincentwei1021/mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) - 4.904 yıldız, 15 farklı motion stilinin kaynak kodu ve prompt'ları.)*

### Katman 3: Gerçek 3D Sinema Kalitesi (Headless Blender)
| Repo | Yıldız | Ne İşe Yarar? |
|---|---|---|
| **[Leonxlnx/escapement](https://github.com/Leonxlnx/escapement)** | 271 | Kodlama ajanının Python yazarak Blender'ı arka planda (headless) yönetip çıkardığı 36 saniyelik 3D kısa film mimarisi. |
| **[vibegameengine/web-starter-kit](https://github.com/vibegameengine/web-starter-kit)** & **[mesh-2-hair](https://github.com/vibegameengine/mesh-2-hair)** | 153 / 119 | 3D web sahneleri, karakter ve saç/mesh detayları için açık kaynak başlangıç kiti. |

---

## 2. Kendi Bilgisayarımızdaki Gerçek Test Sonuçları (15 Aralık 2026)

*Test Ortamı: Windows 10 · Intel UHD Graphics 620 (harici NVIDIA GPU yok) · Node v26 · Python 3.15 · Blender 5.3.0 · FFmpeg 9.0*

| Katman | Test Edilen Repo | Kurulum | Gerçek Ölçüm & Çıktı | Kritik Çıkarım |
|---|---|---|---|---|
| **Katman 1** | `sarpstar/cinecode` | **0 paket** (anında) | 1080x1920 24 kare + 8 sn Web Audio WAV: **6,38 sn medyan** (3 turda bayt bayt aynı) · 10 sn 3D ürün reklamı (`1280x540`, sesli): **26,99 sn** | Harici GPU olmadan bile Intel UHD 620 üzerinde WebGL/Three.js sorunsuz çalıştı. Three.js ilk renderda CDN'den yüklenir (çevrimdışı için yerel kopya gerekir). |
| **Katman 2** | `Vincentwei1021/video-shotcraft` | `npm install` **32,35 sn** (185 paket) | 5 sn `1920x1080 @ 30fps` sesli SaaS reklamı: **26,67 sn** | 124 çekim reçetesi, 39 SFX ve 5 BGM birebir doğrulandı. |
| **Katman 3** | `Leonxlnx/escapement` + Blender 5.3 | **2,60 sn** sahne kurulumu (230 obje / 868K vertex) | `960x540` Cycles CPU sinema karesi: **~56-60 sn/kare** | Harici GPU olmayan Intel laptopta EEVEE yerine `Cycles CPU + OpenImageDenoise` ile temiz sonuç alındı. |

---

## 3. Kurulum Komutları (Claude Code / Codex / Antigravity / Cursor)

### Katman 1: CineCode (Sıfır Paket)
Kullandığın AI aracına göre ilgili komutu çalıştır:

```bash
# Claude Code:
git clone https://github.com/sarpstar/cinecode.git ~/.claude/skills/cinecode

# Codex CLI / Antigravity (proje veya global .agents/skills):
git clone https://github.com/sarpstar/cinecode.git ~/.agents/skills/cinecode
```
*(Gereksinim: Sistemde kurulu Chrome/Chromium/Edge, Node 22+, Python 3.9+ ve FFmpeg.)*

### Katman 2: Video-Shotcraft (124 Hazır Reklam Reçetesi)
```bash
# Claude Code:
git clone https://github.com/Vincentwei1021/video-shotcraft.git ~/.claude/skills/video-shotcraft

# Codex CLI / Antigravity:
git clone https://github.com/Vincentwei1021/video-shotcraft.git ~/.agents/skills/video-shotcraft
```
*(İlk kullanımda proje klasöründe `npm install` çalıştırılır.)*

### Katman 3: Escapement (Headless Blender)
```bash
git clone https://github.com/Leonxlnx/escapement.git
```
*(Sistemde Blender 4.x/5.x ve FFmpeg kurulu olmalıdır. Harici NVIDIA GPU yoksa ajan Blender'ı `CYCLES` + CPU + `OpenImageDenoise` ile çalıştırmalıdır.)*

---

## 4. Hemen Denemek İçin Hazır Yönetmen Prompt'ları

### Prompt A - Katman 1 (CineCode ile 10 Saniyelik Lüks Ürün Reklamı)
```text
CineCode skill'ini kullan. 10 saniyelik, 24 fps, sinemaskop (1280x540 veya 1920x810) bir lüks teknoloji ürün reklamı üret. Karanlık stüdyoda fırçalanmış titanyum ve safir cam yüzeyli bir AI donanım cihazı olsun; üstünden 3 stüdyo softbox ışığı aksın. 3 keskin kamera açısı kullan: (1) makro kenar geçişi, (2) alçak açı orbit, (3) simetrik hero kapanış. Her kesmeye tok bir sub-bass darbe ve metalik geçiş sesi ekle. Finali MP4 olarak render al ve 3 sahneden (baş, orta, son) kare kontrolü yap.
```

### Prompt B - Katman 2 (Video-Shotcraft ile 15 Saniyelik SaaS Lansmanı)
```text
video-shotcraft skill'indeki hazır çekim reçetelerini kullanarak 15 saniyelik, 1080x1920 (9:16 Reels) bir SaaS uygulama tanıtım videosu kurgula. İlk 2 saniyede hızlı kinetik başlık, 2-10 sn arasında 3 özellik kartı ve akıcı kamera geçişi, 10-15 sn arasında net kapanış ekranı olsun. Ritim senkronlu (beat-sync) geçiş sesleri ekle, MP4 render al ve 3 kareyi kontrol et.
```

---

## 5. Temiz Kaldırma (Rollback)
Klonladığın `cinecode`, `video-shotcraft` veya `escapement` klasörlerini silmen yeterlidir. Sistem ayarı veya kayıt defteri girdisi bırakmaz.

*Hazırlayan: Burak Öksüz (`@burakoksuz.tech` / `@burakoksuz.ai`)*
