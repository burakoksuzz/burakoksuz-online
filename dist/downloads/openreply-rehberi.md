# OpenReply ile Sıfır Maliyetli Instagram DM Otomasyonu: Gerçekten İşe Yarıyor mu?

Instagram'da bir Reels veya gönderinin altına *"REHBER yaz, DM'den atayım"* kurgusunu kurmak için genellikle ManyChat gibi aylık dolar bazlı abonelik isteyen araçlara yöneliyoruz. Takipçi ve kişi sayısı arttıkça bu abonelikler ciddi bir maliyete dönüşüyor.

Peki bunu **açık kaynaklı**, tamamen **kendi kontrolümüzde** ve **sıfır aylık maliyetle ($0/ay)** kurmak mümkün mü? GitHub'da öne çıkan **OpenReply (`diwenne/openreply`)** projesini sıfırdan kurup canlıya alarak test ettik. Bu rehberde aracın gerçekte ne yaptığını, nerelerde zorladığını, 7/24 çalışan ücretsiz bulut mimarisini, Ekim 2026 sonrası değişen Meta Unified Login adımlarını ve gerçek kurulumda karşılaşılan 12 kritik takılma noktasını eksiksiz özetliyorum.

---

## 1. OpenReply Nedir, Güvenli midir?

OpenReply; Next.js, PostgreSQL (Prisma) ve Redis (BullMQ) üzerine kurulu, MIT lisanslı açık kaynak bir Instagram yorum-DM otomasyonudur.

En kritik soruyla başlayalım: **Hesap kapatma (ban) riski var mı?**
Hayır. OpenReply sizden Instagram şifrenizi istemez, arka planda tarayıcı açıp bot gibi tıklama yapmaz veya veri kazımaz. Tamamen **Meta'nın resmi Instagram Graph API'sini** ve webhook sistemini kullanır. Yani ticari araçların kullandığı resmi izin altyapısının birebir aynısıdır.

### Neler Yapabiliyor?
- **Yorum → DM Otomasyonu:** Seçtiğiniz gönderiye, sonraki Reels'e veya tüm gönderilere anahtar kelime tanımlarsınız; yorum gelince otomatik özel mesaj gider.
- **Yoruma Herkese Açık Yanıt:** DM gönderirken yorumun altına rastgele varyasyonlarla *"DM kutuna bıraktım"* gibi herkese açık yanıtlar yazar.
- **Story Yanıtı ve Direkt DM Tetikleyicisi:** Hikayelere yazılan kelimelerde veya doğrudan gelen DM'lerde de aynı kurguyu çalıştırır.
- **Takip Şartı (Follow Gate):** Linki vermeden önce `is_user_follow_business` üzerinden kullanıcının hesabınızı takip edip etmediğini kontrol eder; takip etmiyorsa *"Önce takip et, sonra 'Takip Ettim' butonuna bas"* mesajı atar.
- **Tıklama Takibi (CTR):** DM içine en fazla 2 adet tıklanabilir link butonu ekler ve tıklama istatistiklerini tutar.

---

## 2. İşin Gerçeği: "İndir Çalıştır" mı, Yoksa Zahmetli mi?

Sosyal medyada *"Bedava ManyChat alternatifi!"* başlığıyla anlatılan birçok araç gibi OpenReply da **tek tıkla kurulan bir şey değil**. Bunu açıkça söylemek gerekir:

1. **Tek bir uygulama değil, 2 ayrı süreçtir:** Web arayüzü ve webhook'ları karşılayan bir Next.js uygulaması ile arka planda kuyruğu dinleyip DM gönderen sürekli ayakta duran ayrı bir **Worker** süreci gerekir.
2. **Meta Developer Paneli Sabır İster:** Ekim 2026 sonrası açılan yeni Meta uygulamalarında eski *Instagram Login* ekranı kaldırılmış durumda. Artık **Unified Login**, **Business Portfolio** ve `Permissions and features` altından manuel izin ekleme adımlarını eksiksiz geçmek gerekiyor.
3. **Kendi Hesabın İçin Onay (App Review) Şart Değil:** Aracı SaaS olarak başkalarına açmayacaksan Meta'ya şirket belgesi sunman veya App Review'dan geçmen gerekmez. Kendi profesyonel hesabını **Instagram Tester** olarak ekleyip uygulamayı *Live* yapman yeterlidir. *(Ve en önemli kural: test bittikten sonra da kendini Instagram Tester rolünden çıkarmamalısın.)*

---

## 3. Kuruluma Başlamadan Önce 3 Karar

1. **Kurulum Modu:**
   - **%100 Ücretsiz 7/24 Bulut ($0/ay — Önerilen):** Vercel Hobby + Neon PostgreSQL + Redis Cloud (30 MB TCP) + Oracle Cloud Always Free VM (`pm2`).
   - **Hızlı Ücretli Bulut (~$5/ay):** Vercel Hobby + Railway (Worker + Postgres + Redis).
   - **Bilgisayarda Hızlı Yerel Test ($0):** Docker Desktop + `cloudflared` (veya `ngrok`) HTTPS tüneli. Bilgisayar açıkken çalışır.
2. **Instagram Bağlantısı:**
   - **Kendi Meta Uygulaman (Ücretsiz):** Tüm özellikler açık, gönderi limiti yok, App Review gerekmez.
   - **Zernio (Opsiyonel ücretli köprü):** Meta paneliyle uğraştırmaz ama yine kendi sunucun/worker'ın gerekir ve gönderi seçicide son 25 gönderiyle sınırlıdır.
3. **Giriş E-postası (Magic Link):**
   - **Resend:** Ayda 3.000 e-posta ücretsiz (doğrulanmış özel domain ister).
   - **Gmail SMTP (Domain gerekmez):** 2 Adımlı Doğrulama + 16 haneli **Uygulama Şifresi** ile `EMAIL_SERVER=smtps://kullanici%40gmail.com:16HANELISIFRE@smtp.gmail.com:465` (`@` yerine mutlaka `%40` yazılır, şifre boşluksuz girilir).

---

## 4. $0 Maliyetle 7/24 Bulut Mimarisi

Bilgisayarını sürekli açık tutmadan, gecenin bir yarısı gelen yoruma bile saniyeler içinde DM gitmesini istiyorsan 4 ücretsiz bulut servisini aynı bölgede (**Frankfurt / eu-central-1**) birleştirebilirsin:

| Katman | Ücretsiz Servis | Görevi |
|---|---|---|
| **Web & Webhook** | Vercel (Hobby) | Arayüz, Magic Link girişi ve Meta `/api/webhook` uç noktası |
| **Veritabanı** | Neon (PostgreSQL) | Kampanyalar, bağlı hesaplar, şifreli tokenlar ve DM logları |
| **Kuyruk** | Redis Cloud (30 MB Free TCP) | BullMQ gönderim kuyruğu ve saatlik hız sınırı *(Upstash HTTP çalışmaz)* |
| **7/24 Worker** | Oracle Cloud Always Free VM | Sürekli açık kalan Ubuntu 24.04 + Node 22 + `pm2` DM işçisi |

### Altın Senkronizasyon Kuralı
Web (Vercel) ve Worker (Oracle VM) **birebir aynı** şu 4 değere sahip olmalıdır:
- `DATABASE_URL`
- `REDIS_URL`
- `NEXTAUTH_URL`
- `ENCRYPTION_KEY` (64 hex karakter; sonradan değişirse bağlı Instagram hesaplarının tokenları çözülemez)

*(Hız Sınırı Notu: Meta'nın resmi DM sınırı saatte 750 özel yanıt olsa da Instagram pratikte saatte 85–134 civarında yeni sohbet başlatıldığında geçici hız kısıtlaması uygulayabiliyor. OpenReply'da `COMMENT_DM_MAX_PER_HOUR=90` ayarıyla bu sınırı güvenle yönetebilirsin.)*

---

## 5. Meta Developer Unified Login (6 Kritik Adım)

1. **Gizli Filtre:** `developers.facebook.com/apps` → **Business** tipi app aç. *Use cases* ekranında sol filtre varsayılan `Featured (6)` gelir; bunu **`All (20)`** veya **`Business messaging (3)`** yap ve **`Manage messaging & content on Instagram`** seç.
2. **Business Portfolio:** *API setup with Unified login* ekranındaki sarı uyarıdan `+ Business portfolio` ile işletme portföyünü bağla.
3. **Redirect URL & Configuration:** `https://<DOMAIN>/api/instagram/callback` adresini kaydet, *Create new configuration* ile `META_LOGIN_CONFIG_ID` al.
4. **`business_management` İzni:** Önce *Permissions and features* sekmesinden `business_management` yanındaki `+ Ekle` butonuna bas; sonra *Facebook Login for Business → Configurations → Edit* ekranında `business_management`, `instagram_basic`, `instagram_manage_comments`, `instagram_manage_messages` izinlerini seçip `ads_*` tiklerini kaldır.
5. **Instagram Tester:** *App roles → Roles → Add people → Instagram Tester* ile kendi İşletme/İçerik Üreticisi hesabını ekle, telefonundaki Instagram uygulamasından *Tester invites* davetini kabul et ve **rolü asla silme**.
6. **3 Webhook Aboneliği & Publish:** Callback URL `https://<DOMAIN>/api/webhook` doğruladıktan sonra **`comments`**, **`messages`** ve **`messaging_postbacks`** alanlarının üçüne de abone ol. *App settings → Basic* içinden `App domains`, `Category`, `/privacy`, `/terms`, `/data-deletion` alanlarını doldurup uygulamayı **Live** yap.

---

## 6. Oracle Cloud Always Free VM Kurulum Komutları

Frankfurt bölgesinde VCN Wizard ile internet çıkışlı ağ (`openreplyvcn`) ve `Canonical Ubuntu 24.04` + `VM.Standard.E2.1.Micro` (1 OCPU, 1 GB RAM) açtıktan sonra SSH ile:

```bash
# 1 GB swap ekle
sudo fallocate -l 1G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

# Node.js 22, git ve pm2 kur
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs git
sudo npm install -g pm2

# OpenReply kur (Vercel ile birebir aynı .env dosyasını ~/openreply/.env içine koy)
git clone --depth 1 https://github.com/diwenne/openreply.git ~/openreply
cd ~/openreply
npm install
npm run db:generate

# Worker'ı 7/24 başlat ve reboot sonrası otomatik açılmasını sağla
pm2 start "npx tsx --env-file=.env worker/dm-worker.ts" --name openreply-worker
pm2 save
sudo pm2 startup systemd -u ubuntu --hp /home/ubuntu
```

Doğrulama: `https://<DOMAIN>/api/health` adresinde `HTTP 200`, `"status": "ok"`, `"worker": { "healthy": true }` görünmelidir.

---

## 7. Gerçek Hayatta En Çok Takılınan 12 Nokta ve Çözümleri

| # | Belirti / Hata | Sebebi | Kesin Çözüm |
|---|---|---|---|
| 1 | Meta Use Cases ekranında Instagram yok | Varsayılan filtre `Featured (6)` seçilidir | Filtreyi `All (20)` veya `Business messaging (3)` yap |
| 2 | `business_management` konfigürasyonda çıkmıyor | İzin önce uygulamaya eklenmemiştir | *Permissions and features* altından `+ Ekle` yap, sonra Configuration'ı düzenle |
| 3 | Butona basınca 2. mesaj gitmiyor | Buton tıklamaları `messaging_postbacks` ile gelir | Webhook'ta `messaging_postbacks` aboneliğini aç (eski ManyChat varsa *Conversation routing* devret) |
| 4 | `/api/health` 20 sn bekleyip zaman aşımına düşüyor | `REDIS_URL` başında `redis-cli -u ` kalmıştır | Sadece `redis://default:...@host:port` bırakıp Redeploy et |
| 5 | Worker `DATABASE_URL is required` hatası veriyor | `tsx` `.env` dosyasını kendiliğinden yüklemez | `npx tsx --env-file=.env worker/dm-worker.ts` ile başlat |
| 6 | Giriş linki yanlış/eski adrese gidiyor | `NEXTAUTH_URL` güncellendikten sonra Redeploy atlanmıştır | Vercel'de `NEXTAUTH_URL` güncelle ve **Redeploy** al |
| 7 | Yerel tünelde panel boş gri kutularda kalıyor | `next dev` (Turbopack) tünelde JS parçalarını takabiliyor | `npm run build && npm run start` ile production modunda çalıştır |
| 8 | Webhook doğrulaması (`couldn't be validated`) | Tünel kopmuş veya `https://` eksik kalmıştır | `/api/health` ile erişimi ve `https://` ön ekini doğrula |
| 9 | `Data deletion URL should represent a valid URL` | `App domains` / `Category` boş veya `trycloudflare.com` reddedilmiş | `App domains` + `Category` doldur; yerel testte geçici olarak kendi domainini kullan |
| 10 | Otomatik "Bize ulaştığınız için teşekkürler" gidiyor | Meta Business Suite *Anında Yanıt* otomasyonu açıktır | Meta Business Suite → Gelen Kutusu → Otomasyonlar → *Anında Yanıt*'ı kapat |
| 11 | Açılış DM'inde `{link}` metni linke dönüşmüyor | `{link}` yalnızca en sondaki *"a DM with a link"* mesajında çalışır | Açılış DM'inde `{link}` kullanma, sadece butonla yönlendir |
| 12 | Canlıda kendi hesabın bağlanmıyor / tetiklenmiyor | Tester rolü silinmiş veya kendi hesabından yorum atıyorsun | Tester rolünü koru ve testi mutlaka **farklı bir Instagram hesabından** yap |

---

## 8. Özet: Kimler Kurmalı?

- **Kurmalı:** Aylık DM otomasyonu aboneliği ödemek istemeyen, temel teknik adımları (veya bir yapay zeka asistanının yönlendirmesini) takip edebilen içerik üreticileri ve geliştiriciler.
- **Kurmamalı:** Hiçbir panel/sunucu ayarıyla uğraşmadan 2 dakikada hazır arayüz isteyenler için ücretli SaaS araçlar hala daha zahmetsizdir.

---

*Kurulumu Claude, Codex, Antigravity veya Gemini ile adım adım yapmak için doküman portalındaki **OpenReply AI Skill Paketini (.zip)** ve **İnteraktif Akış Şemasını** kullanabilirsin.*
