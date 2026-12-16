# Kodla Sinematik Video Üretme — Evrensel AI Kurulum, 3 Katmanlı Çalışma Protokolü ve Yönetmen Prompt'ları (v2)

Bu doküman, video üretim kredisi (Runway, Kling, Veo vb.) harcamadan yalnızca kodla ürün reklamı, 3D animasyon, motion grafik ve **ESCAPEMENT tarzı 20-25 saniyelik 3D kısa filmler** üretmek için hazırlanmıştır.

Bu `.md` dosyasını doğrudan **Claude Code, OpenAI Codex CLI, Google Antigravity veya Cursor** sohbetine atıp *"Bu rehbere göre kurulumu yap ve istediğim videoyu üret"* diyebilirsin.

*Güncelleme: 16 Aralık 2026 · Tüm repo linkleri, yıldız sayıları ve yerel Windows test sonuçları doğrulanmıştır.*

---

## BÖLÜM 1: AI Ajanı İçin Kurulum ve Ön Ortam Protokolü

> **Kullanıcı bu dosyayı sana verip kurulum istediğinde aşağıdaki sırayı eksiksiz izle:**

### 1.1. Ön Ortam Kontrolü ve Eksikse Otomatik Kurulum
Önce sistemde nelerin kurulu olduğunu salt-okunur kontrol et:
```bash
node -v            # 22+ önerilir
python --version   # 3.9+
ffmpeg -version    # 6.1+ önerilir
blender --version  # Katman 3 için 4.x veya 5.2+
```
Eksik araç varsa kullanıcının işletim sistemine göre kurulum öner / onay alıp kur:
- **Windows (`winget`):**
  ```powershell
  winget install OpenJS.NodeJS.LTS
  winget install Python.Python.3.12
  winget install Gyan.FFmpeg
  winget install BlenderFoundation.Blender
  ```
  *(Blender kurulduktan sonra PATH'te değilse `BLENDER` ortam değişkenini `C:\Program Files\Blender Foundation\Blender <sürüm>\blender.exe` olarak ayarla.)*
- **macOS (`brew`):**
  ```bash
  brew install node python ffmpeg
  brew install --cask blender
  ```

### 1.2. 3 Katmanı AI Aracına Göre Kur
Kullandığın AI aracına göre skill dizinini seç:
- **Claude Code:** `~/.claude/skills/<skill-adi>` (veya proje içi `.claude/skills/<skill-adi>`)
- **Codex CLI / Antigravity:** `~/.agents/skills/<skill-adi>` (veya proje içi `.agents/skills/<skill-adi>`)
- **Cursor:** `.cursor/rules/` veya proje içi `skills/<skill-adi>`

```bash
# Katman 1 — CineCode (Sıfır npm/pip paketi, anında hazır)
git clone https://github.com/sarpstar/cinecode.git ~/.agents/skills/cinecode

# Katman 2 — Video-Shotcraft (124 hazır çekim reçetesi, 39 SFX, 5 BGM)
git clone https://github.com/Vincentwei1021/video-shotcraft.git ~/.agents/skills/video-shotcraft

# Katman 3 — Escapement (Headless Blender + Python 3D kısa film mimari referansı)
git clone https://github.com/Leonxlnx/escapement.git ./referans-escapement
```
*(Claude Code kullanıyorsan `~/.agents/skills/` yerine `~/.claude/skills/` yaz. Katman 2 ilk kullanımda proje klasöründe `npm install` ister. Katman 3 bir skill değil, referans alınacak tam bir 3D film mimarisidir.)*

---

## BÖLÜM 2: 3 Katmanı Kurduktan Sonra Temiz Video Üretme Anayasası (AI Çalışma Kuralı)

> **3 katman kurulduktan sonra, kullanıcı senden bir video istediğinde ASLA doğrudan rastgele kod yazıp render'a dalma. Temiz, hatasız ve sinematik çıktı için aşağıdaki 6 adımlı mühendislik protokolünü zorunlu uygula:**

### Adım 1 — İşe Göre Doğru Katmanı (veya Hibrit Hattı) Seç
- **Hızlı 3D ürün reklamı / 10-15 sn sesli motion grafik** → **Katman 1 (`cinecode`)**
- **SaaS / uygulama tanıtımı / 9:16 Reels / hazır çekim reçeteleri** → **Katman 2 (`video-shotcraft`)**
- **20-25 sn `ESCAPEMENT` tarzı gerçek 3D ışık/fizik sinema filmi** → **Katman 3 (Headless Blender + Python)**
- **Hibrit (En Temiz Profesyonel Akış):** 3D ana sahneleri **Katman 3 (Blender)** ile üret, başlık/tipografi ve dinamik geçişleri **Katman 1/2** ile hazırla, sesleri (Katman 2'deki 39 SFX + 5 BGM veya Katman 1 Web Audio / Python sentez) **FFmpeg** ile tek final MP4'te birleştir.

### Adım 2 — Önce Yönetmen Planı (`BRIEF.md` + `shotlist.json`)
Kod yazmadan önce proje klasöründe şu iki dosyayı oluştur:
1. **`BRIEF.md`**: Filmin tek cümlelik hikâyesi, renk paleti, ışık tarzı (ör. koyu stüdyo + sıcak rim light), kamera dili ve ses ritmi (`120 BPM` = saniyede 2 vuruş, kesmeler vuruşa oturur).
2. **`shotlist.json`**: 20-25 saniyelik filmi **4 ila 6 sahneye** böl (her sahne 3-5 sn). Her sahne için: `id`, `sure_sn`, `kamera_hareketi`, `gecis_tipi` (sert kesme, match-cut, luma dissolve) ve `ses_ipucu` (sub-bass darbe, riser, metalik tık) yaz.

### Adım 3 — Donanım Algılama ve Çökme Koruması (Kritik!)
Render almadan önce kullanıcının GPU'sunu kontrol et ve profil seç:
- **Harici GPU varsa (NVIDIA RTX CUDA/OPTIX veya Apple Silicon Metal):**
  - Çözünürlük: `1920x810` (sinemaskop 2.37:1) veya `1080x1920` (9:16 Reels), `24 fps`, `32-64 sample`, `OpenImageDenoise` açık.
- **Harici GPU yoksa (Intel UHD / AMD dahili GPU):**
  - **ASLA** doğrudan `1080p` yüksek sample Cycles başlatma (6-9 saat kilitlenir).
  - Çözünürlük: `1280x540` sinemaskop (veya `960x540`), `24 fps`, `16-24 sample` + `Cycles CPU` + `OpenImageDenoise` (veya sistemde kararlı çalışıyorsa `EEVEE Next`).
- **Tek-Render Kilidi:** Aynı anda **ASLA** 2 Blender süreci başlatma (entegre GPU'da sürücü çökmesi / mavi ekran riski vardır). Tüm sahneleri sırayla tek bir render kuyruğunda (`render_queue.py`) çalıştır.

### Adım 4 — Önce Tek Kare (`--stills`) ve Görsel Kalite Denetimi (Sıfır Çöp Kuralı)
`ESCAPEMENT` kalitesinin sırrı burada yatar:
1. Tüm objeleri, malzemeleri, ışığı ve kamerayı modüler Python dosyalarına böl: `lib/common.py` (ortak AgX/ACES renk yönetimi, highlight rolloff compositor, ışık yardımcıları) + `shots/s01.py` .. `shots/s05.py`.
2. **Hareketli render'a geçmeden önce her sahneden yalnızca 1 test karesi (`%50` çözünürlük) render al.**
3. Her test karesini görsel olarak incele (ve mümkünse parlaklık/pozlama ölçümü yap):
   - Siyah ekran, boş sahne veya kayıp obje var mı?
   - Patlak beyaz (clipped highlight) veya tamamen karanlık (crushed black) alan var mı?
   - Kadraj kesik mi, yazı taşıyor mu, objeler birbirinin içine geçmiş mi?
4. **Hatalı kareyi düzeltmeden hareketli render'a GEÇME.** Gerekirse sahne başına 1-2 tur iyileştirme yap, temiz kareleri aldıktan sonra tam animasyonu render et.

### Adım 5 — Kurgu, Renk, Ses Tasarımı ve Mastering (FFmpeg)
1. Tüm sahne kliplerini `shotlist.json` sürelerine ve `120 BPM` ritme göre FFmpeg ile birleştir.
2. Sinematik dokunuş ekle: sinemaskop oran (`2.37:1` veya temiz `9:16`), hafif film grain, dengeli kontrast.
3. **Ses asla sessiz kalmaz:** Katman 2'deki hazır SFX/BGM havuzunu (`video-shotcraft` içindeki 39 SFX + 5 BGM) veya Web Audio / Python `numpy` ile sentezlenmiş sub-bass darbe + atmosfer + riser seslerini kesme noktalarına oturt ve `-14 LUFS` seviyesinde normalize et.

### Adım 6 — Final Doğrulama ve Dürüst Rapor
- Final MP4'ten en az **3-5 kare** (baş, geçişler, orta, son) çıkarıp son görsel kontrolü yap.
- **Dürüstlük kuralı:** Video API kredisi sıfırdır ama 20-35 saniyelik 3D bir film 100-250 ajan adımı kadar LLM token'ı tüketebilir; bunu kullanıcıya en başta şeffaf söyle. Fotorealistik gerçek insan yüzü / canlı kamera çekimi için uygun değildir.

---

## BÖLÜM 3: Videoda Anlattığımız 3 Katmanlı Sistem (8 Açık Kaynak Repo)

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

*(Bonus stil arşivi: [Vincentwei1021/mg-styles-15](https://github.com/Vincentwei1021/mg-styles-15) — 4.904 yıldız, 15 farklı motion stilinin kaynak kodu ve prompt'ları.)*

### Katman 3: Gerçek 3D Sinema Kalitesi (Headless Blender)
| Repo | Yıldız | Ne İşe Yarar? |
|---|---|---|
| **[Leonxlnx/escapement](https://github.com/Leonxlnx/escapement)** | 271 | Kodlama ajanının Python yazarak Blender'ı arka planda (headless) yönetip çıkardığı 36 saniyelik 3D kısa film mimarisi ([v1.0 video örneği](https://github.com/Leonxlnx/escapement/releases/tag/v1.0)). |
| **[vibegameengine/web-starter-kit](https://github.com/vibegameengine/web-starter-kit)** & **[mesh-2-hair](https://github.com/vibegameengine/mesh-2-hair)** | 153 / 119 | 3D web sahneleri, karakter ve saç/mesh detayları için açık kaynak başlangıç kiti. |

---

## BÖLÜM 4: Kendi Bilgisayarımızdaki Gerçek Test Sonuçları (15 Aralık 2026)

*Test Ortamı: Windows 10 · Intel UHD Graphics 620 (harici NVIDIA GPU yok) · Node v26 · Python 3.15 · Blender 5.3.0 · FFmpeg 9.0*

| Katman | Test Edilen Repo | Kurulum | Gerçek Ölçüm & Çıktı | Kritik Çıkarım |
|---|---|---|---|---|
| **Katman 1** | `sarpstar/cinecode` | **0 paket** (anında) | 1080x1920 24 kare + 8 sn Web Audio WAV: **6,38 sn medyan** (3 turda bayt bayt aynı) · 10 sn 3D ürün reklamı (`1280x540`, sesli): **26,99 sn** | Harici GPU olmadan bile Intel UHD 620 üzerinde WebGL/Three.js sorunsuz çalıştı. Three.js ilk renderda CDN'den yüklenir (çevrimdışı için yerel kopya gerekir). |
| **Katman 2** | `Vincentwei1021/video-shotcraft` | `npm install` **32,35 sn** (185 paket) | 5 sn `1920x1080 @ 30fps` sesli SaaS reklamı: **26,67 sn** | 124 çekim reçetesi, 39 SFX ve 5 BGM birebir doğrulandı. |
| **Katman 3** | `Leonxlnx/escapement` + Blender 5.3 | **2,60 sn** sahne kurulumu (230 obje / 868K vertex) | `960x540` Cycles CPU sinema karesi: **~56-60 sn/kare** | Harici GPU olmayan Intel laptopta EEVEE yerine `Cycles CPU + OpenImageDenoise` ile temiz sonuç alındı. |

---

## BÖLÜM 5: Hemen Denemek İçin Hazır Yönetmen Prompt'ları

### Prompt A — Katman 1 (CineCode ile 10 Saniyelik Lüks Ürün Reklamı)
```text
CineCode skill'ini kullan. 10 saniyelik, 24 fps, sinemaskop (1280x540 veya 1920x810) bir lüks teknoloji ürün reklamı üret. Karanlık stüdyoda fırçalanmış titanyum ve safir cam yüzeyli bir AI donanım cihazı olsun; üstünden 3 stüdyo softbox ışığı aksın. 3 keskin kamera açısı kullan: (1) makro kenar geçişi, (2) alçak açı orbit, (3) simetrik hero kapanış. Her kesmeye tok bir sub-bass darbe ve metalik geçiş sesi ekle. Finali MP4 olarak render al ve 3 sahneden (baş, orta, son) kare kontrolü yap.
```

### Prompt B — Katman 2 (Video-Shotcraft ile 15 Saniyelik SaaS Lansmanı)
```text
video-shotcraft skill'indeki hazır çekim reçetelerini kullanarak 15 saniyelik, 1080x1920 (9:16 Reels) bir SaaS uygulama tanıtım videosu kurgula. İlk 2 saniyede hızlı kinetik başlık, 2-10 sn arasında 3 özellik kartı ve akıcı kamera geçişi, 10-15 sn arasında net kapanış ekranı olsun. Ritim senkronlu (beat-sync) geçiş sesleri ekle, MP4 render al ve 3 kareyi kontrol et.
```

### Prompt C — Katman 3 (ESCAPEMENT Mimarisiyle 20-25 Saniyelik 3D Sinematik Kısa Film)
```text
Bu rehberdeki Katman 3 (ESCAPEMENT mimarisi — Headless Blender + Python) protokolünü birebir uygula.
KONU: [BURAYA KONUNU YAZ — ör. "Karanlık bir atölyede pirinç saat mekanizmasından çıkıp yağmurlu gece şehrinde ışıkları yanan fütüristik bir spor arabaya dönüşen 24 saniyelik kısa film"]

KURALLAR:
1. Önce donanımımı (GPU/CPU) ve Blender sürümünü kontrol et. Harici NVIDIA/Apple GPU yoksa 1280x540 sinemaskop + 24 fps + 16-24 sample + OpenImageDenoise profilini seç; harici GPU varsa 1920x810 sinemaskop kullan.
2. Önce `BRIEF.md` ve `shotlist.json` yaz: 24 saniyeyi 5 sahneye böl (her sahne 4-5 sn, 120 BPM ritme göre kesme ve match-cut geçişleri planla).
3. Tüm 3D objeleri, malzemeleri (PBR metal/cam/pürüzlülük), ışıkları (AgX renk yönetimi + rim light) ve kamera hareketlerini `lib/common.py` ve `shots/s01.py`..`shots/s05.py` içine temiz Python koduyla yaz. Harici 3D model indirme.
4. HAREKETLİ RENDER'A GEÇMEDEN ÖNCE her sahneden 1 adet %50 test karesi (`--stills`) çıkar ve hepsini gözle kontrol et (siyah ekran, patlak beyaz, kötü kadraj varsa düzelt). Test karelerini bana göster ve onayımı al.
5. Onayımdan sonra aynı anda yalnızca TEK Blender işlemi çalıştırarak (GPU kilidiyle) tüm sahneleri sırayla render al.
6. FFmpeg ile sahneleri 120 BPM kesmelerle birleştir, hafif film grain ekle, kesme noktalarına sub-bass darbe + atmosfer + riser sesleri (video-shotcraft SFX havuzu veya Python/FFmpeg sentez) miksle (-14 LUFS) ve final MP4'ü teslim et.
```

### Prompt D — 3 Katman Kurulduktan Sonra Çalıştırılacak Master Prompt (Hepsi Bir Arada)
*(3 katmanı kurduktan sonra sıfırdan en temiz sonucu almak için doğrudan bunu yapıştır)*
```text
Kurulu 3 katmanlı sinematik video sistemini (Katman 1: cinecode, Katman 2: video-shotcraft, Katman 3: Headless Blender / ESCAPEMENT mimarisi) ve bu rehberdeki "6 Adımlı Temiz Video Üretme Anayasası"nı kullanarak bana uçtan uca bir video üret:

- KONU: [BURAYA KONUNU YAZ]
- SÜRE VE FORMAT: [20-25 saniye · 16:9 Sinemaskop veya 9:16 Reels]
- STİL: [Koyu lüks stüdyo / Sıcak sinematik 3D / Temiz SaaS reklamı]

ÇALIŞMA ŞEKLİN:
1. Bu konu için hangi katmanın (veya hibrit kombinasyonun) en temiz sonucu vereceğini 3 satırda seç ve nedenini söyle.
2. Önce `BRIEF.md` + `shotlist.json` planını oluştur (sahne süreleri, kamera hareketleri, ses ipuçları).
3. Donanımıma uygun güvenli render profilini seç (asla paralel Blender çalıştırma).
4. Önce her sahneden 1'er test karesi çıkarıp kendin görsel denetim yap (siyah ekran, taşma, pozlama hatası kalmasın), sonra bana önizleme özetini göster.
5. Onayımla tam render'ı al, ritme uygun SFX + müzik miksajı (-14 LUFS) ekle, final MP4'ten 3 kare kontrolü yapıp sonucu teslim et.
```

---

## BÖLÜM 6: Temiz Kaldırma (Rollback)
Klonladığın `cinecode`, `video-shotcraft` ve `referans-escapement` klasörlerini silmen yeterlidir. Sistem ayarı veya kayıt defteri girdisi bırakmaz.

*Hazırlayan: Burak Öksüz (`@burakoksuz.tech` / `@burakoksuz.ai`)*
