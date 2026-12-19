# Shannon AI Güvenlik Testi (Güvenli Yerel Kurulum) - Evrensel AI Rehberi

Bu doküman, siteni veya web uygulamanı yayına almadan önce açık kaynak otonom güvenlik testi ajanı **Shannon (`KeygraphHQ/shannon`)** ile kendi yerel test ortamında nasıl denetleyeceğini adım adım anlatır.

Hem kendin terminalden çalıştırabilir hem de bu `.md` dosyasını doğrudan **Claude Code, OpenAI Codex CLI, Google Antigravity veya Cursor** sohbetine atarak kurulum kontrolünü ajanına yaptırabilirsin.

*Güncelleme: 19 Aralık 2026 · Tüm GitHub bağlantıları ve CLI komutları doğrulanmıştır.*

> **KRİTİK GÜVENLİK UYARISI:** Shannon gerçek saldırı denemeleri çalıştırır. **Canlı (production) sitende veya iznin olmayan herhangi bir hedef adreste ASLA çalıştırma.** Yalnızca kendi yerel makinen (`http://localhost:...`) veya tamamen izole test ortamın için kullan.

---

## AI Ajanları İçin Doğrudan Yürütme Protokolü (Claude Code / Codex / Antigravity / Cursor)

> **Kullanıcı bu dosyayı sana verip Shannon kurulumunu istediğinde aşağıdaki sırayı izle:**
> 1. **Ortamı kontrol et (salt-okunur):** `node -v` (v22+ gerekli), `docker --version` ve `docker info` (Docker servisinin çalıştığını doğrula).
> 2. **Hedef güvenlik onayı al:** Kullanıcıdan test edilecek yerel URL'in (`http://localhost:...` veya izole staging) ve kaynak kod klasörünün kesinlikle canlı sistem olmadığını onaylat. Canlı domain/IP verilirse işlemi durdur.
> 3. **Etkileşimli kurulum sihirbazını çalıştır:** `npx @keygraph/shannon@latest setup` (Claude Pro/Max, ChatGPT Plus/Pro üyeliği veya API anahtarı yapılandırması).
> 4. **İzole test taramasını başlat:** `npx @keygraph/shannon@latest start -u http://localhost:3000 -r /yol/proje-klasoru` (URL ve klasör yolunu kullanıcının yerel projesiyle değiştir).
> 5. **Raporu incele ve düzelt:** Shannon yalnızca gerçekten sızabildiği açıkları ("no exploit, no report") kanıtıyla raporlar. Bulunan açıkları kapatıp aynı taramayı tekrar doğrula.

---

## 1. Shannon Nedir ve Nasıl Çalışır?

| Özellik | Bilgi |
|---|---|
| **GitHub Deposu** | **[KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon)** |
| **Yıldız & Lisans** | 50.000+ ★ · AGPL-3.0 (Açık Kaynak) |
| **Gereksinimler** | Node.js v22+ ve çalışan Docker (worker container otomatik yönetilir) |
| **Çalışma Prensibi** | Önce kaynak kodunu okur, ardından test ortamına gerçek saldırılar dener. Sadece gerçekten sızabildiği açıkları kanıtıyla raporlar (sahte alarm yok). |

### Test Ettiği 5 Büyük Saldırı Türü
1. **Veritabanı Sızması (Injection / SQLi):** Girdi alanlarından veritabanına yetkisiz sorgu sızdırma.
2. **Zararlı Kod Yerleştirme (XSS):** Sayfaya kötü amaçlı script enjekte etme.
3. **Sunucu İç Ağına Erişim (SSRF):** Sunucuyu iç ağdaki veya buluttaki kapalı adreslere istek atmaya zorlama.
4. **Giriş Atlatma (Broken Auth):** Kimlik doğrulama akışını atlayıp oturum açma.
5. **Yönetici Yetkisi Ele Geçirme (IDOR / Yetki Yükseltme):** Normal kullanıcı hesabıyla başka kullanıcıların verisine veya yönetici yetkisine erişme.

---

## 2. Maliyet: İki Çalıştırma Seçeneği

- **Seçenek 1: Mevcut Üyelikle ($0 Ek API Faturası)**
  Zaten kullandığın bir **Claude Pro/Max** veya **ChatGPT Plus/Pro** üyeliğin varsa `setup` sihirbazında bunu seçip ekstra API faturası ödemeden çalıştırabilirsin.
- **Seçenek 2: Kendi API Anahtarınla**
  Keygraph'ın açık kaynak Photoview test kıyaslamasında **DeepSeek V4 Flash** modeliyle tam tarama maliyeti **$6,10** çıkmıştır (ticari güvenlik testi araçları ~\$4.000 bandında).

---

## 3. Adım Adım Kurulum ve Çalıştırma Komutları

Önce bilgisayarında **Node.js v22+** ve **Docker Desktop**'ın açık olduğundan emin ol, ardından terminali açıp sırayla çalıştır:

```bash
# 1. Önkoşulları kontrol et
node -v
docker info

# 2. Etkileşimli kurulum sihirbazı (Claude Pro / ChatGPT Plus veya API seçimi)
npx @keygraph/shannon@latest setup

# 3. Kendi YEREL test ortamında taramayı başlat (canlı site URL'i YAZMA)
npx @keygraph/shannon@latest start -u http://localhost:3000 -r /yol/proje-klasoru
```

### Alternatif: Kaynak Koddan Yerel Geliştirme Kurulumu
```bash
git clone https://github.com/KeygraphHQ/shannon.git
cd shannon
cp .env.example .env
docker pull keygraph/shannon:latest
```

---

## 4. Çalıştırmadan Önce 3 Maddelik Güvenlik Kontrol Listesi

1. Hedef adres kesinlikle `localhost` veya yalnızca senin eriştiğin izole bir test ortamı olmalı.
2. Test veritabanında gerçek kullanıcı verisi bulunmamalı (örnek/sahte veri kullan).
3. Taramadan sonra oluşan Docker container ve geçici test verilerini temizle.

---

## 5. Temiz Kaldırma (Rollback)

```bash
# Shannon worker imajını yerel Docker'dan kaldırmak istersen:
docker rmi keygraph/shannon:latest
```

*Hazırlayan: Burak Öksüz (`@burakoksuz.tech`)*
