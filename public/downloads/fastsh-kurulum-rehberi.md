# Windows'ta AI Ajanlarını Hızlandırma Rehberi: fastsh (FAST)

Windows'ta Claude Code, Antigravity, Codex CLI veya Cursor kullanırken terminal komutlarının yavaş kalmasının sebebi çoğu zaman yapay zeka modeli değil, Windows'un her komut için arka planda sıfırdan yeni bir PowerShell veya Git Bash süreci başlatmasıdır.

Bu rehberde, bu sorunu tek bir `.exe` dosyasıyla çözen açık kaynaklı Rust aracı **fastsh**'i kendi Windows bilgisayarına nasıl güvenli şekilde kuracağını, bizim kendi makinemizde yaptığımız gerçek test sonuçlarını, karşılaştığımız pratik detayları ve dikkat etmen gereken güvenlik sınırlarını adım adım bulacaksın.

- **Resmi GitHub Deposu:** https://github.com/QwinkleTee/fastsh
- **Sürümler (Releases):** https://github.com/QwinkleTee/fastsh/releases
- **Lisans:** MIT (tamamen ücretsiz ve açık kaynak)
- **Test Edilen Sürüm:** `v1.4.3` (`fastsh-windows-x86_64.exe`)

---

## 1. Windows'ta Ajanlar Neden Yavaş Çalışıyor?

Ajanın her dosya aramasında, log okumasında veya komut çalıştırmasında iki temel darboğaz yaşanır:

1. **Sürekli yeni süreç açma yükü:** Her araç çağrısında yeni bir PowerShell veya Git Bash süreci başlar. İşletim sistemi süreç açılışı, Windows Defender taraması ve shell başlangıcı tek bir komuta 150 ile 200 ms arasında ek gecikme bindirir. Bir görevde 100 komut döndüğünde bu süre doğrudan dakikalara çıkar.
2. **Arka plan pipe kilitlenmesi (hang):** Bir komut milisaniyeler içinde bitse bile, arka planda açtığı bir çocuk süreç `stdout` veya `stderr` akışını açık bırakırsa ajan işlemin bittiğini anlayamaz. Shell zaman aşımına (25-60 saniye) düşene kadar boşuna bekler.

### fastsh Bunu Nasıl Çözüyor?

`fastsh`, her komutta yeni terminal açmak yerine arka planda tek bir kalıcı Rust MCP sunucusu olarak açık kalır:

- **59 yerleşik komut (zero-spawn):** `rg`, `fd`, `awk`, `jq`, `sed`, `diff`, `outline`, `slice`, `wc`, `head`, `cat`, `ls`, `fetch` gibi sık kullanılan geliştirici komutları harici süreç açmadan doğrudan `fastsh` içinde çalışır ve 64 MB'lık canlı RAM önbelleği kullanır.
- **150 ms dead-pipe kesimi:** Ana komut bittiğinde arka planda açık kalan çocuk süreç pipe'larını 25-60 saniye beklemek yerine 150 ms içinde kesip çıktıyı ajana hemen döner.
- **Paralel paket yürütme (`run_batch`):** Ajan birbirinden bağımsız 10-15 komutu tek bir çağrıda paralel çalıştırır. Hem bekleme süresi hem de gereksiz model turu (LLM round-trip) azalır.
- **Akıllı çıktı sıkıştırma (`smart_digest`):** Büyük web sayfalarını veya uzun logları bağlama ham olarak dökmek yerine satır numaralı kısa bir yapı haritasına (8,8 KB altına) indirir. Ajan sadece ihtiyacı olan satırı çeker, token tüketimi düşer.

---

## 2. Kendi Windows Makinemizdeki Gerçek Test Sonuçları

Videoda paylaştığımız rakamlar tahmini değil; `fastsh v1.4.3` sürümünü kendi Windows 10 (10.0.19045) bilgisayarımızda izole bir klasöre indirip `SHA256SUMS.txt` doğrulaması yaparak, arka plan uygulamaları kapalıyken 3 ayrı turda ölçüp medyanını aldığımız gerçek verilerdir.

### Kendi Bilgisayarımızdaki Ölçümler (3 Tur Medyan)

| Test Senaryosu | Standart PowerShell 5.1 | `fastsh` MCP (Sıralı) | `fastsh` MCP (`run_batch` Paralel) | Fark |
| --- | ---: | ---: | ---: | --- |
| **15 gerçek ajan komutu** (`ls`, `cat`, `head`, `wc`, `grep`, `find`, `pwd`, `echo`) | 2.966,44 ms (~3,0 sn) | 41,28 ms | 11,94 ms | Sıralıda **71,9x** (%98,6), paralelde **248,4x** (%99,6) |
| **10x basit `echo` komutu** | 2.035,82 ms (203,6 ms/komut) | 5,03 ms (0,50 ms/komut) | - | **404,7x** (%99,75) |
| **4 sn arka plan pipe kilidi** (stdout tutan Python çocuk süreci) | 4.229,82 ms (~4,23 sn kilit) | 100,32 ms (~0,10 sn kesim) | - | **%97,63** daha hızlı |

### Geliştiricinin Windows 11 Uçtan Uca Ajan Testi (22 Kontrol)

Aynı 22 adımlık görevde (7.134 dosyalı repo taraması, 60 bin satır log analizi, arka plan pipe testi ve 8 doküman çekimi) geliştiricinin paylaştığı uçtan uca sonuçlar:

| Ajan | Toplam Süre | Araç Çalışma Süresi | Tur / Çağrı Sayısı | Ek Kazanım |
| --- | --- | --- | --- | --- |
| **Antigravity IDE** | 61,5 sn -> **20,9 sn** (2,9x) | 38,0 sn -> **1,0 sn** (38x) | 12 çağrı -> **1 paket** | 4,1 KB satır içi çıktı |
| **Claude Code CLI** | 39,1 sn -> **21,3 sn** (1,8x) | 25,2 sn -> **0,75 sn** (34x) | 11 çağrı -> **2 çağrı** | API maliyeti $0,43 -> **$0,22** (-%48) |
| **Claude Desktop** | 31,6 sn -> **18,9 sn** (1,7x) | 12,6 sn -> **0,72 sn** (18x) | 5 tur -> **3 tur** | -%40 toplam süre |

---

## 3. Adım Adım Temiz Kurulum (Windows 10 / 11)

Kurulum tamamen geri alınabilir durumdadır. Mevcut MCP ayar dosyalarına dokunmadan önce `.fastsh.bak` yedeği alır ve mevcut sunucularını bozmaz.

### Adım 1: İndirme

[GitHub Releases](https://github.com/QwinkleTee/fastsh/releases) sayfasına gir ve işlemcine uygun dosyayı + doğrulama dosyasını indir:

- Intel veya AMD işlemci (çoğu PC): `fastsh-windows-x86_64.exe`
- Snapdragon / Windows on ARM: `fastsh-windows-arm64.exe`
- Doğrulama dosyası: `SHA256SUMS.txt`

### Adım 2: SHA-256 Güvenlik Doğrulaması (Atlama)

İndirdiğin klasörde PowerShell aç ve dosya özetini kontrol et:

```powershell
Get-FileHash .\fastsh-windows-x86_64.exe -Algorithm SHA256
Get-Content .\SHA256SUMS.txt
```

Çıkan 64 karakterlik hash değeri `SHA256SUMS.txt` içindeki değerle birebir aynı olmalıdır.

> **Deneyim notu (SmartScreen):** Hazır `.exe` dosyaları GitHub Actions üzerinde derleniyor ancak henüz Authenticode sertifikasıyla imzalı değil. İlk çalıştırmada Windows SmartScreen uyarı verirse bu normaldir; hash doğrulamasını yaptıysan devam edebilir veya Bölüm 7'deki gibi Rust ile 3 satırda kendin derleyebilirsin.

### Adım 3: Önizleme (Sisteme Yazmadan Kontrol)

Kurulumun hangi ajanları bulduğunu ve hangi dosyalara dokunacağını önceden gör:

```powershell
.\fastsh-windows-x86_64.exe install --dry-run
```

### Adım 4: Otomatik Kurulum (Önerilen)

Her şey doğru görünüyorsa kurulumu başlat:

```powershell
.\fastsh-windows-x86_64.exe install --with-rules
```

Bu tek komut şunları yapar:
- Dosyayı `%LOCALAPPDATA%\fastsh\fastsh.exe` konumuna kopyalar ve Başlat Menüsü kısayolu ekler.
- Bilgisayarında kurulu desteklenen istemcileri (Claude Code, Antigravity, Claude Desktop, Codex CLI, Cursor, Windsurf, Copilot CLI, OpenCode vb. toplam 22 istemci) tanır ve MCP kaydını ekler.
- `--with-rules` sayesinde ajanların `fastsh`'i gerçekten tercih etmesi için kullanım kurallarını ve hafif `PreToolUse` koruma kancalarını (hook) kurar.

**İsteğe bağlı kurulum seçenekleri:**

```powershell
# Sadece belirli ajanlara kurmak için:
.\fastsh-windows-x86_64.exe install --only claude-code,antigravity --with-rules

# PreToolUse hook'ları olmadan sadece kurallarla kurmak için:
.\fastsh-windows-x86_64.exe install --with-rules --no-hooks

# Yerleşik dosya komutlarını tek bir proje klasörüyle sınırlamak için:
.\fastsh-windows-x86_64.exe install --root C:\projelerim\uygulama --with-rules
```

### Adım 5: Yeniden Başlat ve Kendi PC'nde Doğrula

1. Kullandığın AI ajanını tamamen kapatıp yeniden aç (veya MCP sunucularını yenile).
2. Yeni bir PowerShell penceresinde şu komutu çalıştır:

```powershell
fastsh doctor
```

`fastsh doctor` 1 saniye içinde kendi bilgisayarında mini hız testi yapar ve MCP bağlantısının sağlıklı olduğunu doğrular.

---

## 4. Manuel Kurulum (Otomatik Kurulum İstemeyenler İçin)

Eğer `install` komutunu kullanmak istemiyor, sadece tek bir ajana elle eklemek istiyorsan önce `fastsh.exe`'yi sabit bir klasöre koy (örneğin `C:\Users\<KullaniciAdin>\AppData\Local\fastsh\fastsh.exe`).

**Önemli not:** JSON ve TOML dosyaları `%LOCALAPPDATA%` ortam değişkenini otomatik çözmez; tam dosya yolunu açıkça yazman gerekir.

### Claude Code CLI

Tek komutla ekleyebilirsin:

```powershell
claude mcp add fastsh -- "C:\Users\<KullaniciAdin>\AppData\Local\fastsh\fastsh.exe" mcp
```

### Antigravity / Cursor / Windsurf / Claude Desktop (Standart JSON)

İlgili yapılandırma dosyasına (`%USERPROFILE%\.gemini\config\mcp_config.json`, `%USERPROFILE%\.cursor\mcp.json` veya `%APPDATA%\Claude\claude_desktop_config.json`) şu bloğu ekle:

```json
{
  "mcpServers": {
    "fastsh": {
      "command": "C:\\Users\\<KullaniciAdin>\\AppData\\Local\\fastsh\\fastsh.exe",
      "args": ["mcp"]
    }
  }
}
```

### Codex CLI (`%USERPROFILE%\.codex\config.toml`)

```toml
[mcp_servers.fastsh]
command = 'C:\Users\<KullaniciAdin>\AppData\Local\fastsh\fastsh.exe'
args = ['mcp']
```

---

## 5. Kullanım Deneyimlerimiz ve En İyi Pratikler

Test ve günlük kullanımda en çok işimize yarayan özellikler ve dikkat edilmesi gereken noktalar şunlar:

### 1. Yerel Tasarruf Paneli (`fastsh ui`)

Ne kadar süre ve yaklaşık ne kadar token/maliyet tasarrufu yaptığını görmek için PowerShell'de şu komutu çalıştırabilir veya Başlat Menüsü'nden `fastsh` arayabilirsin:

```powershell
fastsh ui
```

Bu panel yalnızca `127.0.0.1` üzerinde yerel çalışır. Dışarıya hiçbir veri veya telemetri göndermez, ham komutlarını kaydetmez. Terminalde hızlı özet görmek istersen `fastsh stats` kullanabilirsin.

### 2. Ajanın Kullandığı 3 Temiz MCP Aracı

`fastsh`, modelin bağlamını şişirmemek için yalnızca 3 araç sunar:
- `run`: Tek komut veya kısa boru hattı çalıştırır.
- `run_batch`: Bağımsız komutları paralel paket halinde çalıştırır (en büyük hız ve token tasarrufu buradan gelir).
- `session`: Dev server veya watcher gibi uzun yaşayan süreçleri (`wait_for="port:3000"`) kontrol eder.

### 3. Hook'u Geçici Olarak Atlama

`--with-rules` ile kurulan `PreToolUse` kancası, ajanın yanlışlıkla normal PowerShell'e düşmesini engeller. Özellikle gerçek PowerShell çalıştırman gereken bir komut olursa komutun sonuna `# allow-shell` eklemen veya `FASTSH_DISABLE_HOOK=1` ayarlaman yeterlidir.

### 4. Belirli Bir Yerleşik Komutu Devre Dışı Bırakma

Sistemindeki harici bir aracın özel bir bayrağına ihtiyacın olursa o aracı `fastsh` yerleşiklerinden çıkarabilirsin:

```powershell
$env:FASTSH_NO_BUILTIN = "awk,jq"
```

### 5. Güncelleme (Otomatik Değil, Kontrollü)

`fastsh` arka planda asla kendi kendine güncelleme yapmaz. Yeni sürüm kontrolü ve SHA-256 doğrulamalı güncelleme için:

```powershell
fastsh update --check
fastsh update
```

---

## 6. Güvenlik Sınırları (Kurmadan Önce Oku)

Bu bölümü videoda da özellikle vurguladık:

1. **`--root` bir işletim sistemi sandbox'ı değildir:** `--root` veya `FASTSH_ROOT` yalnızca `fastsh`'in kendi yerleşik dosya okuma/yazma/silme komutlarını belirttiğin klasörle sınırlar. `python`, `node`, `git`, `cargo` veya `powershell` gibi dış programlar normal Windows kullanıcı yetkinle çalışır.
2. **Güvenmediğin projelerde kullanma:** Kaynağını bilmediğin veya güvenmediğin bir repoyu incelerken `fastsh` yerine Docker konteyneri, sanal makine (VM) veya Windows Sandbox kullan.
3. **Sıfır telemetri:** Dışa giden ağ istekleri sadece sen açıkça `fetch`, `websearch` veya `fastsh update` çağırdığında oluşur.
4. **Yerel önbellek temizliği:** `fastsh` web önbelleğini (1 saatlik) ve yerel metrikleri `%LOCALAPPDATA%\fastsh\` altında düz dosya olarak tutar. İstediğin zaman tek komutla silebilirsin:

```powershell
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue "$env:LOCALAPPDATA\fastsh\cache\web", "$env:LOCALAPPDATA\fastsh\ui-profile"
Remove-Item -Force -ErrorAction SilentlyContinue "$env:LOCALAPPDATA\fastsh\metrics.jsonl", "$env:TEMP\fastsh-out-*.txt"
```

---

## 7. Sorun Giderme ve Temiz Kaldırma

### Antivirüs Uyarı Verirse (Kaynaktan Derleme)

Bazı davranışsal antivirüs yazılımları imzasız `.exe` dosyalarının Win32 Job Object ve askıda süreç başlatma çağrılarına yanlış alarm verebiliyor. Bilgisayarında Rust (`cargo`) kuruluysa repoyu klonlayıp 3 satırda kendi binary'ni üretebilirsin:

```powershell
git clone https://github.com/QwinkleTee/fastsh.git
cd fastsh
cargo test --locked
cargo build --release --locked
.\target\release\fastsh.exe doctor
```

### `shell parse error` veya PowerShell Cmdlet Hatası

`fastsh` yerleşik olarak POSIX benzeri hızlı bir ayrıştırıcı kullanır; `for`/`if`/`while` döngüleri veya `Get-ChildItem` gibi PowerShell cmdlet'leri doğrudan desteklenmez. Döngü yerine `run_batch`, `Get-ChildItem` yerine `fd` veya `ls` kullanılır; gerçekten PowerShell gerekiyorsa yerel shell'e dönülür.

### Türkçe / UTF-8 Olmayan Konsol Çıktıları

`fastsh` geçerli UTF-8'i doğrudan okur, UTF-8 olmayan eski Windows konsol çıktılarında aktif sistem kod sayfasına otomatik geçer. Gerekirse `FASTSH_FALLBACK_ENCODING` ile kodlamayı sabitleyebilirsin.

### Tamamen Kaldırma (Rollback)

Kurulumu geri almak ve tüm izleri temizlemek için şu iki komut yeterlidir:

```powershell
fastsh uninstall
Remove-Item -Recurse -Force -ErrorAction SilentlyContinue "$env:LOCALAPPDATA\fastsh"
```

Bu işlem MCP kayıtlarını, eklenen kuralları, hook'ları ve Başlat Menüsü kısayolunu temizler.

---

*Hazırlayan: Burak Öksüz (`@burakoksuz.tech` / `@burakoksuz.ai`) · Kaynak repo: [QwinkleTee/fastsh](https://github.com/QwinkleTee/fastsh)*
