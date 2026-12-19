# Yapay Zeka Gibi Görünmeyen Web Siteleri (3 Katmanlı Kurulum) - Evrensel AI Rehberi

Bu doküman, yapay zekaya düz "bana site yap" deyip sıradan mor-mavi şablonlar almak yerine **tasarım referansı + boşluk/hareket kuralları + tarayıcıda otomatik görsel kontrol** olmak üzere 3 katmanı kurup yüksek kaliteli web siteleri üretmek için hazırlanmıştır.

Hem kendin adım adım kurabilir hem de bu `.md` dosyasını doğrudan **Claude Code, OpenAI Codex CLI, Google Antigravity veya Cursor** sohbetine atarak kurulumu ve site üretimini ajanına yaptırabilirsin.

*Güncelleme: 16 Aralık 2026 · Tüm GitHub depoları ve komutlar doğrulanmıştır.*

---

## AI Ajanları İçin Doğrudan Yürütme Protokolü (Claude Code / Codex / Antigravity / Cursor)

> **Kullanıcı bu dosyayı sana verip 3 katmanlı web kurulumunu veya bir web sitesi üretmeni istediğinde aşağıdaki sırayı izle:**
> 1. **Ortamı kontrol et (salt-okunur):** `node -v` (18+ gerekli), `npm -v`, `npx -v` kontrol et.
> 2. **Kullanıcıya onay sor:** Paket kurulumundan önce hangi aracı kullandığını (Claude Code / Codex / Antigravity / Cursor) ve 3 katmanı proje klasörüne kurmak için onayını al.
> 3. **3 Katmanı kur:**
>    - **Katman 1 (Tasarım Referansı):** `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`
>    - **Katman 2a (Hareket & Etkileşim):** `npx skills@latest add emilkowalski/skills`
>    - **Katman 2b (Eleştiri & Klişe Temizliği):** `npx impeccable install`
>    - **Katman 3 (Tarayıcı Kontrolü):** `npm install -g @playwright/cli@latest && playwright-cli install --skills` (Eğer Antigravity veya yerleşik tarayıcı/Playwright MCP zaten aktifse global kurulum yerine mevcut tarayıcı aracını kullanabileceğini kullanıcıya bildir.)
>    - **Not (Codex / Antigravity / Cursor uyumu):** `npx skills add` kurulum sırasında hedef ajan klasörünü sorabilir (`.claude/skills`, `.agents/skills`, `.cursor/rules`). Çalıştığın araca uygun dizini seç; eğer `npx skills` CLI desteklemiyorsa ilgili repoların `SKILL.md` dosyalarını doğrudan kendi skill klasörüne çekip oku.
> 4. **Üretim ve Doğrulama Döngüsü (Zorunlu):** Siteyi yazdıktan sonra mutlaka tarayıcıda **1440px, 1024px, 768px ve 390px** genişliklerde aç, ekran görüntüsü al, konsol hatasını `0`, yatay taşmayı `0` doğrula ve kesilen yazı/kırık görsel kalmayana kadar düzelt.

---

## 1. Videoda Anlattığımız 3 Katman (+ İsteğe Bağlı Figma)

| Katman | Araç / Repo | Yıldız (Aralık 2026) | Ne İşe Yarar? |
|---|---|---|---|
| **1. Tasarım Referansı** | **[Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)** | 126.876 ★ (MIT) | Ajanın kafasına göre mor-mavi AI şablonu atmasını engeller; gerçek tasarım referansı, renk paleti, tipografi ve kalite kapısı ekler. |
| **2a. Boşluk & Hareket** | **[emilkowalski/skills](https://github.com/emilkowalski/skills)** | 63.606 ★ | Doğal easing, animasyon süreleri, basma hissi (press state) ve `prefers-reduced-motion` kurallarını uygular. |
| **2b. Eleştiri & Klişe Temizliği** | **[pbakaus/impeccable](https://github.com/pbakaus/impeccable)** | 123.675 ★ | Üretilen tasarıma puanlı eleştiri çalıştırır, yapay zeka klişelerini yakalayıp temizler. |
| **3. Tarayıcı Kontrolü** | **[microsoft/playwright-cli](https://github.com/microsoft/playwright-cli)** | 15.706 ★ (Apache-2.0) | Ajan siteyi tarayıcıda kendisi açar, 4 farklı ekran boyutunda kontrol eder ve bozuk yeri sen söylemeden düzeltir. |
| **İsteğe Bağlı** | **[figma/mcp-server-guide](https://github.com/figma/mcp-server-guide)** | Resmi MCP | Hazır bir Figma çerçeven varsa ajan doğrudan o tasarımı baz alarak kodlar (ücretsiz Starter planda ayda 6 çağrı). |

---

## 2. Adım Adım Kurulum Komutları

Proje klasörünün içinde terminali aç ve sırayla çalıştır:

```bash
# 1. Katman: Tasarım referansı ve kalite kapısı
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"

# 2a. Katman: Doğal animasyon ve etkileşim kuralları
npx skills@latest add emilkowalski/skills

# 2b. Katman: Tasarım eleştirisi ve yapay zeka klişesi temizleyici
npx impeccable install

# 3. Katman: Tarayıcıda otomatik kontrol ve düzeltme
npm install -g @playwright/cli@latest
playwright-cli install --skills
```

### AI Aracına Göre İsteğe Bağlı Figma MCP Bağlantısı
- **Claude Code:**
  ```bash
  claude plugin install figma@claude-plugins-official
  ```
- **Codex CLI / Antigravity / Cursor:** Resmi `https://github.com/figma/mcp-server-guide` rehberindeki remote MCP sunucusunu veya Antigravity Plugins Manager üzerinden Figma eklentisini etkinleştir.

---

## 3. Hazır Üretim Prompt'u (Tüm AI Araçlarında Çalışır)

Kurulum bittikten sonra köşeli parantezleri kendi projenle değiştirip Claude Code, Codex veya Antigravity'ye yapıştır:

```text
[İşin / projen] için bir web sitesi kur. [Ne yaptığını ve kime hitap ettiğini tek cümleyle yaz.]

1. design-taste-frontend (taste skill) akışını baştan sona uygula: başlangıç şablonundan ilerle, düzeni, renk paletini ve tipografiyi bu kurallara göre kur, kalite kapısından 0 hata ile geçene kadar düzelt.
2. ./media klasöründeki kendi görsellerimi (fotoğraflar, ürün çekimleri, önceki işler) merkeze al. Stok dolgu görsel kullanma.
3. Tüm animasyon ve etkileşim durumlarında Emil Kowalski'nin emil-design-eng ve apple-design kurallarını uygula: easing, süreler, basma hissi (press state) ve reduced motion desteği.
4. Impeccable ile puanlı tasarım eleştirisi çalıştır, en önemli sorunları çöz, cilala ve son denetimi yap. Klişe dedektörü temiz çıkana kadar devam et.
5. Eğer sana bir Figma bağlantısı verirsem Figma MCP üzerinden o çerçeveyi baz al.
6. Sayfayı playwright-cli (veya yerleşik tarayıcı aracın) ile 1440, 1024, 768 ve 390 px genişliklerde kontrol et: yatay taşma olmasın, 0 konsol hatası, kesilen yazı kalmasın, tüm görseller yüklensin. Her genişlikte ekran görüntüsü al, görselleri incele, sorun varsa düzelt ve temiz olana kadar tekrarla.
```

---

## 4. Temiz Kaldırma (Rollback)
- Proje içi skill klasörlerini (`.claude/skills`, `.agents/skills` vb.) sil.
- Global Playwright CLI'ı kaldırmak istersen: `npm uninstall -g @playwright/cli`

*Hazırlayan: Burak Öksüz (`@burakoksuz.tech`)*
