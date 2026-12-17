# Sculta Kurulum Rehberi

Bu dosyayı doğrudan **Claude Code, OpenAI Codex CLI, Google Antigravity, Cursor veya Gemini CLI** sohbetine verip "Bunu bilgisayarıma kur" dediğinde, araç Sculta'yı (eski adıyla Forma) kendi kurar ve ilk 3D model testini yapar. İstersen adımları kendin de terminalden uygulayabilirsin.

- **Proje:** Sculta (eski adı: Forma)
- **Resmi GitHub:** https://github.com/wrong-nebula/sculta
- **Resmi Web:** https://sculta.org
- **Lisans:** GPL-3.0 (Tamamen açık kaynak ve ücretsiz)
- **İstatistik (15 Aralık 2026):** 27.874 yıldız, 2.158 fork, Saf Rust

---

## Yapay Zeka Aracı İçin Kurulum Adımları (Claude Code / Codex / Antigravity / Cursor)

> **Kullanıcı bu dosyayı sana verip Sculta'yı kurmanı istediğinde şu sırayı izle:**
> 1. **Ortamı kontrol et (salt-okunur):** İşletim sistemini (`Windows` / `macOS` / `Linux`), `node -v` (18+ gerekli) ve `npx --version` komutlarını kontrol et. Rust (`cargo`) zorunlu değildir; `npx` üzerinden sıfır derlemeyle WASM/MCP çalışır.
> 2. **Kullanıcıya onay sor:** Paket indirmeden veya MCP yapılandırma dosyasını değiştirmeden önce hangi aracı kullandığını (Claude Code / Codex / Antigravity / Cursor) ve kurulum yolunu (`npx` sıfır kurulum vs `cargo` yerel derleme) onayla.
> 3. **Kullandığın araca göre Bölüm 2'deki ilgili MCP yapılandırmasını uygula.**
> 4. **Doğrulama testi çalıştır:** `npx -y sculta-3d --version` çıktısını doğrula ve MCP bağlandıktan sonra Bölüm 3'teki 4 açılı önizleme testini (flanş/braket örneği) çalıştırıp `.png` önizleme + `.stl` / `.step` çıktısının oluştuğunu kanıtla.
> 5. **Kural:** Blender veya `bpy` Python betiği kurmaya çalışma. Sculta-Pipe tek satır komutlarını (`box`, `cyl`, `bevel`, `cut`) ve anlamsal seçicileri (`top_rim`, `vertical`, `sides`) kullan.

---

## 1. Videoda Anlattığımız Temel Fark (Neden Blender Yerine Sculta?)

Normalde bir yapay zeka ajanına 3 boyutlu parça çizdirmek istediğinde bilgisayara yaklaşık 1 GB'lık Blender kurup yüzlerce satır kırılgan Python (`bpy`) kodu yazdırman gerekir. Ajan tek bir köşe (vertex) numarasını şaşırdığında tüm model bozulur.

Sculta, insanlar tıklayarak çizsin diye değil, **yapay zeka ajanları MCP üzerinden doğrudan 3D model üretsin diye** saf Rust ile yazılmıştır:

| Özellik | Headless Blender | Sculta (Rust) | Fark |
|---|---|---|---|
| **Kurulum Boyutu** | ~953 MB | ~1,7 MB (native) / ~0,8 MB (WASM) | ~560x daha küçük |
| **Açılış Süresi** | ~1.306 ms | ~15 ms | ~77-80x daha hızlı |
| **RAM Tüketimi** | ~223 MB | 6-14 MB | ~16-35x daha az |
| **Ekran Kartı (GPU)** | Gerekli veya ağır CPU render | **Sıfır GPU** (yerleşik 4 açılı önizleme ~2,8 ms) | Her laptopta çalışır |
| **Çıktı Formatları** | Karmaşık export betiği | Su geçirmez (3D yazıcıya hazır) `.stl`, `.step`, `.glb`, `.3mf`, `.obj` | Tek komut |

---

## 2. Kurulum ve MCP Bağlantısı (Tüm AI Araçları İçin)

### Ön Kontrol (Windows / macOS / Linux)
Node.js 18 veya üzeri kuruluysa derleyici (Rust/Cargo) kurmadan hemen çalışır:

```bash
node -v
npx -y sculta-3d --version
```

### A) Claude Code
Terminalde (proje bazlı istersen `--scope project` ekleyerek) tek komut çalıştır:

```bash
claude mcp add sculta -- npx -y -p sculta-3d sculta-mcp
```

Bağlantıyı kontrol et:
```bash
claude mcp list
```

### B) OpenAI Codex CLI
`~/.codex/config.toml` dosyasına ekle:

```toml
[mcp_servers.sculta]
command = "npx"
args = ["-y", "-p", "sculta-3d", "sculta-mcp"]
```

*(Windows'ta `npx` bulunamazsa `command = "cmd"` ve `args = ["/c", "npx", "-y", "-p", "sculta-3d", "sculta-mcp"]` kullan.)*

### C) Google Antigravity / Cursor / Windsurf (Standart `mcpServers` JSON)
Antigravity (`~/.gemini/antigravity/mcp_config.json`) veya Cursor (`.cursor/mcp.json`) yapılandırma dosyasına ekle:

```json
{
  "mcpServers": {
    "sculta": {
      "command": "npx",
      "args": ["-y", "-p", "sculta-3d", "sculta-mcp"]
    }
  }
}
```

### D) İsteğe Bağlı: Saf Rust Native Kurulum (Çevrimdışı / Maksimum Hız)
Bilgisayarında Rust (`cargo`) varsa ~1,7 MB yerel ikili dosyayı doğrudan derleyebilirsin:

```bash
git clone https://github.com/wrong-nebula/sculta.git
cd sculta
cargo build --release
```
Derlenen `target/release/sculta-mcp` (Windows'ta `sculta-mcp.exe`) dosyasının tam yolunu yukarıdaki MCP yapılandırmasında `command` alanına verebilirsin.

---

## 3. Videoda Anlattığımız Şeyi Hemen Test Et (Hazır İlk Prompt)

MCP bağlantısını yaptıktan sonra kullandığın AI aracına (Claude Code, Codex veya Antigravity) aşağıdaki promptu birebir yapıştır:

```text
Bağlı olan Sculta MCP sunucusunu kullan.
1. Sculta-Pipe diliyle 40x20x4 mm ölçülerinde, kenarları 1 mm pahlı (bevel), ortasında 5 mm delik bulunan bir montaj flanşı oluştur.
   (Örnek mantık: flange = box(4, 2, 0.4) | bevel(0.1) | cut(cyl(0.5, 1)))
2. Ekran kartı kullanmadan 4 açılı (orthographic) önizleme görüntüsünü al ve parçanın geometrisini kendin incele; delik veya pah hizasında sorun varsa düzelt.
3. Parçayı 3D yazıcıya uygun su geçirmez (watertight) .stl ve CAD uyumlu .step formatında proje klasöründeki ./cikti/ dizinine kaydet.
```

### Sculta MCP'nin Sağladığı Çekirdek Araçlar
- `eval`: Tek satır Sculta-Pipe geometrisini değerlendirir.
- `inspect`: Modeli 4 açıdan PNG önizleme ve teknik SVG olarak görselleştirir (ajan ne çizdiğini görerek ilerler).
- `tx`: Sayısal köşe indeksi yerine `top_rim`, `vertical`, `sides` gibi anlamsal seçicilerle güvenli düzenleme yapar.
- `export`: `.stl`, `.step`, `.glb`, `.3mf`, `.obj` çıktısı alır.

---

## 4. Temiz Kaldırma (Rollback)
- **Claude Code:** `claude mcp remove sculta`
- **Codex / Antigravity / Cursor:** İlgili yapılandırma dosyasından `sculta` bloğunu sil.
- Yerel kaynak kodu klonladıysan `sculta` klasörünü silmen yeterlidir; sisteme gizli servis bırakmaz.

*Hazırlayan: Burak Öksüz (`@burakoksuz.tech`) · Kaynak: `wrong-nebula/sculta` (GPL-3.0)*
