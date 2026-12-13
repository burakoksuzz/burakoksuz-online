# Colibri Detaylı Kurulum ve Kullanım Rehberi (Windows, macOS, Linux)

Bu rehber, kendi bilgisayarında ücretsiz ve açık kaynaklı **Colibri (`JustVugg/colibri`)** motorunu sıfırdan kurup çalıştırmak isteyenler için hazırlanmıştır. C, derleyici veya yapay zeka kurulumu bilmen gerekmez; adımlar baştan sona takip edilebilir ve istenirse tek seferde geri alınabilir.

- **Resmi GitHub Deposu:** https://github.com/JustVugg/colibri
- **Hazır Sürümler (Releases):** https://github.com/JustVugg/colibri/releases
- **Resmi Web Sitesi:** https://justvugg.github.io/colibri
- **Lisans:** Apache-2.0

---

## 0. Başlamadan Önce 1 Dakikalık Kontrol

Kuruluma geçmeden şu 4 noktayı bilmen işini çok kolaylaştırır:

1. **RAM:** En az **8 GB RAM** gerekir (rahat kullanım ve büyük modeller için 16 GB ve üzeri önerilir).
2. **Boş Disk Alanı:** Başlangıç modelleri için en az **22 GB boş alan** bulundur (en hafif test modeli `bonsai-4b` 1,2 GB, kodlama modeli `qwen3-coder-q3` 13,8 GB, büyük SSD akışlı modeller 80 GB ile 1,56 TB arası yer ister).
3. **İşlemci:** Hazır sürümler 2013 sonrası (AVX2 destekli) işlemciler içindir. Daha eski işlemciler için Bölüm 5'teki çözümü uygula.
4. **Ekran Kartı (GPU):** Zorunlu değildir. Yalnızca işlemciyle (CPU) çalışır; harici NVIDIA/AMD/Intel kartın veya uyumlu entegre GPU'n varsa hızlandırma için otomatik devreye girer.

---

## 1. En Kolay Yol: Tek Adımlı Otomatik Kurulum (Önerilen)

Bu yöntem bilgisayarının RAM'ini, RAM bant genişliğini, disk türünü (NVMe / SATA SSD / HDD) ve ekran kartını kendi ölçer, hangi modelin ne hızda çalışacağını tahmini olarak listeler, motoru hazırlar, modeli indirir ve tarayıcıda sohbeti açar.

### Windows (10 / 11)

1. https://github.com/JustVugg/colibri sayfasına gir.
2. Yeşil **Code** butonuna tıkla, **Download ZIP** seç ve dosyayı bir klasöre çıkar (örneğin `C:\colibri`).
   - Git kullanıyorsan terminalden direkt çekebilirsin:
     ```powershell
     git clone https://github.com/JustVugg/colibri.git
     cd colibri
     ```
3. Klasörün içindeki **`START-HERE.bat`** dosyasına çift tıkla.
   - Bilgisayarında Python 3 kurulu değilse `START-HERE.bat` bunu fark eder ve `winget` üzerinden otomatik kurmayı teklif eder.
4. Açılan pencerede bilgisayarının donanım özeti ve sığan modellerin listesi çıkar. Önerilen 1 numaralı modeli seçmek için yalnızca **Enter** tuşuna basman yeterlidir.

**İpucu (İndirmeden Önce Test Et ve Disk Seç):**
Modeli indirmeye başlamadan önce hangi modellerin senin bilgisayarına uyduğunu görmek için klasörde PowerShell açıp şunu yaz:

```powershell
.\START-HERE.bat --list
```

Model dosyalarını `C:` diski yerine boş alanı geniş olan `D:` NVMe diskine indirmek istersen:

```powershell
.\START-HERE.bat --dir D:\colibri-models
```

Doğrudan belirli bir modeli (örneğin 8-16 GB RAM için kodlama modeli `qwen3-coder-q3`) kurmak için:

```powershell
.\START-HERE.bat --model qwen3-coder-q3 --dir D:\colibri-models
```

### macOS (Apple Silicon ve Intel)

Önce derleme ve OpenMP araçlarını kur ([Homebrew](https://brew.sh) kurulu olmalıdır):

```bash
xcode-select --install
brew install libomp git python
git clone https://github.com/JustVugg/colibri.git
cd colibri
./start-here.sh
```

*(Not: Apple Silicon M1/M2/M3/M4/M5 Mac'lerde Metal hızlandırmasını kullanmak için Bölüm 2'deki hazır macOS sürümünü indirip `COLI_METAL=1` ile çalıştırabilir veya kaynak koddan `METAL=1` ile derleyebilirsin.)*

### Linux (Ubuntu / Debian)

```bash
sudo apt update
sudo apt install -y git python3 build-essential
git clone https://github.com/JustVugg/colibri.git
cd colibri
./start-here.sh
```

Diğer Linux dağıtımlarında aynı 3 paketin (`git`, `python3`, C derleyici + `make` + OpenMP) karşılığını kurman yeterlidir.

### Kurulum Bittikten Sonra Ne Olur?

Model indirme işlemi bittiğinde (indirme durursa korkma, aynı komutu tekrar çalıştırınca kaldığı bayttan devam eder) Colibri otomatik başlar ve şu adresleri gösterir:

```text
Starting colibri
  Browser:             http://127.0.0.1:8000/
  OpenAI base URL:     http://127.0.0.1:8000/v1
  Anthropic base URL:  http://127.0.0.1:8000
  stop: press Ctrl+C here (or close this window)
```

Tarayıcın otomatik olarak `http://127.0.0.1:8000/` adresini açar ve sohbete başlayabilirsin.

**Sonraki günlerde tekrar açmak için:**
Yeniden `START-HERE.bat` (veya `./start-here.sh`) çalıştırman yeterlidir. Tekrar indirme veya derleme yapmadan doğrudan açılır.

### Faydalı Kurulum Parametreleri

| Parametre | Ne İşe Yarar? |
| --- | --- |
| `--list` | Tüm modelleri senin bilgisayarına göre inceler; hangisinin neden sığmadığını açıkça yazar. |
| `--model ID` | Listeden belirli bir modeli seçer (ör. `--model qwen3-coder-q3`, `--model bonsai-9b`). |
| `--dir KLASOR` | Model dosyalarının indirileceği diski/klasörü değiştirir (varsayılan `~/colibri-models`). |
| `--yes` | Hiç soru sormadan önerilen en uygun modeli otomatik kurar. |
| `--backend vulkan` / `cuda` / `cpu` | Çalışma motorunu elle seçer (`--no-gpu` yalnızca CPU'da çalıştırır). |
| `--model-dir KLASOR` | Daha önce indirdiğin bir model klasörünü yeniden indirmeden bağlar. |
| `--reconfigure` | Farklı bir modele geçmek için seçim ekranını tekrar açar. |

---

## 2. Alternatif Yol: Derleyici Olmadan Hazır Sürüm (Releases) ve Windows CUDA

Kaynak kod indirmek veya derleyici kurmak istemiyorsan hazır paketleri kullanabilirsin.

### Windows Hazır Paket + NVIDIA RTX 30 / 40 / 50 CUDA Hızlandırması

1. https://github.com/JustVugg/colibri/releases sayfasına gir.
2. İşletim sistemine uygun ana arşivi indir (Windows için `colibri-<surum>-windows-x86_64.zip`) ve bir klasöre aç.
   - Bu paket hem CPU hem de Vulkan (AMD / Intel / NVIDIA) hızlandırmasını hazır içerir.
3. **Eğer NVIDIA RTX 30, 40 veya 50 serisi ekran kartın varsa** (Compute Capability 8.0+):
   - Aynı Releases sayfasından **`colibri-<surum>-windows-x86_64-cuda.zip`** dosyasını da indirip **aynı klasörün üzerine aç**.
   - Bu ek paket `coli_cuda.dll` ve `cudart64_12.dll` dosyalarını getirir; **ayrıca dev NVIDIA CUDA Toolkit kurmana gerek kalmaz**, güncel NVIDIA sürücüsü yeterlidir.
4. Bilgisayarında [Python 3](https://www.python.org/downloads/) kurulu olduğundan emin ol (kurarken **"Add python.exe to PATH"** kutusunu işaretle).
5. **Önemli Windows Notu:** Klasördeki `colibri.exe` dosyasına çift tıklama! `.exe` dosyaları model yolu bekleyen saf C motorlarıdır; doğrudan tıklarsan pencere anlık açılıp kapanır. Başlatıcı olarak her zaman **`coli.cmd`** kullan:
   ```powershell
   .\coli.cmd setup
   ```
   veya mevcut bir modelle başlatmak için:
   ```powershell
   .\coli.cmd web --model D:\colibri-models\qwen3-coder
   ```

---

## 3. Alternatif Yol: Yapay Zeka Kodlama Asistanına Kurdurma

Bilgisayarında Claude Code, Antigravity, Cursor veya Codex gibi bir ajan kullanıyorsan kurulumu doğrudan ona yaptırabilirsin. Ajana şu komutu vermen yeterlidir:

```text
https://github.com/JustVugg/colibri reposundaki docs/AI_SETUP.md adımlarını izleyerek bu bilgisayara colibri kur. Model indirmeden veya sistem paketi kurmadan önce bana sor.
```

Colibri'nin ayrıca dahili MCP sunucusu da vardır (`coli mcp`).

---

## 4. Kurulum Sonrası Günlük Kullanım ve İleri İpuçları

### Temel Komutlar
Windows'ta `c\coli.cmd`, macOS/Linux'ta `./c/coli` (hazır pakette direkt `coli.cmd` veya `python3 coli`) kullanılır:

```bash
coli web    --model /yol/model      # Sunucu + tarayıcı sohbet arayüzünü açar
coli tui    --model /yol/model      # Terminal içinde tam ekran sohbet + canlı monitör + uzman haritası
coli chat   --model /yol/model      # Klasik satır satır terminal sohbeti
coli serve  --model /yol/model      # Sadece yerel API sunucusunu başlatır
coli status                         # Kurulu modeli, çalışma durumunu ve son hız ölçümünü gösterir
coli stop                           # Arka planda çalışan Colibri sunucusunu durdurur
coli doctor --model /yol/model      # Eksik dosya/kütüphane var mı salt-okunur kontrol eder
coli plan   --model /yol/model      # Modelin ne kadarının VRAM, RAM ve SSD'de duracağını gösterir
coli tune   --model /yol/model      # Kendi makinen için en hızlı güvenli ayarları ölçüp kaydeder
```

### Başka Uygulamalara Bağlama (Claude Code, Cursor, Open WebUI vb.)

Colibri çalışırken aynı anda hem **OpenAI** hem **Anthropic** uyumlu yerel API sunar:

- **OpenAI uyumlu araçlar (Cursor, Continue, Open WebUI vb.):**
  - Base URL: `http://127.0.0.1:8000/v1`
  - Model adı: `coli status` çıktısında görünen model ID
  - API Key: Boş olmayan herhangi bir metin (ör. `local`)
- **Anthropic uyumlu araçlar (Claude Code vb.):**
  - Base URL: `http://127.0.0.1:8000` (uç nokta `/v1/messages`)

### Elindeki `.gguf` Dosyasını Dönüştürmeden Kullanma

Daha önce Ollama / LM Studio / Hugging Face üzerinden indirdiğin uyumlu bir `.gguf` dosyan varsa tekrar indirmene gerek yok:

```bash
coli import D:\modeller\Qwen3-Coder-30B-A3B-Instruct-UD-Q4_K_XL.gguf
```

Colibri dosyayı yeniden sıkıştırmadan hemen yanına `.colibri` dizini oluşturur ve oradan doğrudan okur.

### Büyük Modellerde Hızı Artıran 2 Gerçek Ayar

1. **Top-P ayarı (`--topp 0.85`):** Diskten akan büyük modellerde (`GLM-5.2` gibi) `--topp 0.85` parametresi her tokenda diskten daha az uzman baytı okunmasını sağlar; resmi rehbere göre kaliteyi düşürmeden hızı artırır.
2. **İki NVMe diskin varsa (`COLI_MODEL_MIRROR`):** Modelin kopyasını ikinci bir bağımsız NVMe diske koyup `COLI_MODEL_MIRROR` ortam değişkenini verdiğinde Colibri okumayı iki diske böler (resmi testte +%37,5 hız artışı ölçülmüştür):
   ```powershell
   $env:COLI_MODEL_MIRROR = 'E:\colibri-models\glm52_i4'
   .\coli.cmd chat --model 'D:\colibri-models\glm52_i4'
   ```

---

## 5. Sık Karşılaşılan Sorunlar ve Çözümleri

| Sorun | Nedeni ve Net Çözümü |
| --- | --- |
| **İndirme internet kopunca yarım kaldı** | Endişelenme, aynı `START-HERE.bat` veya `./start-here.sh` komutunu tekrar çalıştır. Kaldığı bayttan otomatik devam eder. |
| **WSL kullanıyorum ama aşırı yavaş** | Modeli sakın `/mnt/c/...` (Windows diski) altına koyma; WSL üzerinden `/mnt/c` kat kat yavaştır. Linux dosya sistemindeki varsayılan `~/colibri-models` klasörünü kullan. |
| **`needs N GB free for the download` hatası** | Varsayılan diskte yer kalmamıştır. `--dir D:\colibri-models` ile boş alanı geniş başka bir NVMe/SSD göster. |
| **`no avx2 fma bmi2` işlemci hatası** | 2013 öncesi (Haswell öncesi Intel / 2015 öncesi AMD) bir işlemcin var. Hazır paket çalışmaz; repoyu klonlayıp `cd colibri/c` içinde `make qwen36 ARCH=x86-64-v2` (Windows MSYS2 UCRT64'te `make qwen36.exe ARCH=x86-64-v2`) ile derle. |
| **GPU derlemesi veya CUDA hatası verdi** | `START-HERE.bat --backend vulkan` ile Vulkan'a geç veya `--no-gpu` ile tamamen CPU'da çalıştır. Logları görmek için `coli logs --install` yaz. |
| **Windows'ta `colibri.exe` çift tıklayınca kapanıyor** | Normaldir; `colibri.exe` motorun kendisidir. Her zaman `START-HERE.bat` veya `coli.cmd` üzerinden çalıştır. |

---

## 6. Temiz Kaldırma (Rollback)

Colibri sistem kayıt defterine (registry) veya sistem klasörlerine dağınık servis kurmaz. Kaldırmak için 3 adım yeterlidir:

1. Çalışan sunucuyu durdur:
   - Windows: `c\coli.cmd stop` (veya açık terminalde `Ctrl+C`)
   - macOS / Linux: `./c/coli stop`
2. Model klasörünü sil (en çok yer kaplayan kısım burasıdır):
   - Varsayılan konum: `C:\Users\<KullaniciAdin>\colibri-models` (macOS/Linux: `~/colibri-models`) veya `--dir` ile seçtiğin klasör.
3. İndirdiğin `colibri` klasörünü sil.

---

*Kaynaklar: `JustVugg/colibri` (`README.md`, `docs/quickstart.md`, `docs/windows.md`, `docs/multidisk.md`) · Hazırlayan: Burak Öksüz (`@burakoksuz.tech`)*
