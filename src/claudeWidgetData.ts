export type WidgetSectionId = 'A' | 'B' | 'C' | 'D';
export type WidgetSourceKind = 'local' | 'api' | 'hybrid';

export interface WidgetSectionMeta {
  id: WidgetSectionId;
  shortLabel: string;
  rangeLabel: string;
  heading: string;
}

export interface WidgetItem {
  id: number;
  num: string;
  section: WidgetSectionId;
  title: string;
  videoFile: string;
  videoUrl: string;
  width: number;
  height: number;
  stageBg: string;
  stageTone: 'light' | 'dark';
  purpose: string;
  source: string;
  sourceKind: WidgetSourceKind;
  prompt: string;
}

export interface RequirementItem {
  label: string;
  value: string;
}

export interface HowToStep {
  step: string;
  title: string;
  body: string;
}

export interface LimitOrTipItem {
  kind: 'limit' | 'tip';
  label: string;
  text: string;
}

export const PAGE_SLUG = '/claude-widget-promptlari';

export const PAGE_TITLE =
  "Claude ile Kod Yazmadan Kendi Telefon Widget'ını Yap: 36 Hareketli Örnek ve Hazır Promptlar";

export const PAGE_DESCRIPTION =
  "Claude mobil uygulamasının Home Screen Widgets (Beta) özelliğiyle kod yazmadan herkes tek bir promptla kendi canlı telefon widget'ını kurabiliyor. 36 hareketli örnek, kopyala-yapıştır promptlar ve tek indirilebilir ZIP paketi.";

export const HERO_HEADING =
  "Kod Yazmadan Tek Promptla Kendi Telefon Widget'ını Yap";

export const HERO_SUBTITLE =
  "Claude mobil uygulamasına gelen Home Screen Widgets (Beta) özelliğiyle uygulama mağazasında arayıp bulamadığın widget'ları kod yazmadan tek bir promptla kendi telefon ana ekranına kurabiliyorsun. Videoda gösterdiğim 8 ana örneğe ek olarak günlük hayat, Türkiye'ye özel kullanım senaryoları, üretkenlik ve eğlence alanlarından toplam 36 canlı widget'ın hareketli önizlemeleri ve kopyala-yapıştır promptları aşağıda; hepsini tek pakette de indirebilirsin.";

export const ZIP_URL = '/downloads/Claude-Widget-Prompt-Paketi.zip';
export const ZIP_FILENAME = 'Claude-Widget-Prompt-Paketi.zip';
export const ZIP_CTA_TEXT = 'Tüm 36 Widget Promptunu ve Rehberi İndir (.ZIP)';
export const ZIP_SUMMARY =
  '36 hazır widget promptunun tamamı, hızlı başlangıç notu, 6 soruluk prompt formülü ve sorun giderme/kota rehberi (16,2 KB)';

export const REQUIREMENTS: readonly RequirementItem[] = [
  {
    label: 'Plan',
    value: 'Claude Pro, Max veya Ultra',
  },
  {
    label: 'Cihaz',
    value: 'iOS 26.4+ / iPadOS 26.4+ veya Android 12+ (Android System WebView 140+)',
  },
  {
    label: 'Uygulama',
    value: 'Güncel Claude mobil uygulaması (normal sohbette çalışır, gizli/incognito sohbette çalışmaz)',
  },
];

export const HOW_TO_STEPS: readonly HowToStep[] = [
  {
    step: '01',
    title: 'Tek bir promptla ne istediğini yaz',
    body: 'Claude mobil uygulamasında yeni bir sohbet aç ve aşağıdaki 36 prompttan beğendiğini yapıştır (köşeli parantez içindeki şehir, tutar, kitap veya hedefi kendine göre değiştir).',
  },
  {
    step: '02',
    title: 'Gerekiyorsa onaylı dış servise izin ver',
    body: "Hava durumu, haber akışı veya açık API verisi çeken bir widget kurduysan Claude'un gösterdiği dış servis iznini onayla. Her widget en fazla 1 harici uygulamaya veya onaylı web sitesine bağlanabilir.",
  },
  {
    step: '03',
    title: 'Ana ekrana ekle ve sabitle',
    body: 'Telefon ana ekranına basılı tut, "Araç Takımı Ekle > Claude > Widget\'lar" altından oluşturduğun widget\'ı seçip sabitle.',
  },
];

export const WIDGET_SECTIONS: readonly WidgetSectionMeta[] = [
  {
    id: 'A',
    shortLabel: 'Videodaki 8',
    rangeLabel: '01 - 08',
    heading: 'Bölüm A: Videodaki 8 Ana Widget (01 - 08)',
  },
  {
    id: 'B',
    shortLabel: 'Günlük Hayat',
    rangeLabel: '09 - 17',
    heading: "Bölüm B: Günlük Hayat Widget'ları (09 - 17)",
  },
  {
    id: 'C',
    shortLabel: 'Türkiye Yaşam',
    rangeLabel: '18 - 31',
    heading: "Bölüm C: Türkiye Günlük Yaşam Widget'ları (18 - 31)",
  },
  {
    id: 'D',
    shortLabel: 'Üretkenlik & Eğlence',
    rangeLabel: '32 - 36',
    heading: "Bölüm D: Üretkenlik ve Eğlence Widget'ları (32 - 36)",
  },
];

export const WIDGET_ITEMS: readonly WidgetItem[] = [
  // ======================== BÖLÜM A (01 - 08) ========================
  {
    id: 1,
    num: '01',
    section: 'A',
    title: 'Dışarıdan Kahve ve Yemek Harcama Sayacı',
    videoFile: '01_kahve_yemek.mp4',
    videoUrl: '/video/claude-widgets/01_kahve_yemek.mp4',
    width: 720,
    height: 420,
    stageBg: '#f4efea',
    stageTone: 'light',
    purpose: 'Dışarıda kahve ve yemeğe bu ay ne kadar harcadığını banka bağlamadan tek dokunuşla sayar.',
    source: 'Bağlantısız yerel (kota dostu).',
    sourceKind: 'local',
    prompt: `Ana ekranım için dışarıda kahve ve yemeğe bu ay ne kadar harcadığımı tek dokunuşla tutan bir harcama sayacı widget'ı yap.
Üstte bu ayın toplam harcaması (örneğin "13.500 TL Aralık") ve sağ üstte "Geri al" düğmesi bulunsun.
Altta iki sütun olsun: solda "Kahve" (birim fiyat 250 TL, adet ve toplam TL), sağda "Yemek" (birim fiyat 500 TL, adet ve toplam TL).
Her sütunun altında büyük ekleme düğmesi (+1 kahve / +1 yemek) ve yanında küçük "-" azaltma düğmesi olsun.
Banka veya finans uygulaması bağlama, veriler yalnız bu cihazda tutulsun ve her ayın 1'inde gece yarısı sıfırlansın.
Tasarım: Sıcak koyu kahve zemin, net beyaz rakamlar, kahve için bal sarısı ve yemek için sıcak turuncu butonlar.`,
  },
  {
    id: 2,
    num: '02',
    section: 'A',
    title: 'Günlük Su ve Odak Takipçisi',
    videoFile: '02_su_ve_odak.mp4',
    videoUrl: '/video/claude-widgets/02_su_ve_odak.mp4',
    width: 720,
    height: 342,
    stageBg: '#020402',
    stageTone: 'dark',
    purpose: 'Uygulamayı bile açmadan ana ekrandan 8 bardaklık su hedefini doldurur ve günün 3 odak görevini işaretler.',
    source: 'Bağlantısız yerel (kota dostu).',
    sourceKind: 'local',
    prompt: `Ana ekranım için sade bir günlük su ve odak takip widget'ı yap.
Günlük hedef 8 bardak su olsun, dokundukça +1 artsın, yanında yanlış dokunuş için geri al düğmesi ve dolan bir su bardağı grafiği bulunsun.
Sağda bugünkü 3 kısa görevim için dokunmatik onay kutuları yer alsın.
Veriler bu cihazda yerel saklansın ve gece yarısı İstanbul saatine göre sıfırlansın.
8 bardağa ulaşınca "Tamam" yazsın. Koyu sade zemin, canlı mavi bardak ve mavi ekleme butonu kullan.`,
  },
  {
    id: 3,
    num: '03',
    section: 'A',
    title: '"Bugün Ne Giymeliyim?" Canlı Hava Durumu Kartı',
    videoFile: '03_ne_giysem_hava.mp4',
    videoUrl: '/video/claude-widgets/03_ne_giysem_hava.mp4',
    width: 720,
    height: 340,
    stageBg: '#161616',
    stageTone: 'dark',
    purpose: 'Sadece dereceyi göstermek yerine canlı hava verisini okuyup "Serin, ceket giy" veya "Yarın soğuk, mont giy" şeklinde tek satırlık giyim uyarısı verir.',
    source: 'Onaylı açık JSON API (api.open-meteo.com, API anahtarsız).',
    sourceKind: 'api',
    prompt: `[İzmir] için onaylı hava durumu verisini (api.open-meteo.com, API anahtarsız) çeken bir ana ekran widget'ı yap.
Sadece dereceyi değil, günün en yüksek/en düşük sıcaklığını, yağmur durumunu ve "Serin, ceket giy", "Akşam yağmur var, şemsiye al" veya "Yarın soğuk, mont giy" gibi tek satırlık net giyim uyarısını göstersin.
Yanında öneriye uygun sade bir kıyafet ikonu (ceket, mont veya şemsiye) ve köşede elle yenileme düğmesi olsun.
Saatte bir yenilensin. Android kullanıyorsam konum yerine doğrudan [İzmir] şehrini sabit kullansın.
Tasarım: Koyu orman yeşili kart, yüksek kontrastlı beyaz başlık ve parlak açık yeşil kıyafet ikonu.`,
  },
  {
    id: 4,
    num: '04',
    section: 'A',
    title: 'Yapay Zeka Gündemi Özeti',
    videoFile: '04_yapay_zeka_gundemi.mp4',
    videoUrl: '/video/claude-widgets/04_yapay_zeka_gundemi.mp4',
    width: 720,
    height: 710,
    stageBg: '#020202',
    stageTone: 'dark',
    purpose: 'Onaylı teknoloji haber akışından günün en önemli 3 yapay zeka başlığını kısa özetlerle ana ekrana getirir; dokununca doğrudan kaynak haberi açar.',
    source: 'Onaylı haber akışı (TechCrunch AI, 15-60 dakikada bir yenilenir).',
    sourceKind: 'api',
    prompt: `Onaylı bir teknoloji haber kaynağından (TechCrunch yapay zeka akışı) günün en önemli 3 yapay zeka başlığını kısa özetlerle gösteren temiz bir ana ekran widget'ı oluştur.
Her maddenin solunda 1, 2, 3 numara rozeti, yanında kısa başlık ve en fazla iki satırlık özet bulunsun.
Habere dokunduğumda doğrudan ilgili kaynak makaleyi tarayıcıda açsın.
Arka planda 15 ile 60 dakikada bir yenilensin. Koyu sade kart, net beyaz başlıklar ve turkuaz numara rozetleri kullan.`,
  },
  {
    id: 5,
    num: '05',
    section: 'A',
    title: 'Abonelik Takip Radarı',
    videoFile: '05_abonelik_radari.mp4',
    videoUrl: '/video/claude-widgets/05_abonelik_radari.mp4',
    width: 720,
    height: 420,
    stageBg: '#f4efea',
    stageTone: 'light',
    purpose: 'Aylık dijital aboneliklerin yenileme günlerini ve toplam maliyeti takip eder, son 3 güne girenleri kırmızıyla uyarır.',
    source: 'Bağlantısız yerel (banka bağlantısı gerektirmez).',
    sourceKind: 'local',
    prompt: `Aylık dijital aboneliklerimin yenileme günlerini takip eden bir ana ekran widget'ı yap.
Elle girdiğim aboneliklerin adını, aylık tutarını (TL), bir sonraki çekim tarihine kalan günü ve toplam aylık tutarı göstersin.
Başlangıç listesi: [Netflix 229 TL - ayın 19'u, Spotify 99 TL - ayın 5'i, YouTube Premium 79 TL - ayın 12'si, iCloud 49 TL - ayın 25'i].
Her sabah 08:00'de (İstanbul saati) kalan günü yeniden hesaplasın; çekim günü geçen aboneliği otomatik sonraki aya taşısın.
Bir satıra dokununca "İptal Etmeyi Düşün" olarak işaretlesin.
Tasarım: Koyu antrasit zemin, beyaz tipografi, son 3 günü kalan abonelikler için mercan kırmızısı uyarı etiketi.`,
  },
  {
    id: 6,
    num: '06',
    section: 'A',
    title: 'Günlük Alışkanlık Zinciri (Habit Streak)',
    videoFile: '06_aliskanlik_zinciri.mp4',
    videoUrl: '/video/claude-widgets/06_aliskanlik_zinciri.mp4',
    width: 720,
    height: 420,
    stageBg: '#f4efea',
    stageTone: 'light',
    purpose: 'Tek dokunuşla günlük alışkanlığı işaretler, 7 günlük nokta dizisini ve kesintisiz seri sayısını tutar.',
    source: 'Bağlantısız yerel (kota dostu).',
    sourceKind: 'local',
    prompt: `Günlük alışkanlık zincirimi takip eden bir ana ekran widget'ı yap.
Alışkanlık adı: "[20 dk yürüyüş]". Üstte alışkanlık adı ve mevcut seri sayısı ("12 gün seri"), ortada son 7 günün nokta dizisi (tamamlanan gün dolu yeşil, yapılmayan boş), altta büyük "Bugün Yaptım" düğmesi olsun.
Düğmeye dokununca bugünü işaretleyip seriyi 1 artırsın, tekrar dokununca geri alsın.
Gece 00:00'da (İstanbul saati) yeni güne geçsin. Akşam 21:00'den sonra hala işaretlenmediyse düğme rengi kehribar tonuna dönsün.
Tasarım: Sıcak krem zemin, koyu kömür yazı, tamamlanan günler için canlı yeşil vurgu.`,
  },
  {
    id: 7,
    num: '07',
    section: 'A',
    title: 'Yılı Noktalarla Gösteren Takvim ve Ay Evresi',
    videoFile: '07_yillik_nokta_takvimi.mp4',
    videoUrl: '/video/claude-widgets/07_yillik_nokta_takvimi.mp4',
    width: 720,
    height: 420,
    stageBg: '#f4efea',
    stageTone: 'light',
    purpose: 'Yılın geçen ve kalan günlerini nokta ızgarası olarak gösterir, köşede bu gecenin ay evresini verir.',
    source: 'Bağlantısız yerel tarih ve ay evresi hesabı.',
    sourceKind: 'local',
    prompt: `Yılın ne kadarının geçtiğini noktalarla ve bu gecenin ay evresini gösteren bir ana ekran widget'ı yap.
Yılın günlerini temiz bir nokta ızgarası olarak çizsin: geçen günler mat beyaz, gelecek günler soluk gri, bugün parlak turuncu halkalı olsun.
Üstte yılın yüzde kaçının geçtiğini ve sağ üstte bu gecenin ay evresi ikonunu göstersin.
Widget'a dokununca yüzde görünümü ("%97 bitti") ile kalan gün görünümü ("10 gün kaldı") arasında geçiş yapsın.
Her gece 00:05'te (İstanbul saati) otomatik ilerlesin. Koyu grafit zemin kullan.`,
  },
  {
    id: 8,
    num: '08',
    section: 'A',
    title: 'Evcil Hayvan / Kedi Mama Takibi',
    videoFile: '08_kedi_mama_takibi.mp4',
    videoUrl: '/video/claude-widgets/08_kedi_mama_takibi.mp4',
    width: 720,
    height: 420,
    stageBg: '#f4efea',
    stageTone: 'light',
    purpose: 'Evdeki kedinin sabah ve akşam mamasını saat damgasıyla kaydeder, öğün tamamlandıkça kedi ifadesini değiştirir.',
    source: 'Bağlantısız yerel.',
    sourceKind: 'local',
    prompt: `Evdeki kedim [Pamuk] için günlük mama takibi yapan sevimli bir ana ekran widget'ı yap.
Sol üstte sade bir kedi çizimi, yanında kedinin adı, bugünkü öğün sayısı ("1 / 2 öğün") ve son mama saati görünsün.
Altta "Sabah Maması" ve "Akşam Maması" düğmeleri olsun; dokununca o anki saati kaydedip yeşile dönsün, tekrar dokununca geri alsın.
Hiç mama verilmediyse kedi uyusun, 1 öğünde gözlerini açsın, 2 öğünde mutlu olup kalp göstersin.
Gece yarısı (İstanbul saati) sıfırlansın. Sıcak pastel bej zemin ve zeytin yeşili onay düğmeleri kullan.`,
  },

  // ======================== BÖLÜM B (09 - 17) ========================
  {
    id: 9,
    num: '09',
    section: 'B',
    title: 'Retro Maç ve Oyun Gecesi Skor Tablosu',
    videoFile: '09_retro_skor_tablosu.mp4',
    videoUrl: '/video/claude-widgets/09_retro_skor_tablosu.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Aile ve arkadaş maçlarında anlık skoru, toplam galibiyet serisini ve geri alma işlemini retro dijital tabela görünümünde tutar.',
    source: 'Bağlantısız yerel.',
    sourceKind: 'local',
    prompt: `Aile ve arkadaşlarla oynadığımız maçlar için retro bir skor tablosu ana ekran widget'ı yap.
"Bizim Takım" ve "Rakip Takım" adıyla iki tarafın anlık skorunu, toplam galibiyet sayısını ve son 5 maçın skor özetini göstersin.
Her takımın altında "+1" düğmesi, ortada küçük "Geri Al" ve "Maçı Bitir" düğmeleri bulunsun.
Tüm veriler bu cihazda yerel saklansın, ben sıfırla diyene kadar silinmesin.
Tasarım: Mat siyah zemin üzerinde parlak turuncu dijital tabela rakamları ve kalın retro yazı tipi.`,
  },
  {
    id: 10,
    num: '10',
    section: 'B',
    title: 'Reyonlara Göre Sıralanan Market ve Pazar Listesi',
    videoFile: '10_market_listesi.mp4',
    videoUrl: '/video/claude-widgets/10_market_listesi.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: "Market ürünlerini reyonlara göre gruplar, dokununca üstünü çizer; Android'de doğrudan widget içinden yeni ürün yazmaya izin verir.",
    source: 'Bağlantısız yerel (Android yazmalı).',
    sourceKind: 'local',
    prompt: `Market alışverişimi reyonlara göre düzenleyen bir ana ekran widget'ı yap.
Ürünleri "Manav", "Süt ve Kahvaltılık", "Temel Gıda" ve "Temizlik" reyonlarına ayırarak kalan ürün sayısıyla göstersin.
Bir ürüne dokununca üstünü çizip "Alındı" olarak işaretlesin; "Alınanları Temizle" düğmesi işaretli olanları silsin.
Android'de widget içine doğrudan metin yazma alanı ve kaydırılabilir liste ekle; iPhone'da yeni ürünleri bu sohbetten ekleyeceğim.
Tasarım: Ferah krem-beyaz kart, her reyon için pastel başlık etiketi ve kolay dokunulur onay kutuları.`,
  },
  {
    id: 11,
    num: '11',
    section: 'B',
    title: 'Fotoğraftan Özel Tasarım Analog Duvar Saati',
    videoFile: '11_duvar_saati.mp4',
    videoUrl: '/video/claude-widgets/11_duvar_saati.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Beğendiğin bir saatin fotoğrafından ilham alan (veya Bauhaus tarzında) gündüz/gece temalı analog saat oluşturur.',
    source: 'Bağlantısız yerel (cihaz saati).',
    sourceKind: 'local',
    prompt: `Eklediğim saat fotoğrafından ilham alan (veya sade Bauhaus tarzında) temiz bir analog duvar saati ana ekran widget'ı yap.
Saat, dakika ve akıcı kırmızı saniye ibresini cihazın yerel saatine göre doğru göstersin; altında küçük dijital saat (24 saat biçiminde) bulunsun.
Gündüz sıcak krem kadran, akşam 20:00 ile sabah 07:00 arasında koyu gece kadranına otomatik geçsin; dokununca tema önizlemesini değiştirsin.
Harici servis bağlama, tamamen yerel çalışsın.`,
  },
  {
    id: 12,
    num: '12',
    section: 'B',
    title: 'Tatil ve Özel Gün Geri Sayımı',
    videoFile: '12_tatil_geri_sayimi.mp4',
    videoUrl: '/video/claude-widgets/12_tatil_geri_sayimi.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Planlanan tatil veya özel güne kalan süreyi gün ya da hafta+gün olarak gösterir, yanında 3 maddelik hazırlık listesi sunar.',
    source: 'Bağlantısız yerel.',
    sourceKind: 'local',
    prompt: `"[Kaş Tatili - 15 Temmuz 2027]" tarihine kalan günü çok büyük rakamla gösteren bir geri sayım ana ekran widget'ı yap.
Dokununca gün sayımı ile hafta + gün görünümü arasında geçiş yapsın.
Orta boyda yanında 3 maddelik tiklenebilir hazırlık listesi ("Otel onayı", "Araç bakımı", "Valiz hazır") bulunsun.
Her gece 00:00'da (İstanbul saati) kalan günü 1 eksiltsin; gün gelince "Bugün o gün!" yazsın.
Tasarım: Akdeniz mavisi ve gün batımı sarısı yumuşak geçişli arka plan, net beyaz rakamlar.`,
  },
  {
    id: 13,
    num: '13',
    section: 'B',
    title: 'Aylık Kişisel Bütçe ve Harçlık Cüzdanı',
    videoFile: '13_kisisel_butce.mp4',
    videoUrl: '/video/claude-widgets/13_kisisel_butce.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Aylık belirlediğin harçlık bütçesinden tek dokunuşla harcama düşer ve ay sonuna kadar günlük harcama limitini canlı hesaplar.',
    source: 'Bağlantısız yerel (banka bağlantısı gerektirmez).',
    sourceKind: 'local',
    prompt: `Aylık kişisel harçlık bütçemi banka bağlamadan takip eden bir ana ekran widget'ı yap.
Toplam aylık bütçem [6.000 TL]. Üstte kalan bütçeyi büyük rakamla, ay sonuna kadar günlük harcayabileceğim ortalama tutarı ("230 TL / gün") ve kalan bütçe çubuğunu göstersin.
Altta hızlı düşme düğmeleri ("-50 TL", "-100 TL", "-250 TL") ve yanlış giriş için "Geri Al" düğmesi bulunsun.
Her ayın 1'inde gece yarısı (İstanbul saati) bütçeyi başlangıç tutarına sıfırlasın.
Tasarım: Koyu lacivert cüzdan görünümü, net beyaz rakamlar ve mavi-yeşil ilerleme çubuğu.`,
  },
  {
    id: 14,
    num: '14',
    section: 'B',
    title: 'Günlük İlaç ve Vitamin Saati',
    videoFile: '14_vitamin_ilac.mp4',
    videoUrl: '/video/claude-widgets/14_vitamin_ilac.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Günlük takviyeleri "alındı" olarak saat damgasıyla işaretler; "bugün içtim mi?" şüphesini bitirir.',
    source: 'Bağlantısız yerel (sağlık uygulaması bağlanmaz).',
    sourceKind: 'local',
    prompt: `Günlük takviye kayıtlarımı tutan sade bir ana ekran widget'ı yap.
"[Omega-3 (Balık Yağı)]", "[D3 + K2 Damla]" ve "[Magnezyum (Akşam)]" maddelerini, bugünkü toplam durumu ("2 / 3 alındı") ve her birinin alındığı saati (24 saat biçiminde) göstersin.
Bir satıra dokununca o anki saati yazıp yeşil onay işareti koysun, tekrar dokununca geri alsın.
Sağlık uygulamasına bağlama ve doz önerisi yapma; tüm kayıtlar bu cihazda yerel tutulsun ve gece yarısı (İstanbul saati) sıfırlansın.
Tasarım: Açık nane yeşili ve beyaz ferah kart, koyu yeşil onay işaretleri.`,
  },
  {
    id: 15,
    num: '15',
    section: 'B',
    title: 'Dizi, Film ve Anime İzleme Listesi',
    videoFile: '15_dizi_anime_listesi.mp4',
    videoUrl: '/video/claude-widgets/15_dizi_anime_listesi.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Takip ettiğin dizi ve animelerde kaldığın sezon/bölümü tek dokunuşla (+1 Bölüm) ilerletir.',
    source: 'Bağlantısız yerel.',
    sourceKind: 'local',
    prompt: `Şu an izlediğim dizi ve animelerde kaldığım bölümü takip eden bir ana ekran widget'ı yap.
Başlangıç listem: [Severance S2 B4/10, Frieren S1 B18/28, The Bear S3 B6/10].
Üstteki aktif yapımda dizi adını, sezon/bölüm bilgisini, ilerleme çubuğunu ve büyük "+1 Bölüm" düğmesini göstersin; altta diğer iki yapımı özet satır olarak listelesin.
Bir diziye dokununca onu üstteki aktif yapıma alsın, "+1 Bölüm" bölümü 1 artırsın, tüm bölümler bitince "Tamamlandı" olarak işaretlesin.
Tasarım: Koyu mor-indigo sinema kartı, beyaz başlıklar ve mor-mavi ilerleme çubuğu.`,
  },
  {
    id: 16,
    num: '16',
    section: 'B',
    title: 'Sınav Geri Sayımı ve Günlük Konu Yükü',
    videoFile: '16_sinav_calisma_plani.mp4',
    videoUrl: '/video/claude-widgets/16_sinav_calisma_plani.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Sınava kalan günle birlikte bitmesi gereken konuları bölerek her gün kaç konu çalışman gerektiğini dinamik gösterir.',
    source: 'Bağlantısız yerel.',
    sourceKind: 'local',
    prompt: `"[YKS 2027 - 20 Haziran]" sınavıma kalan günü ve günlük çalışma yükünü hesaplayan bir ana ekran widget'ı yap.
Bitirilmesi gereken [40] konudan kaçının kaldığını, ilerleme çubuğunu ve sınava kadar her gün ortalama kaç konu bitirmem gerektiğini göstersin.
Altta büyük "+1 Konu Bitti" düğmesi ve yanında "Geri Al" düğmesi olsun.
Her gece 00:00'da (İstanbul saati) kalan günü ve günlük hedefi yeniden hesaplasın.
Tasarım: Temiz kırık beyaz zemin, koyu lacivert geri sayım kutusu ve mavi-turkuaz ilerleme çubuğu.`,
  },
  {
    id: 17,
    num: '17',
    section: 'B',
    title: 'Günlük Kitap Okuma ve Sayfa Takibi',
    videoFile: '17_kitap_okuma.mp4',
    videoUrl: '/video/claude-widgets/17_kitap_okuma.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Okuduğun kitabın sayfasını +10 / +25 sayfa düğmeleriyle günceller, yüzde ilerlemeyi ve haftalık okuma toplamını tutar.',
    source: 'Bağlantısız yerel.',
    sourceKind: 'local',
    prompt: `Okuduğum kitabın sayfalarını takip eden bir ana ekran widget'ı yap.
Kitap adı "[Saatleri Ayarlama Enstitüsü]", toplam [382] sayfa. Mevcut sayfayı, yüzde ilerleme çubuğunu ve bu hafta okuduğum toplam sayfayı göstersin.
Altta "+10 Sayfa", "+25 Sayfa" ve "-5" düğmeleri olsun. Her pazartesi 00:00'da (İstanbul saati) haftalık sayfa sayacını sıfırlasın.
Tasarım: Kitap sayfası tonunda sıcak fildişi zemin, koyu kahverengi başlık ve bordo ilerleme çubuğu.`,
  },

  // ======================== BÖLÜM C (18 - 31) ========================
  {
    id: 18,
    num: '18',
    section: 'C',
    title: 'Namaz Vakitleri ve Kalan Süre (Diyanet Yöntemi)',
    videoFile: '18_namaz_vakitleri.mp4',
    videoUrl: '/video/claude-widgets/18_namaz_vakitleri.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Günde bir kez Diyanet yöntemine göre 6 vakti çeker, gün içinde sıradaki vakte kalan süreyi yerel olarak hesaplar.',
    source: 'Onaylı açık JSON API (api.aladhan.com, method=13, API anahtarsız).',
    sourceKind: 'api',
    prompt: `[İstanbul] için günlük namaz vakitlerini ve bir sonraki vakte kalan süreyi gösteren bir ana ekran widget'ı yap.
İmsak, Güneş, Öğle, İkindi, Akşam ve Yatsı vakitlerini, şu anki vakti vurgulu şekilde ve sıradaki vakte kalan süreyi göstersin.
Onaylı web kaynağı olarak api.aladhan.com üzerinden city=Istanbul, country=Turkey ve method=13 (Diyanet yöntemi) parametrelerini kullansın.
Her gece 00:15'te günün 6 vaktini bir kez çeksin, gün içinde kalan süreyi cihaz saatine göre yerel hesaplasın.
Tasarım: Koyu zümrüt yeşili zemin, krem beyaz rakamlar ve sıradaki vakit için yumuşak altın vurgu.`,
  },
  {
    id: 19,
    num: '19',
    section: 'C',
    title: 'Son 24 Saat Depremleri',
    videoFile: '19_son_depremler.mp4',
    videoUrl: '/video/claude-widgets/19_son_depremler.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Türkiye ve çevresindeki 3.0+ depremleri özetler. (Teknik sınır: 15-60 dk gecikebilir ve bildirim göndermez; bilgi amaçlıdır, erken uyarı değildir.)',
    source: 'Onaylı açık JSON API (earthquake.usgs.gov, API anahtarsız).',
    sourceKind: 'api',
    prompt: `Türkiye ve çevresinde (enlem 35-43, boylam 25-45) son 24 saatte gerçekleşen 3.0 ve üzeri depremleri gösteren sade bir ana ekran widget'ı yap.
Onaylı kaynak olarak earthquake.usgs.gov GeoJSON akışını (minmagnitude=3.0) kullansın.
En son 3 depremi büyüklük rozeti, bölge adı, derinlik (km) ve kaç saat önce olduğuyla listelesin; altına mutlaka "Bilgi amaçlıdır, erken uyarı değildir" dipnotunu eklesin.
Saatte bir yenilensin. Veri alınamazsa "Deprem akışı şu an alınamadı, yenilemek için dokun" yazsın.
Tasarım: Koyu grafit kart, 4.0 üstü için kırmızı, 3.5-3.9 için turuncu büyüklük etiketi.`,
  },
  {
    id: 20,
    num: '20',
    section: 'C',
    title: 'Günlük Resmi Döviz Kuru (TCMB)',
    videoFile: '20_doviz_kuru.mp4',
    videoUrl: '/video/claude-widgets/20_doviz_kuru.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'TCMB günlük USD/EUR/GBP satış kurlarını ve tek dokunuşla 100 USD / 100 EUR TL karşılığını gösterir. (Teknik sınır: Anlık borsa/al-sat ekranı değildir.)',
    source: 'Onaylı açık veri (tcmb.gov.tr/kurlar/today.xml).',
    sourceKind: 'api',
    prompt: `TCMB günlük resmi döviz kurlarını (tcmb.gov.tr/kurlar/today.xml) gösteren sade bir ana ekran widget'ı yap.
USD/TL, EUR/TL ve GBP/TL satış kurlarını ve güncelleme tarihini göstersin.
Altta hızlı çeviri satırı bulunsun: dokundukça 100 USD ile 100 EUR'nun güncel TL karşılığı arasında geçiş yapsın.
Hafta içi saat 15:45'te (İstanbul saati) bir kez yenilensin; hafta sonu son iş günü kurunu korusun.
Tasarım: Koyu finans laciverti kart, net beyaz rakamlar ve altın rengi para birimi etiketleri.`,
  },
  {
    id: 21,
    num: '21',
    section: 'C',
    title: 'İl Plaka Koduna Göre Güncel Akaryakıt Fiyatı',
    videoFile: '21_akaryakit_fiyati.mp4',
    videoUrl: '/video/claude-widgets/21_akaryakit_fiyati.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Seçtiğin ilin plaka koduna göre Benzin, Motorin ve LPG pompa fiyatlarını ve 50 L depo dolum maliyetini gösterir.',
    source: 'Onaylı açık JSON API (api.opet.com.tr, API anahtarsız).',
    sourceKind: 'api',
    prompt: `[İstanbul - plaka kodu 34] için güncel akaryakıt pompa fiyatlarını gösteren bir ana ekran widget'ı yap.
Onaylı web kaynağı olarak api.opet.com.tr/api/fuelprices/prices?ProvinceCode=34&IncludeAllProducts=true adresinden Kurşunsuz Benzin 95, Motorin ve Otogaz LPG litre fiyatlarını çeksin.
Altta [50] litrelik bir deponun dolum maliyetini hesaplasın; dokundukça benzin ve motorin depo hesabı arasında geçiş yapsın.
Her sabah 07:00'de (İstanbul saati) bir kez yenilensin.
Tasarım: Koyu petrol laciverti zemin, net beyaz fiyatlar ve sıcak turuncu yakıt vurguları.`,
  },
  {
    id: 22,
    num: '22',
    section: 'C',
    title: 'Nöbetçi Eczane Kartı',
    videoFile: '22_nobetci_eczane.mp4',
    videoUrl: '/video/claude-widgets/22_nobetci_eczane.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'İlçendeki nöbetçi eczaneleri ve tek dokunuşla resmi il eczacı odası listesini açma kısayolunu sunar. (Teknik sınır: Bot koruması olan sitelerde doğrudan resmi liste kısayolu devreye girer.)',
    source: 'Onaylı il eczacı odası sayfası + resmi liste kısayolu.',
    sourceKind: 'api',
    prompt: `[Kadıköy / İstanbul] için nöbetçi eczane bilgisini gösteren bir ana ekran widget'ı yap.
Onaylı resmi eczacı odası kaynağından erişilebiliyorsa bugünkü nöbetçi eczanelerden ilk 2 tanesini adı ve mahalle bilgisiyle listelesin.
Kaynak o an okunamazsa veya acil teyit gerekiyorsa her durumda alt kısımda "Resmi Nöbetçi Eczane Listesini Aç" düğmesi bulunsun ve dokununca doğrudan il eczacı odasının nöbetçi eczane sayfasını tarayıcıda açsın.
Her gün 19:00'da (İstanbul saati) bir kez yenilensin. Tasarım: Temiz beyaz zemin, kırmızı E ikonu ve yüksek kontrastlı koyu yazılar.`,
  },
  {
    id: 23,
    num: '23',
    section: 'C',
    title: 'Süper Lig Fikstür ve Son Skor',
    videoFile: '23_super_lig_fikstur.mp4',
    videoUrl: '/video/claude-widgets/23_super_lig_fikstur.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Tuttuğun takımın sıradaki Süper Lig maçını ve son maç skorunu tek dokunuşla değiştirerek gösterir. (Teknik sınır: Dakika dakika canlı skor vermez, fikstür ve maç sonucu içindir.)',
    source: 'Onaylı açık JSON API (site.api.espn.com tur.1, API anahtarsız).',
    sourceKind: 'api',
    prompt: `[Tuttuğum Takım] için Süper Lig fikstürünü ve son maç skorunu gösteren bir ana ekran widget'ı yap.
Onaylı web kaynağı olarak site.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard JSON akışını kullansın.
Varsayılan görünümde sıradaki maçın rakibini, gününü ve İstanbul saatini göstersin; widget'a dokununca son oynanan maçın skorunu göstersin.
Günde iki kez (09:00 ve 23:00 İstanbul saati) yenilensin; dakika dakika canlı skor takibi yapmasın.
Tasarım: Koyu saha yeşili kart, beyaz takım isimleri ve sarı-yeşil skor etiketi.`,
  },
  {
    id: 24,
    num: '24',
    section: 'C',
    title: 'Tarifeli Vapur / Banliyö Saatleri + Canlı Trafik Kısayolu',
    videoFile: '24_vapur_ulasim_kisayolu.mp4',
    videoUrl: '/video/claude-widgets/24_vapur_ulasim_kisayolu.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Sabit sefer saatlerine göre sıradaki 3 kalkışa kalan dakikayı yerel hesaplar; anlık trafik için tek tık harita kısayolu açar.',
    source: 'Bağlantısız yerel tarife + harita kısayolu.',
    sourceKind: 'local',
    prompt: `[Kadıköy - Karaköy] hattının sabit hafta içi sefer saatlerini yerel olarak tutan bir ana ekran widget'ı yap.
Saat listem: [07:45, 08:00, 08:15, 08:30, 17:45, 18:00, 18:15, 18:30, 18:45, 19:00].
Cihaz saatine göre sıradaki 3 seferi ve ilk sefere kaç dakika kaldığını anlık hesaplayıp göstersin.
Altta "Canlı Trafik Haritasını Aç" düğmesi olsun; dokununca tarayıcıda Google Maps trafik görünümünü açsın.
Harici API bağlama, tamamen yerel çalışsın. Tasarım: Deniz mavisi kart, parlak beyaz saatler ve sarı geri sayım vurgusu.`,
  },
  {
    id: 25,
    num: '25',
    section: 'C',
    title: 'Aylık Fatura Son Ödeme Günleri',
    videoFile: '25_aylik_faturalar.mp4',
    videoUrl: '/video/claude-widgets/25_aylik_faturalar.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Kira, elektrik, su, doğalgaz ve internet son ödeme günlerini takip eder; son 3 güne giren faturayı kırmızıyla öne çıkarır.',
    source: 'Bağlantısız yerel (banka bağlantısı gerektirmez).',
    sourceKind: 'local',
    prompt: `Aylık ev faturalarımın son ödeme günlerini takip eden bir ana ekran widget'ı yap.
Başlangıç listem: [Ev Kirası - ayın 1'i, Elektrik - ayın 23'ü, Doğalgaz & Su - ayın 29'u, İnternet - ayın 15'i].
Her faturanın yanında son ödeme tarihine kaç gün kaldığını göstersin; son 3 güne giren faturayı kırmızı noktayla öne çıkarsın.
Bir faturaya dokununca o ay için "Ödendi" olarak işaretlesin, tekrar dokununca geri alsın. Her ayın 1'inde (İstanbul saati) tüm faturaları yeni ay için sıfırlasın.
Tasarım: Koyu antrasit zemin, ödenenler için yeşil, yaklaşanlar için kırmızı-sarı vurgu.`,
  },
  {
    id: 26,
    num: '26',
    section: 'C',
    title: 'Çocuğun Haftalık Ders Programı ve Çanta Kontrolü',
    videoFile: '26_okul_ders_programi.mp4',
    videoUrl: '/video/claude-widgets/26_okul_ders_programi.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: "Saat 18:00'den sonra otomatik yarının ders programına geçer ve eşofman / resim çantası gibi özel gün malzemelerini tikletir.",
    source: 'Bağlantısız yerel.',
    sourceKind: 'local',
    prompt: `Çocuğumun haftalık okul ders programını ve akşam çanta hazırlık notlarını gösteren bir ana ekran widget'ı yap.
Hafta içi saat 18:00'e kadar bugünün derslerini, 18:00'den sonra otomatik olarak yarının derslerini göstersin; hafta sonu Pazartesi programını göstersin.
Ders listesi: [Pazartesi: Türkçe, Matematik, Hayat Bilgisi, Müzik | Salı: Matematik, Fen Bilimleri, İngilizce, Beden Eğitimi | Çarşamba: Türkçe, Fen, Sosyal, Görsel Sanatlar | Perşembe: Matematik, İngilizce, Türkçe, Kodlama | Cuma: Fen, Sosyal, Türkçe, Beden Eğitimi].
Beden eğitimi gününde "Eşofman + Spor Ayakkabı", görsel sanatlar gününde "Resim Çantası" şeklinde tiklenebilir çanta kontrol satırı ekle.
Tasarım: Sıcak okul defteri kremi zemin, amber vurgular ve büyük okunaklı ders kutuları.`,
  },
  {
    id: 27,
    num: '27',
    section: 'C',
    title: 'Günlük Çay ve Kahve Kafein Sayacı',
    videoFile: '27_cay_kahve_sayaci.mp4',
    videoUrl: '/video/claude-widgets/27_cay_kahve_sayaci.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Günlük çay ve kahve sınırını iki sütunda sayar, saat 17:00 sonrası uyku dostu kafein uyarısı verir.',
    source: 'Bağlantısız yerel.',
    sourceKind: 'local',
    prompt: `Günlük içtiğim çay ve kahveyi ayrı ayrı sayan bir ana ekran widget'ı yap.
Günlük üst sınır [6 bardak çay] ve [2 fincan kahve] olsun. İki sütunda sayaç, ilerleme çubuğu ve "+1 Bardak Çay" / "+1 Fincan Kahve" düğmeleri bulunsun; yanında küçük geri al düğmesi olsun.
Saat 17:00'den sonra (İstanbul saati) alt kısımda "Saat 17:00 geçti: Sonraki kafein uykunu geciktirebilir" uyarısı görünsün.
Gece 00:00'da otomatik sıfırlansın. Tasarım: Sıcak çay demi ve kahve tonlarında koyu kart, turuncu-altın düğmeler.`,
  },
  {
    id: 28,
    num: '28',
    section: 'C',
    title: 'Evcil Hayvan Aşı, Parazit ve Bakım Takvimi',
    videoFile: '28_evcil_hayvan_asi.mp4',
    videoUrl: '/video/claude-widgets/28_evcil_hayvan_asi.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'İç/dış parazit ve karma aşı geri sayımıyla birlikte günlük mama/su ve tüy tarama onaylarını tek kartta toplar.',
    source: 'Bağlantısız yerel.',
    sourceKind: 'local',
    prompt: `Evcil hayvanım [Tarçın] için aşı, parazit ve günlük bakım takvimi widget'ı yap.
Üstte sonraki iç/dış parazit uygulamasına ([26 Aralık]) ve karma aşıya ([1 Şubat]) kalan günleri göstersin; 7 günden az kalan hatırlatmayı kehribar çerçeveyle vurgulasın.
Altta "Mama & Su Taze" ve "Tüy Tarama" için günlük tiklenebilir iki bakım düğmesi olsun (gece yarısı sıfırlansın).
Tasarım: Sıcak toprak beji zemin, adaçayı yeşili onay kutuları ve temiz okunaklı rakamlar.`,
  },
  {
    id: 29,
    num: '29',
    section: 'C',
    title: 'Ev Bitkileri Sulama Takibi',
    videoFile: '29_bitki_sulama.mp4',
    videoUrl: '/video/claude-widgets/29_bitki_sulama.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Her bitkinin kendi sulama periyoduna göre nem çubuğunu azaltır, sulama günü gelen bitkiyi en üste taşır.',
    source: 'Bağlantısız yerel.',
    sourceKind: 'local',
    prompt: `Evdeki bitkilerimin sulama günlerini takip eden bir ana ekran widget'ı yap.
Bitkilerim ve sulama aralıkları: [Fesleğen - 2 günde bir, Deve Tabanı (Monstera) - 5 günde bir, Orkide - 7 günde bir].
Her bitkinin yanında kalan su seviyesini gösteren ince bir çubuk, sonraki sulamaya kalan gün ve "Suladım" düğmesi olsun.
"Suladım"a dokununca o bitkinin sayacını tam süreye döndürüp su çubuğunu doldursun; sulama günü gelen bitkiyi en üste taşısın.
Her sabah 08:00'de (İstanbul saati) kalan günleri 1 eksiltsin. Tasarım: Koyu botanik orman yeşili kart, canlı yeşil ve açık mavi su çubukları.`,
  },
  {
    id: 30,
    num: '30',
    section: 'C',
    title: 'Aile ve Yakınların Doğum Günleri',
    videoFile: '30_aile_dogum_gunleri.mp4',
    videoUrl: '/video/claude-widgets/30_aile_dogum_gunleri.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Yaklaşan en yakın 3 doğum gününü yaş ve kalan günle sıralar, son 7 günde hediye alma tiki çıkarır.',
    source: 'Bağlantısız yerel.',
    sourceKind: 'local',
    prompt: `Aile ve yakın arkadaşlarımın yaklaşan doğum günlerini gösteren bir ana ekran widget'ı yap.
Başlangıç listem: [Annem - 25 Aralık, Ece - 9 Ocak (1998), Kerem - 28 Ocak (1995), Babam - 14 Mart].
Tarihe en yakın 3 kişiyi kalan gün sayısı ve gireceği yaşla (doğum yılı girildiyse) sıralasın.
Doğum gününe 7 gün veya daha az kalan kişi için yanında "Hediye Al" onay düğmesi çıksın; dokununca "Alındı" olarak işaretlesin.
Her gece 00:00'da (İstanbul saati) kalan günü güncellesin. Tasarım: Sıcak pastel mercan-krem kart, koyu bordo başlıklar.`,
  },
  {
    id: 31,
    num: '31',
    section: 'C',
    title: '"Bu Akşam Ne Pişirsem?" Günlük Ev Yemeği Önerisi',
    videoFile: '31_ne_pisirsem.mp4',
    videoUrl: '/video/claude-widgets/31_ne_pisirsem.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: "Her gün saat 15:00'te son 7 günü tekrar etmeden çorba + ana yemek + yan lezzet önerir, istenirse tek tıkla değiştirir.",
    source: 'Günde 1 kez Claude önerisi (kota dostu).',
    sourceKind: 'hybrid',
    prompt: `Her gün saat 15:00'te (İstanbul saati) bu akşam için pratik bir Türk ev yemeği menüsü (1 çorba + 1 ana yemek + 1 yan lezzet) öneren ana ekran widget'ı yap.
Her kartta yemeğin adını ve tahmini hazırlama süresini göstersin.
Son 7 günde önerdiği ana yemeği tekrar etmesin; beğenmezsem diye sağ üstte "Menüyü Değiştir" düğmesi bulunsun.
[Varsa mutfak tercihin: örn. "Kırmızı et haftada en fazla 2 kez olsun, 45 dakikayı geçmesin"].
Günde yalnızca 1 kez otomatik yenilensin (kota dostu). Tasarım: Sıcak mutfak kremi ve terrakota turuncusu kartlar.`,
  },

  // ======================== BÖLÜM D (32 - 36) ========================
  {
    id: 32,
    num: '32',
    section: 'D',
    title: 'Havalimanı Kalkış Panosu Gün Planı (Split-Flap)',
    videoFile: '32_havalimani_gun_plani.mp4',
    videoUrl: '/video/claude-widgets/32_havalimani_gun_plani.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Günlük toplantı ve blokları nostaljik havalimanı kalkış panosu görünümünde ("KALKTI", "BİNİŞTE", "ZAMANINDA") gösterir.',
    source: 'Bağlantısız yerel veya tek bağlı takvim (Google Calendar / Apple Takvim).',
    sourceKind: 'hybrid',
    prompt: `Bugünkü programımı eski havalimanı kalkış panosu (split-flap) tasarımında gösteren bir ana ekran widget'ı yap.
[Takvim bağlıysa: Google Takvim'imdeki bugünkü sıradaki 3 etkinliği çeksin | Bağlantısız istiyorsan: Elle girdiğim 3 günlük bloğu göstersin].
Her satırda sol tarafta 24 saat biçiminde başlangıç saati, ortada büyük harflerle kısa etkinlik adı, sağda durum etiketi bulunsun: geçmiş olanlar "KALKTI", şu an süren veya 15 dakika kalanlar "BİNİŞTE", sıradakiler "ZAMANINDA".
Tasarım: Mat siyah pano zemini, keskin monospace sarı-beyaz harfler ve yeşil/sarı durum rozetleri.`,
  },
  {
    id: 33,
    num: '33',
    section: 'D',
    title: 'Sosyal Pil (Social Battery) Göstergesi',
    videoFile: '33_sosyal_pil.mp4',
    videoUrl: '/video/claude-widgets/33_sosyal_pil.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Gün içindeki sosyal enerjini toplantı ve kahve molalarına göre büyük bir pil grafiği ve esprili durum notuyla gösterir.',
    source: 'Bağlantısız yerel.',
    sourceKind: 'local',
    prompt: `Gün içindeki sosyal enerjimi büyük bir pil grafiğiyle gösteren esprili bir ana ekran widget'ı yap.
Her sabah 08:00'de (İstanbul saati) pil %100 dolu başlasın.
Altta "-25% Toplantı Bitti" ve "+25% Kahve Molası" düğmeleri olsun; dokundukça pil yüzdesi ve doluluk çubuğu anlık değişsin.
Pil seviyesine göre üstte tek satırlık kısa bir yorum çıksın (%75-100: "Enerji tam, sahnedeyim", %50: "2 toplantı bitti, durum dengeli", %25: "Sessiz mod zamanı", %0: "Şarj kablosu ve sessizlik lazım").
Tasarım: Koyu mor-siyah modern kart, yeşilden sarıya ve kırmızıya dönen büyük pil çubuğu.`,
  },
  {
    id: 34,
    num: '34',
    section: 'D',
    title: 'Günlük Tamamlanan İşler Fişi',
    videoFile: '34_gun_fisi.mp4',
    videoUrl: '/video/claude-widgets/34_gun_fisi.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Gün içinde bitirdiğin işleri saat damgalı bir market/kasa fişi gibi alt alta dizer, akşam günün özetini verir.',
    source: 'Bağlantısız yerel (Android yazmalı).',
    sourceKind: 'local',
    prompt: `Bugün bitirdiğim işleri eski tip market/kasa fişi görünümünde listeleyen bir ana ekran widget'ı yap.
Üstte "GÜN FİŞİ" başlığı ve günün tarihi, ortada bugün tamamladığım işler saat damgasıyla sıralansın, altta "TOPLAM: X İŞ TAMAM" özeti ve "+ İş Ekle" düğmesi bulunsun.
Android'de doğrudan widget içinden tek satır iş ekleyebileyim; iPhone'da "+ İş Ekle" hızlı odak işini saat damgasıyla eklesin veya sohbetten listeyi güncelleyeyim.
Her gece 00:00'da (İstanbul saati) yeni gün fişi açsın. Tasarım: Kağıt beyazı zemin, kesikli ayraç çizgileri ve daktilo/monospace siyah tipografi.`,
  },
  {
    id: 35,
    num: '35',
    section: 'D',
    title: '"Main Quest" Odak Sprinti ve Yan Görev Parkı',
    videoFile: '35_main_quest_odak.mp4',
    videoUrl: '/video/claude-widgets/35_main_quest_odak.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Günün tek ana görevini 4 adet 25 dakikalık bloğa böler, aklına takılan dağınık işleri "Yan Görev Parkı"na park eder.',
    source: 'Bağlantısız yerel.',
    sourceKind: 'local',
    prompt: `Günün en önemli tek işini ("Main Quest") ve 4 adet 25 dakikalık odak bloğunu takip eden bir ana ekran widget'ı yap.
Üstte bugünün ana görev başlığı ([Widget Rehberi & Web Yayını]) ve tamamlanan blok sayısı ("3 / 4 blok") görünsün.
Ortada yan yana 4 adet "25 dk" bloğu bulunsun; her blok bitince dokunarak yeşile çevireyim, tekrar dokununca geri alayım.
Altta "Yan Görev Parkı" satırı olsun; çalışırken aklıma gelen dağınık işleri ana görevden kopmadan buraya not düşeyim (Android'de doğrudan yazmalı, iOS'ta sohbetten eklemeli).
Tasarım: Koyu gece laciverti zemin, kehribar altın çerçeve ve yeşil tamamlandı blokları.`,
  },
  {
    id: 36,
    num: '36',
    section: 'D',
    title: 'Ana Ekranda Oynanan XOX Oyunu',
    videoFile: '36_xox_oyunu.mp4',
    videoUrl: '/video/claude-widgets/36_xox_oyunu.mp4',
    width: 720,
    height: 420,
    stageBg: '#0a0b10',
    stageTone: 'dark',
    purpose: 'Uygulama açmadan doğrudan telefon ana ekranında bilgisayara karşı (tamamen yerel kodla, sıfır kota) XOX oynatır.',
    source: 'Bağlantısız yerel (sıfır kota).',
    sourceKind: 'local',
    prompt: `Doğrudan telefon ana ekranında oynayabileceğim etkileşimli bir XOX (Tic-Tac-Toe) mini oyun widget'ı yap.
Solda 3x3 dokunmatik oyun tahtası, sağda sıra göstergesi ("Sıra sende"), toplam skor tablosu ("Sen vs AI") ve "Yeni Oyun Başlat" düğmesi bulunsun.
Ben X olarak boş bir kareye dokununca hamlemi yerleştirsin ve cihaz içi basit stratejiyle (Claude API çağırmadan, tamamen yerel kodla) karşı hamlesini (O) hemen yapsın.
Kazanan olunca kazanan 3'lüyü vurgulasın ve skoru 1 artırsın. Tasarım: Koyu modern oyun tahtası, mercan kırmızısı X ve parlak mavi O taşları.`,
  },
];

export const PROMPT_RULES: readonly string[] = [
  'Ne göstereceğini dar ve net söyle ("e-postalarım" yerine "yalnız cevap bekleyen 3 mail").',
  'Veri kaynağını açık yaz (bağlantısız yerel, tek bir bağlı uygulama veya onaylı web adresi).',
  'Yenileme saatini ve şehri belirt ("gece 00:00 İstanbul saati", "saatte bir").',
  'Dokununca ne olacağını söyle (+1 artırsın, tiklesin, geri alsın, haberi açsın).',
  'Küçük, orta ve büyük boyda ne görüneceğini ayır.',
  'Boş kaldığında veya veri gelmediğinde ne yazacağını ekle.',
];

export const LIMITS_AND_TIPS: readonly LimitOrTipItem[] = [
  {
    kind: 'limit',
    label: 'Kullanım limiti',
    text: 'Widget üretmek, düzenlemek ve arka plandaki her Claude yenilemesi plan limitinden yer (cihaz başına widget başına günde en fazla 30 Claude isteği). Bu sayfadaki 36 örneğin büyük çoğunluğu bağlantısız yerel çalıştığı için neredeyse hiç kota tüketmez.',
  },
  {
    kind: 'limit',
    label: '7 gün ve yenileme aralığı',
    text: 'Arka plan yenilemesi anlık değildir (15-60 dakikada bir çalışır). 7 gün boyunca Claude açılmazsa yenileme durur.',
  },
  {
    kind: 'limit',
    label: 'Kısıtlı bağlayıcılar',
    text: 'Sağlık, fitness ve finans/banka bağlayıcılarının çoğu beta aşamasında desteklenmez; widget sesli alarm veya telefon bildirimi gönderemez.',
  },
  {
    kind: 'limit',
    label: 'Paylaşım ve cihaz verisi',
    text: "Oluşturulan widget'lar şimdilik başkasıyla doğrudan paylaşılamıyor; yerel sayaç verileri cihazlar arasında eşitlenmiyor.",
  },
  {
    kind: 'tip',
    label: 'Pratik ipucu 1 (Silinen widget)',
    text: "Bağlantılı bir widget'ı ana ekrandan sildiysen, arka planda kota yemeye devam etmemesi için Claude içindeki zamanlanmış görevlerden (Scheduled) ilgili görevi de kapat.",
  },
  {
    kind: 'tip',
    label: 'Pratik ipucu 2 (iPhone Face ID)',
    text: 'Claude uygulaması Face ID kilidi altındaysa iPhone widget galerisinde görünmeyebilir; kilidi kapatınca listede çıkar.',
  },
  {
    kind: 'tip',
    label: 'Android vs iOS farkı',
    text: "Android widget'ları doğrudan yazı girişi (500 karaktere kadar) ve kaydırılabilir liste destekler ama konum okuyamaz (şehri prompta yaz). iOS konum okuyabilir ve StandBy/CarPlay destekler ama widget içi yazı girişi yoktur.",
  },
];
