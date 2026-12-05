import type { ArchetypeId, HabitWordId, ThemeId, WrappedLang } from './types';

export interface WrappedCopy {
  backHome: string;
  heroTitleClaude: string;
  heroTitleChatGPT: string;
  pageSubtitle: string;
  privacyBadge: string;
  platformChatGPT: string;
  platformClaude: string;
  claudeModeWeb: string;
  claudeModeCode: string;
  dropzoneTitleZip: string;
  dropzoneTitleFolder: string;
  dropzoneHintZip: string;
  dropzoneHintFolder: string;
  selectFileBtn: string;
  selectFolderBtn: string;
  tryDemoBtn: string;
  demoBadge: string;
  privacyConsentLabel: string;
  kvkkLinkText: string;
  kvkkConsentSuffix: string;
  kvkkModal: {
    title: string;
    subtitle: string;
    lastUpdated: string;
    closeBtn: string;
    acceptBtn: string;
    sections: Array<{ heading: string; body: string }>;
  };
  privacyConsentWarning: string;
  howToTitle: string;
  howToIntro: string;
  scrollHint: string;
  promptSection: {
    badge: string;
    titleClaude: string;
    titleChatGPT: string;
    descClaude: string;
    descChatGPT: string;
    chipsClaude: [string, string, string];
    chipsChatGPT: [string, string, string];
    copyBtn: string;
    copiedBtn: string;
    openClaude: string;
    openChatGPT: string;
    expandBtn: string;
    collapseBtn: string;
  };
  faqTitle: string;
  faqs: Array<{ q: string; a: string }>;
  stepsChatGPT: [string, string, string];
  stepsClaudeWeb: [string, string, string];
  stepsClaudeCode: [string, string, string];
  privacyBoxTitle: string;
  privacyBoxPoints: [string, string, string];
  manifestTitle: string;
  manifestDesc: string;
  manifestDownloadPrefix: string;
  manifestOptionalLabel: string;
  manifestNote: string;
  manifestDismiss: string;
  shareStoryPill: string;
  soundToggle: string;
  statusExtracting: string;
  statusReading: string;
  statusComputing: string;
  statusScanningJsonl: string;
  errWrongFile: string;
  errNoConversations: string;
  errEmptyYear: string;
  errInvalidJson: string;
  errNoJsonl: string;
  allYears: string;
  yearLabel: string;
  replayBtn: string;
  uploadAnotherBtn: string;
  prevSlide: string;
  nextSlide: string;
  weekdaysShort: [string, string, string, string, string, string, string];
  weekdaysFull: [string, string, string, string, string, string, string];
  monthsShort: [
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
    string,
  ];
  slides: {
    coverKicker: string;
    coverSince: string;
    coverDaysAgo: string;
    coverConversations: string;
    volumeKicker: string;
    volumeTitle: string;
    volumeUserMsgs: string;
    volumeAssistantMsgs: string;
    volumeWords: string;
    volumeGrowthUp: string;
    volumeGrowthDown: string;
    volumeGrowthFlat: string;
    rhythmKicker: string;
    rhythmTitle: string;
    rhythmActiveDays: string;
    rhythmStreak: string;
    rhythmStreakUnit: string;
    rhythmHeatmapLabel: string;
    clockKicker: string;
    clockTitle: string;
    clockHours: string;
    clockPeakDay: string;
    clockPeakHour: string;
    clockHourlyTitle: string;
    modelsKicker: string;
    modelsTitle: string;
    modelsCountUnit: string;
    foilPackTitleModel: string;
    foilPackStamp: string;
    foilPackFooter: string;
    foilPackHint: string;
    claudeExtrasKicker: string;
    claudeExtrasTitleCode: string;
    claudeExtrasTitleWeb: string;
    claudeArtifacts: string;
    claudeWebSearches: string;
    claudeProjects: string;
    claudeAttachments: string;
    claudeMemories: string;
    claudeToolCalls: string;
    claudeTokens: string;
    claudeApiCost: string;
    claudeTopTools: string;
    claudeTopLangs: string;
    claudeTopSkills: string;
    themesKicker: string;
    themesTitle: string;
    themesTapHint: string;
    themesPromptCount: string;
    politenessLabel: string;
    politenessDesc: string;
    politeCountLabel: string;
    quizKicker: string;
    quizTitle: string;
    quizSubtitle: string;
    quizCorrect: string;
    quizClose: string;
    quizRevealExactPrefix: string;
    quizRevealHourUnit: string;
    receiptsKicker: string;
    receiptsTitle: string;
    receiptsDeckHint: string;
    receiptsLongestPrompt: string;
    receiptsWordsUnit: string;
    receiptsPeakDayPrefix: string;
    receiptsPeakDaySuffix: string;
    receiptsLatestNight: string;
    receiptsNovelsLabel: string;
    receiptsNovelsUnit: string;
    receiptsRobotLabel: string;
    receiptsRobotSafe: string;
    receiptsRobotNeutral: string;
    receiptsRobotRisky: string;
    receiptsHabitsTitle: string;
    archetypeKicker: string;
    archetypeTitle: string;
    firstPromptLabel: string;
    longestChatLabel: string;
    shareKicker: string;
    shareTitle: string;
    shareSubtitle: string;
    shareThemeLabel: string;
    shareNamePlaceholder: string;
    shareFormatStory: string;
    shareFormatSquare: string;
    shareDownloadBtn: string;
    shareDownloadSquareBtn: string;
    shareSafeNote: string;
  };
  habits: Record<HabitWordId, string>;
  themes: Record<ThemeId, string>;
  archetypes: Record<
    ArchetypeId,
    {
      name: string;
      desc: string;
      badge: string;
      legend: string;
      traits: Array<{ letter: string; word: string }>;
    }
  >;
  shareCard: {
    personalityClaude: string;
    personalityChatGPT: string;
    topModelsCol: string;
    topToolsCol: string;
    topTopicsCol: string;
    hoursWith: string;
    promptsSent: string;
    activeDays: string;
    streak: string;
    tokens: string;
    topTopicLabel: string;
    daysUnit: string;
    allTime: string;
  };
}

export const WRAPPED_I18N: Record<WrappedLang, WrappedCopy> = {
  tr: {
    backHome: 'Ana sayfaya dön',
    heroTitleClaude: 'Claude 2026 Özetim',
    heroTitleChatGPT: 'ChatGPT 2026 Özetim',
    pageSubtitle: 'ChatGPT veya Claude sohbet geçmişini saniyeler içinde görsel bir özete dönüştür.',
    privacyBadge: '%100 Tarayıcıda İşlenir · Hiçbir Yere Kaydedilmez',
    platformChatGPT: 'ChatGPT',
    platformClaude: 'Claude',
    claudeModeWeb: 'Claude.ai Export',
    claudeModeCode: 'Claude Code Klasörü (.jsonl)',
    dropzoneTitleZip: 'İndirdiğin export dosyasını buraya bırak',
    dropzoneTitleFolder: '~/.claude/projects klasörünü veya .jsonl dosyalarını seç',
    dropzoneHintZip: 'Dosya adı veya uzantısı fark etmez (.zip, .json vb.). Yalnızca tarayıcı belleğinde işlenir.',
    dropzoneHintFolder: 'Mac/Linux: ~/.claude/projects · Windows: %USERPROFILE%\\.claude\\projects',
    selectFileBtn: 'Dosya Seç',
    selectFolderBtn: 'Klasör Seç',
    tryDemoBtn: 'Örnek Özeti Gör',
    demoBadge: 'Örnek Özet',
    privacyConsentLabel:
      'Sohbet verilerimin hiçbir sunucuya gönderilmediğini, hiçbir yerde kaydedilmediğini ve yalnızca bu tarayıcıda özet oluşturmak için işlendiğini bildiren ',
    kvkkLinkText: 'KVKK Aydınlatma Metni ve Gizlilik Beyanı',
    kvkkConsentSuffix: '’nı okudum ve anladım.',
    kvkkModal: {
      title: 'KVKK Aydınlatma Metni ve Gizlilik Beyanı',
      subtitle: '6698 Sayılı Kişisel Verilerin Korunması Kanunu Kapsamında Bilgilendirme',
      lastUpdated: 'Son güncelleme: Aralık 2026',
      closeBtn: 'Kapat',
      acceptBtn: 'Okudum, Anladım',
      sections: [
        {
          heading: '1. Site Sahibi ve İletişim',
          body: 'Bu web aracı Burak Öksüz (burakoksuz.online) tarafından ücretsiz olarak sunulmaktadır. Her türlü soru veya talebiniz için iletisim@burakoksuz.online adresi üzerinden iletişime geçebilirsiniz.',
        },
        {
          heading: '2. %100 Tarayıcı İçi (Yerel) İşleme Mimarisi',
          body: 'Yüklediğiniz sohbet dışa aktarma dosyaları (.zip, .json, .jsonl veya klasör) yalnızca kendi cihazınızdaki web tarayıcısının geçici belleğinde (RAM) ve tarayıcı içi Web Worker üzerinde okunur. İşlem tamamen istemci tarafında (client-side) gerçekleşir.',
        },
        {
          heading: '3. Sıfır Veri Toplama, Saklama ve Aktarım',
          body: 'Yüklediğiniz dosyalar, sohbet metinleri, prompt içerikleri veya hesaplanan istatistikler hiçbir sunucuya yüklenmez; tarafımızca indirilmez, kaydedilmez, yedeklenmez veya görüntülenmez. Araç içinde veritabanı, üçüncü parti analitik, reklam takipçisi, çerez (cookie), localStorage, sessionStorage veya IndexedDB kaydı bulunmaz. Yurt içi veya yurt dışı herhangi bir üçüncü tarafa veri aktarımı yapılmaz.',
        },
        {
          heading: '4. Otomatik Silinme',
          body: 'Seçtiğiniz dosya yalnızca ekrandaki istatistik slaytlarını oluşturmak için anlık olarak işlenir. Sayfayı yenilediğinizde, başka dosya yüklediğinizde veya tarayıcı sekmesini kapattığınızda bellekteki tüm veriler anında ve kalıcı olarak temizlenir.',
        },
        {
          heading: '5. Paylaşım Kartı Gizliliği',
          body: 'Son adımda oluşturabileceğiniz 1080×1920 veya 1080×1080 PNG paylaşım kartı yalnızca kendi cihazınızda çizilir. Sohbet içerikleriniz, prompt metinleriniz ve proje adlarınız paylaşım kartına kesinlikle eklenmez.',
        },
        {
          heading: '6. 6698 Sayılı KVKK Kapsamındaki Haklarınız',
          body: 'Tarafımızca herhangi bir kişisel veri toplanmadığı ve saklanmadığı için sunucularımızda tutulan bir kaydınız bulunmamaktadır. Yine de 6698 sayılı Kanun’un 11. maddesi kapsamındaki bilgi talepleriniz ve sorularınız için iletisim@burakoksuz.online adresine yazabilirsiniz.',
        },
        {
          heading: '7. Bağımsızlık Beyanı',
          body: 'Bu araç açık kaynaklı topluluk projelerinden esinlenerek hazırlanmış bağımsız bir uygulamadır; OpenAI, Anthropic veya Spotify ile resmi bir bağlantısı bulunmamaktadır.',
        },
      ],
    },
    privacyConsentWarning:
      'Dosya yüklemeden önce lütfen yukarıdaki gizlilik onay kutusunu işaretle.',
    howToTitle: 'Nasıl Yapılır?',
    howToIntro:
      'Verilerini resmi dışa aktarma aracından indirip buraya bırakman yeterli. Tüm hesaplama kendi cihazında yapılır.',
    scrollHint: 'Nasıl yapılır & Sıkça sorulan sorular',
    promptSection: {
      badge: 'Dosya Yüklemeden · Tek Tık Prompt',
      titleClaude: 'İstersen doğrudan Claude içinde oluştur',
      titleChatGPT: 'İstersen doğrudan ChatGPT içinde oluştur',
      descClaude:
        'Hiçbir dosya indirmeden, aşağıdaki promptu kopyalayıp doğrudan Claude’a yapıştır; hafızan ve sohbet geçmişinden senin için PNG indirilebilir bir Artifact kartı üretsin.',
      descChatGPT:
        'Hiçbir dosya indirmeden, aşağıdaki promptu kopyalayıp doğrudan ChatGPT’ye yapıştır; hafıza ve sohbet geçmişinden senin için 1080×1920 özet kartını çizsin.',
      chipsClaude: ['İnteraktif Artifact Kartı', '4 Spotify 2026 Paleti', 'PNG İndirme Butonu'],
      chipsChatGPT: ['Hafıza & Geçmiş Analizi', '1080×1920 PNG Kart', 'Kişilik & Fişler'],
      copyBtn: 'Promptu Kopyala',
      copiedBtn: 'Kopyalandı!',
      openClaude: 'Claude’da Aç',
      openChatGPT: 'ChatGPT’de Aç',
      expandBtn: 'Promptun tamamını gör',
      collapseBtn: 'Daralt',
    },
    faqTitle: 'Sıkça Sorulan Sorular',
    faqs: [
      {
        q: 'Bu araç OpenAI veya Anthropic tarafından mı geliştirildi?',
        a: 'Hayır. OpenAI, Anthropic veya Spotify ile resmi bir bağlantısı olmayan, tamamen açık kaynaklı ve topluluk odaklı bir araçtır.',
      },
      {
        q: 'Sohbetlerim herhangi bir sunucuya yükleniyor veya kaydediliyor mu?',
        a: 'Kesinlikle hayır. Yüklediğin dosya yalnızca kendi tarayıcının belleğinde (RAM) açılır ve işlenir. Hiçbir sunucuya gönderilmez, veritabanına, çerezlere veya localStorage’a kaydedilmez; sekmeyi kapattığın anda tamamen silinir.',
      },
      {
        q: 'Kullanmak ücretli mi veya hesap açmam gerekiyor mu?',
        a: 'Tamamen ücretsizdir ve herhangi bir kayıt ya da giriş gerektirmez.',
      },
      {
        q: 'Mobil uygulamadan (iOS / Android) veri dışa aktarabilir miyim?',
        a: 'Claude’da veri dışa aktarma işlemi yalnızca masaüstü tarayıcı (claude.ai) veya Claude Desktop üzerinden başlatılabilir; mobil uygulamalarda bu seçenek yer almaz. ChatGPT’de ise Ayarlar → Veri Kontrolleri bölümünden talep edebilirsin.',
      },
      {
        q: 'E-postama gelen indirme linki çalışmıyor veya süresi doldu, ne yapmalıyım?',
        a: 'Claude indirme bağlantıları güvenlik nedeniyle 24 saat içinde sona erer ve linke tıklarken aynı tarayıcıda claude.ai hesabına giriş yapmış olman gerekir. Süre dolduysa Ayarlar → Privacy üzerinden yeni bir dışa aktarma başlatabilirsin.',
      },
      {
        q: 'Hangi dosya türlerini yükleyebilirim? Dosya adı önemli mi?',
        a: 'Dosya adı veya uzantısı önemli değildir. Platformun sana verdiği .zip arşivini, .json dosyasını veya uzantısız manifest dosyasını doğrudan sürükleyip bırakabilirsin. Claude Code kullanıyorsan .claude/projects klasörünü de seçebilirsin.',
      },
      {
        q: 'Paylaşım kartında özel promptlarım görünür mü?',
        a: 'Hayır. İndireceğin 1080×1920 PNG paylaşım kartında sadece toplam mesaj, saat, seri, en çok kullanılan modeller ve kişilik arketipin yer alır; sohbet metinlerin ve proje isimlerin karta eklenmez.',
      },
    ],
    stepsChatGPT: [
      'ChatGPT’de Ayarlar → Veri Kontrolleri (Data Controls) bölümüne gir ve "Verileri Dışa Aktar"a tıkla.',
      'E-postana gelen dışa aktarma dosyasını bilgisayarına veya telefonuna indir.',
      'Yukarıdaki onay kutusunu işaretle ve indirdiğin dosyayı (adı veya uzantısı ne olursa olsun) buraya sürükle.',
    ],
    stepsClaudeWeb: [
      'claude.ai veya Claude Desktop’ta Settings → Privacy bölümüne gir ve "Export data"ya tıkla.',
      'Anthropic’in e-postana gönderdiği indirme bağlantısından dosyanı 24 saat içinde indir.',
      'Yukarıdaki onay kutusunu işaretle ve indirdiğin dosyayı (adı veya uzantısı ne olursa olsun) buraya bırak.',
    ],
    stepsClaudeCode: [
      'Bilgisayarında kullanıcı klasöründeki .claude/projects dizinine git.',
      'Gizli klasörleri görünür yap (Mac: Cmd+Shift+. · Win: Gizli öğeler) ve klasörü seç.',
      'Onay kutusunu işaretledikten sonra .jsonl oturumların yerel olarak taranır; araç ve token istatistiklerin çıkar.',
    ],
    privacyBoxTitle: 'Gizlilik ve Veri Güvenliği Garantisi',
    privacyBoxPoints: [
      'Sohbetlerin hiçbir sunucuya yüklenmez; ağ üzerinden hiçbir veri transferi yapılmaz.',
      'Verilerin veritabanına, çerezlere veya tarayıcı deposuna (localStorage) kaydedilmez.',
      'Yüklediğin dosya sadece slaytları oluşturmak için RAM’de işlenir; sekmeyi kapattığın anda tamamen silinir.',
    ],
    manifestTitle: 'Claude Manifest Dosyası Algılandı',
    manifestDesc:
      'Yüklediğin dosya sohbetlerinin kendisi değil, Anthropic’in indirme listesidir. Aşağıdaki butona tıklayarak asıl sohbet arşivini indir, ardından inen .zip dosyasını buraya sürükle.',
    manifestDownloadPrefix: 'Sohbet Dosyasını İndir',
    manifestOptionalLabel: 'İsteğe bağlı (projeler & hafıza için):',
    manifestNote: 'Not: Link 24 saat geçerlidir ve tarayıcında claude.ai oturumunun açık olması gerekir.',
    manifestDismiss: 'Kapat',
    shareStoryPill: 'Bu hikayeyi paylaş',
    soundToggle: 'Ses',
    statusExtracting: 'Arşiv açılıyor...',
    statusReading: 'Konuşmalar okunuyor...',
    statusComputing: 'İstatistikler hesaplanıyor...',
    statusScanningJsonl: 'Claude Code oturumları taranıyor...',
    errWrongFile: 'Dosya okunamadı. Lütfen geçerli bir sohbet dışa aktarma dosyası yükle.',
    errNoConversations:
      'Bu dosyada sohbet geçmişi bulunamadı. İndirdiğin arşiv veya JSON dosyasının doğru platforma ait olduğundan emin ol.',
    errEmptyYear: 'Seçilen yıl için mesaj bulunamadı. Yukarıdan başka bir yıl seçebilirsin.',
    errInvalidJson: 'JSON dosyası okunamadı. Dosya bozuk veya beklenen formatta değil.',
    errNoJsonl: 'Seçilen klasörde geçerli Claude Code .jsonl oturumu bulunamadı.',
    allYears: 'Tüm Zamanlar',
    yearLabel: 'Yıl',
    replayBtn: 'Baştan İzle',
    uploadAnotherBtn: 'Başka Dosya Yükle',
    prevSlide: 'Önceki',
    nextSlide: 'Sonraki',
    weekdaysShort: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
    weekdaysFull: ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'],
    monthsShort: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
    slides: {
      coverKicker: 'YILLIK SOHBET ÖZETİN',
      coverSince: 'İlk sohbet',
      coverDaysAgo: 'gün önce başladı',
      coverConversations: 'toplam sohbet',
      volumeKicker: 'HACİM & BÜYÜME',
      volumeTitle: 'Mesajların konuştu',
      volumeUserMsgs: 'Senin mesajların',
      volumeAssistantMsgs: 'Asistan yanıtları',
      volumeWords: 'yazılan kelime',
      volumeGrowthUp: 'geçen yıla göre artış',
      volumeGrowthDown: 'geçen yıla göre değişim',
      volumeGrowthFlat: 'istikrarlı tempo',
      rhythmKicker: 'DÜZEN & SERİ',
      rhythmTitle: 'Ritmini hiç bozmadın',
      rhythmActiveDays: 'aktif gün',
      rhythmStreak: 'en uzun seri',
      rhythmStreakUnit: 'gün üst üste',
      rhythmHeatmapLabel: 'Günlük aktivite yoğunluğu',
      clockKicker: 'ZAMAN & SAAT',
      clockTitle: 'En verimli saatlerin',
      clockHours: 'tahmini aktif saat',
      clockPeakDay: 'En yoğun gün',
      clockPeakHour: 'Zirve saat',
      clockHourlyTitle: '24 Saatlik Dağılım',
      modelsKicker: 'FAVORİ MODELLER',
      modelsTitle: 'En çok güvendiğin modeller',
      modelsCountUnit: 'mesaj',
      foilPackTitleModel: 'En Çok Kullandığın Modeller',
      foilPackStamp: '2026 ÖZETİ',
      foilPackFooter: 'MODEL KARTLARI',
      foilPackHint: 'Yırtarak açmak için dokun · *hışır hışır*',
      claudeExtrasKicker: 'CLAUDE GÜÇ KULLANIMI',
      claudeExtrasTitleCode: 'Claude Code & Araç Kutun',
      claudeExtrasTitleWeb: 'Artifacts, Projeler & Hafıza',
      claudeArtifacts: 'Artifact',
      claudeWebSearches: 'Web Araması',
      claudeProjects: 'Proje',
      claudeAttachments: 'Ek Dosya',
      claudeMemories: 'Hafıza Kaydı',
      claudeToolCalls: 'Araç Çağrısı',
      claudeTokens: 'Toplam Token',
      claudeApiCost: 'Tahmini API Değeri',
      claudeTopTools: 'En Çok Kullanılan Araçlar',
      claudeTopLangs: 'En Çok Dokunulan Diller',
      claudeTopSkills: 'Komutlar & Skill’ler',
      themesKicker: 'KONULAR & NEZAKET',
      themesTitle: 'En çok konuştuğun alanlar',
      themesTapHint: 'Detayı görmek için satıra dokun',
      themesPromptCount: 'mesaj',
      politenessLabel: 'Nezaket Skoru',
      politenessDesc: 'Sohbetlerde "lütfen / teşekkür" kullanım oranı',
      politeCountLabel: 'nazik ifade',
      quizKicker: 'MİNİ TAHMİN',
      quizTitle: 'Sence bu yıl kaç saat sohbet ettin?',
      quizSubtitle: 'Gerçeği görmeden önce tahminini seç.',
      quizCorrect: 'Tam isabet!',
      quizClose: 'Yaklaştın!',
      quizRevealExactPrefix: 'Tam tamına',
      quizRevealHourUnit: 'saat!',
      receiptsKicker: 'FİŞLER & DETAYLAR',
      receiptsTitle: 'Satır aralarında neler oldu?',
      receiptsDeckHint: 'Sonraki kart için dokun',
      receiptsLongestPrompt: 'En uzun tek mesajın',
      receiptsWordsUnit: 'kelime',
      receiptsPeakDayPrefix: 'En yoğun günün:',
      receiptsPeakDaySuffix: 'mesaj!',
      receiptsLatestNight: 'En geç mesaj',
      receiptsNovelsLabel: 'Yazılan hacim',
      receiptsNovelsUnit: 'roman ederinde',
      receiptsRobotLabel: 'Robot İsyanı Durumu',
      receiptsRobotSafe: 'İlk kurtarılacaklardansın',
      receiptsRobotNeutral: 'Dengeli ve ölçülü',
      receiptsRobotRisky: 'Biraz daha "lütfen" iyi olur',
      receiptsHabitsTitle: 'En sık kullandığın ifadeler',
      archetypeKicker: 'SOHBET KİŞİLİĞİN',
      archetypeTitle: 'Senin arketipin',
      firstPromptLabel: 'Yılın ilk mesajı',
      longestChatLabel: 'En uzun sohbet',
      shareKicker: 'PAYLAŞIM KARTI',
      shareTitle: 'Özetini indir ve paylaş',
      shareSubtitle: 'Özel promptların ve proje isimlerin gizlenir — güvenle paylaşabilirsin.',
      shareThemeLabel: 'Kart Rengi',
      shareNamePlaceholder: 'Adın veya @kullaniciadi (isteğe bağlı)',
      shareFormatStory: '9:16 Story',
      shareFormatSquare: '1:1 Kare',
      shareDownloadBtn: '1080×1920 PNG İndir',
      shareDownloadSquareBtn: '1080×1080 PNG İndir',
      shareSafeNote: 'Gizlilik: Prompt metinleri ve proje adları karta eklenmez.',
    },
    habits: {
      urgent: 'acil / hemen',
      short: 'kısaca / özetle',
      error: 'hata / çalışmıyor',
      retry: 'olmadı / tekrar',
      thanks: 'teşekkür / sağ ol',
    },
    themes: {
      coding: 'Kodlama & Yazılım',
      writing: 'Yazı & İçerik',
      learning: 'Öğrenme & Araştırma',
      brainstorming: 'Fikir & Strateji',
      data: 'Veri & Analiz',
      business: 'İş & Kariyer',
      creative: 'Tasarım & Görsel',
      daily: 'Günlük Yaşam',
    },
    archetypes: {
      midnight_architect: {
        name: 'Gece Mimarı',
        desc: 'En parlak fikirlerin herkes uyurken geliyor. Geç saatlerde derin odakla üretiyorsun.',
        badge: 'GECE KUŞU',
        legend: 'G GECE KUŞU  ·  D DERİN ODAK  ·  Ü ÜRETİCİ',
        traits: [
          { letter: 'G', word: 'Gece Kuşu' },
          { letter: 'D', word: 'Derin Odak' },
          { letter: 'Ü', word: 'Üretici' },
        ],
      },
      polite_strategist: {
        name: 'Nazik Stratejist',
        desc: 'Etkileşimlerinde kibarlığını koruyor, net hedeflerle adım adım sonuca ulaşıyorsun.',
        badge: 'NEZAKET USTASI',
        legend: 'N NEZAKET  ·  S STRATEJİ  ·  N NET HEDEF',
        traits: [
          { letter: 'N', word: 'Nezaket' },
          { letter: 'S', word: 'Strateji' },
          { letter: 'H', word: 'Hedef Odaklı' },
        ],
      },
      code_alchemist: {
        name: 'Kod Simyacısı',
        desc: 'Hata ayıklama, mimari ve otomasyon senin oyun alanın. Terminal ve editör hiç soğumuyor.',
        badge: 'ÜRETİCİ',
        legend: 'K KODLAMA  ·  M MİMARİ  ·  O OTOMASYON',
        traits: [
          { letter: 'K', word: 'Kodlama' },
          { letter: 'M', word: 'Mimari' },
          { letter: 'O', word: 'Otomasyon' },
        ],
      },
      curious_polymath: {
        name: 'Meraklı Kaşif',
        desc: 'Tek bir alana sığmıyorsun; bilimden tasarıma her konuyu sorgulayıp öğreniyorsun.',
        badge: 'ÇOK YÖNLÜ',
        legend: 'M MERAK  ·  K KEŞİF  ·  Ç ÇOK YÖNLÜ',
        traits: [
          { letter: 'M', word: 'Merak' },
          { letter: 'K', word: 'Keşif' },
          { letter: 'Ç', word: 'Çok Yönlü' },
        ],
      },
      sprint_operator: {
        name: 'Sprint Operatörü',
        desc: 'Seri üretiyorsun, istikrarlısın ve sohbetleri günlük iş akışının kalbine koymuşsun.',
        badge: 'İSTİKRAR',
        legend: 'S SERİ  ·  İ İSTİKRAR  ·  H HIZ',
        traits: [
          { letter: 'S', word: 'Seri' },
          { letter: 'İ', word: 'İstikrar' },
          { letter: 'H', word: 'Hız' },
        ],
      },
      deep_researcher: {
        name: 'Derin Araştırmacı',
        desc: 'Uzun soluklu sohbetler, detaylı analizler ve kapsamlı okumalarla derine iniyorsun.',
        badge: 'ANALİTİK',
        legend: 'A ANALİZ  ·  D DERİNLİK  ·  A ARAŞTIRMA',
        traits: [
          { letter: 'A', word: 'Analiz' },
          { letter: 'D', word: 'Derinlik' },
          { letter: 'R', word: 'Araştırma' },
        ],
      },
    },
    shareCard: {
      personalityClaude: 'CLAUDE KİŞİLİĞİM',
      personalityChatGPT: 'CHATGPT KİŞİLİĞİM',
      topModelsCol: 'FAVORİ MODELLER',
      topToolsCol: 'FAVORİ ARAÇLAR',
      topTopicsCol: 'ÖNE ÇIKAN KONULAR',
      hoursWith: 'SAAT',
      promptsSent: 'GÖNDERİLEN MESAJ',
      activeDays: 'AKTİF GÜN',
      streak: 'EN UZUN SERİ',
      tokens: 'TOPLAM TOKEN',
      topTopicLabel: 'EN YOĞUN ALAN',
      daysUnit: 'gün',
      allTime: 'TÜM ZAMANLAR',
    },
  },
  en: {
    backHome: 'Back to home',
    heroTitleClaude: 'Claude 2026 Wrapped',
    heroTitleChatGPT: 'ChatGPT 2026 Wrapped',
    pageSubtitle: 'Turn your ChatGPT or Claude history into a visual story in seconds.',
    privacyBadge: '100% Browser-Only · Never Saved Anywhere',
    platformChatGPT: 'ChatGPT',
    platformClaude: 'Claude',
    claudeModeWeb: 'Claude.ai Export',
    claudeModeCode: 'Claude Code Folder (.jsonl)',
    dropzoneTitleZip: 'Drop your downloaded export file here',
    dropzoneTitleFolder: 'Select your ~/.claude/projects folder or .jsonl files',
    dropzoneHintZip: 'Any filename or format (.zip, .json, etc.) works. Processed strictly in browser memory.',
    dropzoneHintFolder: 'Mac/Linux: ~/.claude/projects · Windows: %USERPROFILE%\\.claude\\projects',
    selectFileBtn: 'Choose File',
    selectFolderBtn: 'Choose Folder',
    tryDemoBtn: 'Preview Sample',
    demoBadge: 'Sample Preview',
    privacyConsentLabel:
      'I have read and understood the ',
    kvkkLinkText: 'KVKK Privacy & Local Processing Notice',
    kvkkConsentSuffix:
      ' confirming that my chat data is never uploaded or stored anywhere and is processed solely in my browser.',
    kvkkModal: {
      title: 'KVKK Privacy & Local Processing Notice',
      subtitle: 'Information Notice Pursuant to Turkish Law No. 6698 (KVKK)',
      lastUpdated: 'Last updated: December 2026',
      closeBtn: 'Close',
      acceptBtn: 'I Have Read & Understood',
      sections: [
        {
          heading: '1. Site Owner & Contact',
          body: 'This tool is provided free of charge by Burak Öksüz (burakoksuz.online). For any questions or requests, you can reach out at iletisim@burakoksuz.online.',
        },
        {
          heading: '2. 100% Browser-Only (Local) Processing',
          body: 'The chat export files you select (.zip, .json, .jsonl, or folder) are read strictly inside your own web browser’s temporary memory (RAM) via a local Web Worker. All parsing and computation happen exclusively on your device.',
        },
        {
          heading: '3. Zero Collection, Storage, or Transfer',
          body: 'Your files, chat messages, prompts, and computed metrics are never uploaded to any server, never downloaded by us, and never logged or viewed. This tool uses no backend database, no third-party analytics, no tracking cookies, and no localStorage, sessionStorage, or IndexedDB persistence. Zero data is transferred domestically or abroad.',
        },
        {
          heading: '4. Immediate Erasure',
          body: 'Your selected file is processed transiently in RAM solely to render the slides on your screen. Refreshing the page, uploading another file, or closing the browser tab immediately clears all data from memory.',
        },
        {
          heading: '5. Share Card Privacy',
          body: 'The optional 1080×1920 or 1080×1080 PNG share card is rendered locally on your device. Private prompts, conversation text, and project names are never included on the generated image.',
        },
        {
          heading: '6. Your Rights Under Law No. 6698 (KVKK Art. 11)',
          body: 'Because we do not collect or store any personal data on any server, no personal records are held by us. For any inquiries under Article 11 of KVKK, please contact iletisim@burakoksuz.online.',
        },
        {
          heading: '7. Independence Disclaimer',
          body: 'This is an independent open-source-inspired tool and is not officially affiliated with OpenAI, Anthropic, or Spotify.',
        },
      ],
    },
    privacyConsentWarning: 'Please check the privacy confirmation box above before uploading.',
    howToTitle: 'How It Works',
    howToIntro:
      'Download your official data export and drop it here. All calculations run locally on your own device.',
    scrollHint: 'How it works & FAQ',
    promptSection: {
      badge: 'No Upload Needed · 1-Click Prompt',
      titleClaude: 'Or generate it directly inside Claude',
      titleChatGPT: 'Or generate it directly inside ChatGPT',
      descClaude:
        'Skip exporting files: copy this prompt and paste it straight into Claude to generate an interactive HTML Artifact card with a 1080×1920 PNG download button.',
      descChatGPT:
        'Skip exporting files: copy this prompt and paste it straight into ChatGPT to generate your 1080×1920 summary card from Memory and chat history.',
      chipsClaude: ['Interactive Artifact Card', '4 Spotify 2026 Palettes', 'PNG Download Button'],
      chipsChatGPT: ['Memory & History Scan', '1080×1920 PNG Card', 'Archetype & Receipts'],
      copyBtn: 'Copy Prompt',
      copiedBtn: 'Copied!',
      openClaude: 'Open Claude',
      openChatGPT: 'Open ChatGPT',
      expandBtn: 'Show full prompt',
      collapseBtn: 'Collapse',
    },
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        q: 'Is this officially built by OpenAI or Anthropic?',
        a: 'No. This is an independent, community-built tool and is not affiliated with OpenAI, Anthropic, or Spotify.',
      },
      {
        q: 'Are my conversations uploaded or stored anywhere?',
        a: 'Never. Your file is parsed strictly inside your browser memory (RAM). Zero data is sent over the network, and nothing is saved to any server, database, cookie, or localStorage. Closing the tab wipes everything.',
      },
      {
        q: 'Is it free to use?',
        a: 'Yes, 100% free with no sign-up or account required.',
      },
      {
        q: 'Can I export my data from the mobile app?',
        a: 'On Claude, data exports must be requested from the web (claude.ai) or Claude Desktop app—mobile apps do not include the export option. On ChatGPT, use Settings → Data Controls.',
      },
      {
        q: 'My download link expired or says "You must be signed in". What should I do?',
        a: 'Claude export links expire after 24 hours for security, and you must be signed into claude.ai in the same browser when opening the link. If it expired, simply request a fresh export from Settings → Privacy.',
      },
      {
        q: 'Which file formats are supported? Does the filename matter?',
        a: 'Filename and extension do not matter. You can drop the .zip archive, a .json file, or even an extensionless export/manifest file directly. For Claude Code, you can also select your .claude/projects folder.',
      },
      {
        q: 'Do my private prompts appear on the share card?',
        a: 'No. The 1080×1920 PNG share card only shows aggregate numbers (messages, hours, active days, top models, and archetype). Your prompt text and project names are never included.',
      },
    ],
    stepsChatGPT: [
      'Open ChatGPT → Settings → Data Controls and click "Export data".',
      'Download the export file sent to your email.',
      'Check the privacy confirmation box above and drop your downloaded file here (any filename works).',
    ],
    stepsClaudeWeb: [
      'Open claude.ai or Claude Desktop → Settings → Privacy and click "Export data".',
      'Download your export from the email link sent by Anthropic within 24 hours.',
      'Check the privacy confirmation box above and drop your downloaded file here (any filename works).',
    ],
    stepsClaudeCode: [
      'Locate the .claude/projects directory inside your user home folder.',
      'Toggle hidden files (Mac: Cmd+Shift+. · Win: Show hidden items) and pick the folder.',
      'After checking the confirmation box, your .jsonl transcripts are scanned locally for tools and token stats.',
    ],
    privacyBoxTitle: 'Privacy & Zero-Storage Guarantee',
    privacyBoxPoints: [
      'Your chats are never uploaded to any server; zero network requests are made with your file.',
      'Nothing is saved to any database, cookie, or browser storage (localStorage).',
      'Your file is processed solely in RAM to render the slides and is wiped as soon as you close the tab.',
    ],
    manifestTitle: 'Claude Manifest File Detected',
    manifestDesc:
      'This file is Anthropic’s export index rather than the chats themselves. Click below to download your conversation archive, then drop the downloaded .zip file here.',
    manifestDownloadPrefix: 'Download Conversations',
    manifestOptionalLabel: 'Optional (for projects & memories):',
    manifestNote: 'Note: Links expire after 24 hours and require being signed in to claude.ai in this browser.',
    manifestDismiss: 'Dismiss',
    shareStoryPill: 'Share this story',
    soundToggle: 'Sound',
    statusExtracting: 'Extracting archive...',
    statusReading: 'Reading conversations...',
    statusComputing: 'Computing your stats...',
    statusScanningJsonl: 'Scanning Claude Code transcripts...',
    errWrongFile: 'Could not read this file. Please upload a valid chat export file.',
    errNoConversations:
      'No conversation history found in this file. Make sure you uploaded the export file for the selected platform.',
    errEmptyYear: 'No messages found for this year. Try picking another year above.',
    errInvalidJson: 'Could not parse JSON. The file may be corrupted or unexpected.',
    errNoJsonl: 'No valid Claude Code .jsonl sessions were found in the selected folder.',
    allYears: 'All Time',
    yearLabel: 'Year',
    replayBtn: 'Replay',
    uploadAnotherBtn: 'Upload Another File',
    prevSlide: 'Previous',
    nextSlide: 'Next',
    weekdaysShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    weekdaysFull: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    slides: {
      coverKicker: 'YOUR YEAR IN REVIEW',
      coverSince: 'First chat',
      coverDaysAgo: 'days ago',
      coverConversations: 'total chats',
      volumeKicker: 'VOLUME & GROWTH',
      volumeTitle: 'Your messages added up',
      volumeUserMsgs: 'Your prompts',
      volumeAssistantMsgs: 'Replies',
      volumeWords: 'words written',
      volumeGrowthUp: 'vs previous year',
      volumeGrowthDown: 'vs previous year',
      volumeGrowthFlat: 'steady pace',
      rhythmKicker: 'CONSISTENCY & STREAK',
      rhythmTitle: 'You kept the momentum',
      rhythmActiveDays: 'active days',
      rhythmStreak: 'longest streak',
      rhythmStreakUnit: 'days in a row',
      rhythmHeatmapLabel: 'Daily activity intensity',
      clockKicker: 'TIME & RHYTHM',
      clockTitle: 'When you lock in',
      clockHours: 'estimated active hours',
      clockPeakDay: 'Peak day',
      clockPeakHour: 'Peak hour',
      clockHourlyTitle: '24-Hour Distribution',
      modelsKicker: 'TOP MODELS',
      modelsTitle: 'Models you relied on most',
      modelsCountUnit: 'msgs',
      foilPackTitleModel: 'Your Most-Used Models',
      foilPackStamp: '2026 WRAPPED',
      foilPackFooter: 'MODEL CARDS',
      foilPackHint: 'Tap to tear open · *crinkle*',
      claudeExtrasKicker: 'CLAUDE POWER USAGE',
      claudeExtrasTitleCode: 'Claude Code & Toolbox',
      claudeExtrasTitleWeb: 'Artifacts, Projects & Memories',
      claudeArtifacts: 'Artifacts',
      claudeWebSearches: 'Web Searches',
      claudeProjects: 'Projects',
      claudeAttachments: 'Attachments',
      claudeMemories: 'Memories',
      claudeToolCalls: 'Tool Calls',
      claudeTokens: 'Total Tokens',
      claudeApiCost: 'Est. API Value',
      claudeTopTools: 'Top Tools',
      claudeTopLangs: 'Top Languages',
      claudeTopSkills: 'Commands & Skills',
      themesKicker: 'TOPICS & POLITENESS',
      themesTitle: 'Topics you explored most',
      themesTapHint: 'Tap any row to explore',
      themesPromptCount: 'prompts',
      politenessLabel: 'Politeness Score',
      politenessDesc: 'Share of prompts with please / thank you',
      politeCountLabel: 'polite prompts',
      quizKicker: 'QUICK GUESS',
      quizTitle: 'How many hours did you spend chatting?',
      quizSubtitle: 'Pick your guess before the reveal.',
      quizCorrect: 'Spot on!',
      quizClose: 'Close!',
      quizRevealExactPrefix: 'Exactly',
      quizRevealHourUnit: 'hours!',
      receiptsKicker: 'THE RECEIPTS',
      receiptsTitle: 'Between the lines',
      receiptsDeckHint: 'Tap card to flip',
      receiptsLongestPrompt: 'Longest single prompt',
      receiptsWordsUnit: 'words',
      receiptsPeakDayPrefix: 'Busiest day:',
      receiptsPeakDaySuffix: 'messages!',
      receiptsLatestNight: 'Latest prompt',
      receiptsNovelsLabel: 'Words written',
      receiptsNovelsUnit: 'novels worth',
      receiptsRobotLabel: 'Robot Uprising Status',
      receiptsRobotSafe: 'First to be spared',
      receiptsRobotNeutral: 'Polite enough',
      receiptsRobotRisky: 'Try saying please more',
      receiptsHabitsTitle: 'Your most-used phrases',
      archetypeKicker: 'YOUR PERSONALITY',
      archetypeTitle: 'Your archetype',
      firstPromptLabel: 'First prompt of the year',
      longestChatLabel: 'Longest conversation',
      shareKicker: 'SHARE CARD',
      shareTitle: 'Save & share your wrap',
      shareSubtitle: 'Private prompts and project names are omitted — safe to post.',
      shareThemeLabel: 'Card Theme',
      shareNamePlaceholder: 'Your name or @handle (optional)',
      shareFormatStory: '9:16 Story',
      shareFormatSquare: '1:1 Square',
      shareDownloadBtn: 'Download 1080×1920 PNG',
      shareDownloadSquareBtn: 'Download 1080×1080 PNG',
      shareSafeNote: 'Privacy: Prompts and project names are excluded from the card.',
    },
    habits: {
      urgent: 'urgent / asap',
      short: 'briefly / tl;dr',
      error: 'error / broken',
      retry: 'try again / wrong',
      thanks: 'thanks / thank you',
    },
    themes: {
      coding: 'Coding & Engineering',
      writing: 'Writing & Content',
      learning: 'Learning & Research',
      brainstorming: 'Strategy & Ideas',
      data: 'Data & Analytics',
      business: 'Business & Career',
      creative: 'Design & Creative',
      daily: 'Everyday Life',
    },
    archetypes: {
      midnight_architect: {
        name: 'Midnight Architect',
        desc: 'Your best ideas arrive after dark. You build and think deeply in late-night sessions.',
        badge: 'NIGHT OWL',
        legend: 'N NIGHT OWL  ·  D DEEP FOCUS  ·  B BUILDER',
        traits: [
          { letter: 'N', word: 'Night Owl' },
          { letter: 'D', word: 'Deep Focus' },
          { letter: 'B', word: 'Builder' },
        ],
      },
      polite_strategist: {
        name: 'Polite Strategist',
        desc: 'Graceful even with machines — structured prompts, clear goals, and high manners.',
        badge: 'MANNERS FIRST',
        legend: 'M MANNERS  ·  S STRATEGY  ·  C CLARITY',
        traits: [
          { letter: 'M', word: 'Manners' },
          { letter: 'S', word: 'Strategy' },
          { letter: 'C', word: 'Clarity' },
        ],
      },
      code_alchemist: {
        name: 'Code Alchemist',
        desc: 'Debugging, architecture, and automation are your playground. Your terminal never cools.',
        badge: 'BUILDER',
        legend: 'C CODING  ·  A ARCHITECTURE  ·  S SYSTEMS',
        traits: [
          { letter: 'C', word: 'Coding' },
          { letter: 'A', word: 'Architecture' },
          { letter: 'S', word: 'Systems' },
        ],
      },
      curious_polymath: {
        name: 'Curious Polymath',
        desc: 'No single topic holds you back — you explore across science, design, and strategy.',
        badge: 'POLYMATH',
        legend: 'C CURIOSITY  ·  E EXPLORATION  ·  B BREADTH',
        traits: [
          { letter: 'C', word: 'Curiosity' },
          { letter: 'E', word: 'Exploration' },
          { letter: 'B', word: 'Breadth' },
        ],
      },
      sprint_operator: {
        name: 'Sprint Operator',
        desc: 'High consistency and daily streaks — woven directly into your everyday workflow.',
        badge: 'CONSISTENT',
        legend: 'S STREAKS  ·  C CONSISTENCY  ·  F FLOW',
        traits: [
          { letter: 'S', word: 'Streaks' },
          { letter: 'C', word: 'Consistency' },
          { letter: 'F', word: 'Flow' },
        ],
      },
      deep_researcher: {
        name: 'Deep Researcher',
        desc: 'Long-form threads, thorough analyses, and patient deep dives define your style.',
        badge: 'ANALYTICAL',
        legend: 'A ANALYSIS  ·  D DEPTH  ·  R RESEARCH',
        traits: [
          { letter: 'A', word: 'Analysis' },
          { letter: 'D', word: 'Depth' },
          { letter: 'R', word: 'Research' },
        ],
      },
    },
    shareCard: {
      personalityClaude: 'MY CLAUDE PERSONALITY',
      personalityChatGPT: 'MY CHATGPT PERSONALITY',
      topModelsCol: 'TOP MODELS',
      topToolsCol: 'TOP TOOLS',
      topTopicsCol: 'TOP TOPICS',
      hoursWith: 'HOURS WITH',
      promptsSent: 'PROMPTS SENT',
      activeDays: 'DAYS ACTIVE',
      streak: 'BEST STREAK',
      tokens: 'TOTAL TOKENS',
      topTopicLabel: 'TOP GENRE',
      daysUnit: 'days',
      allTime: 'ALL TIME',
    },
  },
};
