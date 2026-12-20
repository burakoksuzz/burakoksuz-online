import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  FolderArchive,
  Layers,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { SITE_PROFILE } from './siteData';
import './ig-yt-skill.css';

interface IgYtSkillPageProps {
  onBackHome: () => void;
}

const ZIP_URL = '/downloads/ig-yt-agent-skill-turkce-paket.zip';
const ZIP_FILENAME = 'ig-yt-agent-skill-turkce-paket.zip';
const IG_REPO_URL = 'https://github.com/Jakeschincariol/instagram-agent-skill';
const YT_REPO_URL = 'https://github.com/Jakeschincariol/youtube-agent-skill';
const INSTAGRAM_REELS_URL = 'https://www.instagram.com/reel/DhLnWF3RYU_/';

function InstagramBrandLogo({ size = 20 }: { size?: number }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `ig-grad-${uid}`;
  const glowId = `ig-glow-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="igyt-brand-svg"
    >
      <defs>
        <linearGradient id={gradId} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEDB37" />
          <stop offset="28%" stopColor="#F46F30" />
          <stop offset="56%" stopColor="#D62976" />
          <stop offset="82%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>
        <radialGradient id={glowId} cx="0.28" cy="0.95" r="0.85">
          <stop offset="0%" stopColor="#FFDD55" />
          <stop offset="38%" stopColor="#FF543E" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#C837AB" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="1" y="1" width="22" height="22" rx="6" fill={`url(#${gradId})`} />
      <rect x="1" y="1" width="22" height="22" rx="6" fill={`url(#${glowId})`} />
      <rect
        x="5.6"
        y="5.6"
        width="12.8"
        height="12.8"
        rx="3.7"
        stroke="#FFFFFF"
        strokeWidth="1.9"
      />
      <circle cx="12" cy="12" r="3.1" stroke="#FFFFFF" strokeWidth="1.9" />
      <circle cx="15.7" cy="8.3" r="1.05" fill="#FFFFFF" />
    </svg>
  );
}

function YouTubeBrandLogo({ size = 22 }: { size?: number }) {
  const height = Math.round((size * 16) / 22);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 28 20"
      fill="none"
      aria-hidden="true"
      className="igyt-brand-svg"
    >
      <path
        d="M27.42 3.12a3.52 3.52 0 0 0-2.48-2.49C22.75 0 14 0 14 0S5.25 0 3.06.63A3.52 3.52 0 0 0 .58 3.12C0 5.32 0 10 0 10s0 4.68.58 6.88a3.52 3.52 0 0 0 2.48 2.49C5.25 20 14 20 14 20s8.75 0 10.94-.63a3.52 3.52 0 0 0 2.48-2.49C28 14.68 28 10 28 10s0-4.68-.58-6.88Z"
        fill="#FF0000"
      />
      <path d="M11.2 14.28 18.48 10 11.2 5.72v8.56Z" fill="#FFFFFF" />
    </svg>
  );
}

const IG_MODULES = [
  { name: 'ig-reel', desc: 'Reels senaryosu, ritim (beats.py) ve kanca puanlama (hookscore.py)' },
  { name: 'ig-caption', desc: 'Caption yazımı ve 125 karakter önizleme / SEO denetimi (caption.py)' },
  { name: 'ig-carousel', desc: 'Kaydırmalı gönderi (carousel) slayt kurgusu' },
  { name: 'ig-story', desc: 'Günlük hikâye akışı ve etkileşim serileri' },
  { name: 'ig-plan', desc: 'Haftalık / aylık içerik takvimi' },
  { name: 'ig-viral', desc: 'Niş içi viral format analizi (swipe.py)' },
  { name: 'ig-human', desc: 'Yapay zekâ izlerini tespit etme (detect.py, humanize.py)' },
  { name: 'ig-dm', desc: 'DM otomasyon ve dönüşüm metinleri' },
  { name: 'ig-comment', desc: 'Yorum tetikleyici ve etkileşim kurgusu' },
  { name: 'ig-reply', desc: 'Yorumlara hızlı ve tutarlı yanıt taslakları' },
  { name: 'ig-repurpose', desc: 'Tek fikri Reels, Carousel ve Story formatlarına bölme' },
  { name: 'ig-profile', desc: 'Biyografi, vitrin ve profil dönüşüm denetimi' },
  { name: 'ig-audit', desc: 'Hesap performansı ve içerik boşluğu analizi' },
];

const YT_MODULES = [
  { name: 'yt-package', desc: 'Başlık + kapak (thumbnail) ikilisini birlikte puanlama (title.py)' },
  { name: 'yt-script', desc: 'Uzun video senaryosu ve kanca puanlama (hookscore.py)' },
  { name: 'yt-shorts', desc: 'Uzun videodan dikey Shorts kesitleri çıkarma' },
  { name: 'yt-chapters', desc: 'Zaman damgalı bölüm (chapter) üretimi (chapters.py)' },
  { name: 'yt-edit', desc: 'Transkriptten sessizlik ve kurgu kesim listesi çıkarma (deadair.py)' },
  { name: 'yt-retention', desc: 'İzleyici düşüş (retention) analizi (retention.py)' },
  { name: 'yt-seo', desc: 'Arama odaklı başlık, açıklama ve etiket optimizasyonu' },
  { name: 'yt-plan', desc: 'Kanal yayın planı ve seri kurgusu' },
  { name: 'yt-viral', desc: 'Rakip ve viral video yapısı analizi (swipe.py)' },
  { name: 'yt-comment', desc: 'Sabitlenecek yorum ve topluluk etkileşimi' },
  { name: 'yt-audit', desc: 'Kanal genel sağlık ve büyüme denetimi' },
];

const GIT_CLONE_CMD = `git clone https://github.com/Jakeschincariol/instagram-agent-skill.git
git clone https://github.com/Jakeschincariol/youtube-agent-skill.git`;

const WINDOWS_INSTALL_CMD = `# Claude Code için ".claude\\skills", Codex / Antigravity için ".agents\\skills"
$hedef = ".agents\\skills"
New-Item -ItemType Directory -Force -Path $hedef | Out-Null
Copy-Item -Recurse -Force "instagram-agent-skill\\skills\\ig-*" $hedef
Copy-Item -Recurse -Force "youtube-agent-skill\\skills\\yt-*" $hedef`;

const UNIX_INSTALL_CMD = `HEDEF=".agents/skills"   # Claude Code için ".claude/skills"
mkdir -p "$HEDEF"
cp -r instagram-agent-skill/skills/ig-* "$HEDEF/"
cp -r youtube-agent-skill/skills/yt-* "$HEDEF/"`;

const FOLDER_TREE = `proje-klasorun/
├── .agents/skills/              (Claude Code için .claude/skills/)
│   ├── ig-reel/
│   ├── ig-caption/
│   ├── ... (diğer ig-* ve yt-* klasörleri)
│   └── turkce-dogal/
│       └── SKILL.md             # 1) İki geçişli + 4 kapılı protokol
├── config/
│   └── turkce_klise.json        # 2) 40 Türkçe klişe + yapı uyarısı + görünmez karakter sözlüğü
├── scripts/
│   └── turkce_kapi.py           # 3) 4 deterministik Python kapısı (stdlib, sıfır bağımlılık)
└── AGENTS.md                    (Claude Code için CLAUDE.md)`;

const TURKCE_DOGAL_SKILL_MD = `---
name: turkce-dogal
description: Instagram ve YouTube ajanlarının ürettiği Türkçe senaryo, kanca, başlık, caption, yorum ve DM metinlerini doğal konuşma diline çevirir; çeviri kokusunu, AI klişelerini, uzun tireyi, görünmez karakterleri ve uydurma rakamları 4 deterministik Python kapısıyla temizler.
---

# turkce-dogal (İki Geçişli Doğal Türkçe ve 4 Kapılı Doğrulama)

Bu skill, \`ig-*\` ve \`yt-*\` modüllerinden çıkan tüm Türkçe metinleri (senaryo, seslendirme metni, başlık, caption, story ve DM metinleri) **iki geçiş (\`teşhis -> yeniden yazım\`) + 4 deterministik Python kapısı** ile temizler.

## 1. Geçiş - Teşhis (Önce Hemen Yazma, Ölç)

\`\`\`powershell
python scripts/turkce_kapi.py dosya.txt --preset seslendirme
\`\`\`
*(Caption için \`--preset caption\`, metin/karusel için \`--preset post\` kullan.)*

Bu komut şunları deterministik olarak kontrol eder:
1. **Yasaklı/Klişe Tarama:** \`config/turkce_klise.json\` (Reels/YouTube klişeleri) + Türkçe AI kalıpları (\`sert\` = \`KALDI\`, \`yumuşak\` = uyarı).
2. **Biçim ve Sızıntı:** Uzun tire, kıvrık tırnak, görünmez Unicode karakterler, çözümlenmemiş \`{{...}}\` / \`[LİNK]\` yer tutucular, gizli model atıfları, \`"işte düzenlenmiş..."\` gibi meta girişler ve dil kayması.
3. **Ritim Raporu (Yalnız Bilgi Amaçlı):** Cümle sayısı ve ortalama kelimeyi raporlar; **Türkçe yapısı gereği uzun cümleleri zorla kesmez ve bundan dolayı \`KALDI\` vermez.**
4. \`--temizle\` parametresi eklenirse görünmez karakterler ve tipografi hataları temizlenip \`.temiz.txt\` üretilir; kelime değişikliğini her zaman ajan yapar.

## 2. Geçiş - Gözle ve İki Geçişli Düzeltme

- **Doğal Uzun-Kısa Cümle Dengesi (Önemli):** Türkçe sondan eklemeli ve bağlaçlı bir dildir; cümleleri X postu gibi zorla 6-7 kelimeye parçalama. Yalnız gerçekten nefes tıkayan, iç içe 3 yan cümlecikli veya çeviri kokan karmaşık yapıları sadeleştir.
- **Kesinlik ve Kip Kilidi:** Türkçedeki \`-miş\` (aktarım), \`-di\` (kesin olgu), \`-ebilir\` (olasılık) ve \`-dır\` (genel geçerlilik) eklerini sırf daha iddialı dursun diye birbirinin yerine koyma.
- **Bilgi ve Rakam Kilidi:** Girdideki sayı, yüzde, tarih, özel isim, alıntı ve URL aynen kalır. Girdide olmayan yeni rakam, örnek veya istatistik eklenmez; bilinmiyorsa \`{{kaynak gerekli}}\` bırakılır.
- **Cümle Silme Testi:** Bir cümleyi silince bilgi, açıklık veya bağlam eksilmiyorsa sil. Aynı fikri "girişte vaat -> ortada açıklama -> sonda özet/aforizma" diye üç kez tekrar etme.
- **Çeviri Kokusu ve Hitap:** "Bu, X'in Y olduğu anlamına gelir" yerine "Yani X, Y". Edilgen ve \`-makta/-mekte\` yığınlarını kır. Hitap baştan sona tutarlı olsun (varsayılan: samimi \`"sen"\`).
- **Halk Dili Dengesi ve Emoji:** Argo yok ama "efendim" resmiyeti de yok; işini bilen bir arkadaşına anlatır gibi. Caption'da en fazla 2 emoji, satır başı emoji listesi yok.

## 3. Kapı Doğrulaması (Yeniden Yazım Sonrası - Maks. 3 Deneme)

Yeniden yazım bittiğinde kaynak metinle karşılaştırarak 4 kapının tamamını çalıştır:

\`\`\`powershell
python scripts/turkce_kapi.py cikti.txt --kaynak girdi.txt --preset seslendirme
\`\`\`

- **Kilit kontrolü:** 0 eksik kilit (sayı, yüzde, tarih, özel isim, alıntı, URL).
- **Sapma ve yeni rakam kontrolü:** Girdide olmayan 0 yeni sayı.
- **Yasak ve biçim kontrolü:** 0 sert hata.
- Herhangi bir kapı \`KALDI\` verirse nedeni not alıp düzelt ve tekrar çalıştır (en fazla 3 tur; 3. turda da kalırsa \`GEÇTİ\` deme, neyin kaldığını açıkça raporla).

## 4. Sesli Okuma Testi (Seslendirme ve Reels/Shorts Senaryoları)

Seslendirme metinlerini mikrofona okuyormuş gibi kafanda seslendir: vurgusu kayan, art arda üç ünsüzle biten veya iki anlamlı okunabilen cümleyi düzelt. Yabancı araç/terim adlarında gerekiyorsa parantez içi okunuş ipucu bırak.`;

const TURKCE_KLISE_JSON = `{
  "_not": "Türkçe metinlerde AI/çeviri kokusu veren kalıplar. Kullandığın ve sevdiğin bir ifade varsa listeden çıkar. 'oneri' boşsa cümleyi yeniden kur.",
  "klise": [
    {"ifade": "günün sonunda", "oneri": "sonuçta"},
    {"ifade": "oyun değiştirici", "oneri": "işin rengini değiştiren"},
    {"ifade": "bir sonraki seviyeye", "oneri": ""},
    {"ifade": "derinlemesine dalalım", "oneri": "yakından bakalım"},
    {"ifade": "hadi dalalım", "oneri": ""},
    {"ifade": "hadi başlayalım", "oneri": ""},
    {"ifade": "şunu belirtmek gerekir ki", "oneri": ""},
    {"ifade": "unutmamak gerekir ki", "oneri": ""},
    {"ifade": "önemle belirtmek isterim", "oneri": ""},
    {"ifade": "sonuç olarak", "oneri": ""},
    {"ifade": "özetle", "oneri": ""},
    {"ifade": "kesinlikle", "oneri": ""},
    {"ifade": "inanılmaz", "oneri": ""},
    {"ifade": "muazzam", "oneri": ""},
    {"ifade": "devrim niteliğinde", "oneri": ""},
    {"ifade": "çığır açan", "oneri": ""},
    {"ifade": "hayatınızı değiştirecek", "oneri": ""},
    {"ifade": "bu videoda", "oneri": ""},
    {"ifade": "bugünkü videoda", "oneri": ""},
    {"ifade": "merhaba arkadaşlar", "oneri": ""},
    {"ifade": "selam millet", "oneri": ""},
    {"ifade": "kaydırmayı bırak", "oneri": ""},
    {"ifade": "sonuna kadar izle", "oneri": ""},
    {"ifade": "takip etmeyi unutma", "oneri": ""},
    {"ifade": "beğenmeyi unutmayın", "oneri": ""},
    {"ifade": "ihtiyacı olan birini etiketle", "oneri": ""},
    {"ifade": "algoritma seviyor", "oneri": ""},
    {"ifade": "yolculuk", "oneri": "süreç"},
    {"ifade": "potansiyelini açığa çıkar", "oneri": ""},
    {"ifade": "kilidini aç", "oneri": ""},
    {"ifade": "bu sadece bir", "oneri": ""},
    {"ifade": "dünyasına hoş geldiniz", "oneri": ""},
    {"ifade": "sizin için ne anlama geliyor", "oneri": ""},
    {"ifade": "göz atalım", "oneri": "bakalım"},
    {"ifade": "kritik öneme sahip", "oneri": "çok önemli"},
    {"ifade": "bir dizi", "oneri": "birkaç"},
    {"ifade": "çeşitli", "oneri": ""},
    {"ifade": "sorunsuz bir şekilde", "oneri": "rahatça"},
    {"ifade": "etkili bir şekilde", "oneri": ""},
    {"ifade": "ilk başta", "oneri": "önce"}
  ],
  "yapi_uyarilari": [
    {"desen": "değil,? (aynı zamanda|tam tersine)", "aciklama": "'Sadece X değil, aynı zamanda Y' kalıbı. Tek sefer olur, sürekli olmaz."},
    {"desen": "—", "aciklama": "Uzun tire. Türkçe konuşma metninde virgül veya nokta kullan."},
    {"desen": "…", "aciklama": "Tek karakterli üç nokta. Üç ayrı nokta kullan."},
    {"desen": "[“”‘’]", "aciklama": "Kıvrık tırnak. Düz tırnak kullan."}
  ],
  "gorunmez_karakterler": ["\\u200b", "\\u200c", "\\u200d", "\\u2060", "\\ufeff", "\\u00ad", "\\u00a0", "\\u202f"]
}`;

const TURKCE_KAPI_USAGE = `# 1. Geçiş (Teşhis)
python scripts/turkce_kapi.py taslak.txt --preset seslendirme

# 2. Geçiş Sonrası Doğrulama (4 Kapı Tam Kontrol)
python scripts/turkce_kapi.py final.txt --kaynak taslak.txt --preset seslendirme

# Caption / Post Kontrolü + Otomatik Biçim Temizliği
python scripts/turkce_kapi.py caption.txt --preset caption --temizle`;

const AGENTS_RULE_MD = `## Türkçe İçerik ve 4 Kapılı Doğrulama Kuralı

\`ig-*\` veya \`yt-*\` skill'lerinden herhangi biriyle ürettiğin tüm Türkçe çıktıları
(kanca, senaryo, seslendirme metni, caption, başlık, DM, yorum) bana sunmadan önce
mutlaka \`turkce-dogal\` skill protokolünden geçir:

1. Önce \`python scripts/turkce_kapi.py <dosya> --preset <seslendirme|caption|post>\` ile teşhis al.
2. \`config/turkce_klise.json\` ve AI desenlerine takılan çeviri kokusunu, resmi \`-maktadır/-mektedir\`
   yığınlarını ve gereksiz tekrarları iki geçişli yaklaşımla doğal konuşma diline çevir.
3. Yeniden yazım sonrası \`python scripts/turkce_kapi.py <cikti> --kaynak <girdi> --preset <preset>\`
   komutuyla 4 kapıdan (0 eksik kilit, 0 uydurma rakam, 0 sert hata) geçir (maks. 3 tur).
4. Seslendirme metinlerinde sesli okuma testi uygula, yabancı terimlere gerekiyorsa parantez içi okunuş ipucu ekle.
5. Çıktıyı doğrudan paylaşma; son onay için taslak olarak sun.`;

const STARTER_PROMPTS = [
  {
    title: 'Reels Senaryosu',
    label: 'ig-reel + turkce-dogal',
    prompt:
      'ig-reel kullanarak [konu] hakkında 45 saniyelik bir Reels senaryosu yaz, sonra turkce-dogal protokolü ve turkce_kapi.py ile 4 kapıdan geçir.',
  },
  {
    title: 'YouTube Başlık + Kapak Testi',
    label: 'yt-package + title.py',
    prompt:
      'yt-package ile [video konusu] için 5 başlık + kapak ikilisi üret, title.py ile puanla ve turkce-dogal ile sadeleştir.',
  },
  {
    title: 'Haftalık İçerik Planı',
    label: 'ig-plan + turkce-dogal',
    prompt:
      'ig-plan kullanarak [niş] için haftalık 3 Reels + 2 Carousel planı çıkar, tüm başlık ve metinleri turkce-dogal kapısından geçir.',
  },
];

function CodeBlock({
  label,
  code,
  wrap = false,
}: {
  label: string;
  code: string;
  wrap?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef<HTMLElement | null>(null);

  const handleCopy = () => {
    const selectFallback = () => {
      if (!codeRef.current) return;
      const range = document.createRange();
      range.selectNodeContents(codeRef.current);
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(range);
      }
    };
    const done = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(code).then(done).catch(selectFallback);
    } else {
      selectFallback();
      try {
        if (document.execCommand('copy')) done();
      } catch {
        // selection stays active
      }
    }
  };

  return (
    <div className={`igyt-codebox${wrap ? ' igyt-codebox--wrap' : ''}`}>
      <div className="igyt-codebox-bar">
        <span className="igyt-codebox-lang">{label}</span>
        <button
          type="button"
          className={`igyt-copy-btn${copied ? ' is-copied' : ''}`}
          onClick={handleCopy}
          aria-label={`${label} kopyala`}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? 'Kopyalandı' : 'Kopyala'}</span>
        </button>
      </div>
      <pre>
        <code ref={codeRef}>{code}</code>
      </pre>
    </div>
  );
}

export default function IgYtSkillPage({ onBackHome }: IgYtSkillPageProps) {
  const [moduleTab, setModuleTab] = useState<'all' | 'ig' | 'yt'>('all');
  const [osTab, setOsTab] = useState<'windows' | 'unix'>('windows');
  const [copiedQuickPrompt, setCopiedQuickPrompt] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Instagram ve YouTube İçin 24 Uzman AI Skill (Türkçe Doğallık Altyapılı)';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copyQuickPrompt = () => {
    const text = 'Bunu bilgisayarıma kur';
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedQuickPrompt(true);
        window.setTimeout(() => setCopiedQuickPrompt(false), 1800);
      });
    }
  };

  return (
    <main key="ig-yt-skill-page" className="bento-shell bento-page-transition igyt-page">
      {/* Breadcrumb */}
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} /> Ana sayfaya dön
        </button>
        <span>/</span>
        <span className="bento-keyword-pill">#IG-YT SKILL</span>
      </div>

      {/* 1. BAŞLIK, GİRİŞ VE REELS ÖNİZLEME */}
      <div className="igyt-hero-split">
        <section className="bento-card igyt-hero" aria-labelledby="igyt-hero-title">
          <div className="igyt-hero-top">
            <div className="igyt-brand-pair" aria-label="YouTube ve Instagram">
              <span className="igyt-brand-chip">
                <YouTubeBrandLogo size={24} />
              </span>
              <span className="igyt-brand-chip">
                <InstagramBrandLogo size={20} />
              </span>
            </div>
            <span className="igyt-badge">
              <Sparkles size={13} /> 24 Açık Kaynak Modül · Türkçe Doğallık Altyapılı
            </span>
          </div>

          <h1 id="igyt-hero-title" className="igyt-hero-title">
            Instagram ve YouTube İçin 24 Uzman AI Skill (Türkçe Doğallık Altyapılı)
          </h1>
          <p className="igyt-hero-sub">
            Yabancıların kullandığı açık kaynak Instagram (13 modül) ve YouTube (11 modül) yapay zekâ paketlerini tek
            klasörle Claude Code, Codex ya da Antigravity'ye ekle; üstüne 2 geçişli ve 4 deterministik kapılı Türkçe
            doğallık altyapısını kur.
          </p>

          <div className="igyt-cta-row">
            <a className="bento-btn-primary igyt-cta-btn" href={ZIP_URL} download={ZIP_FILENAME}>
              <Download size={16} /> Tek Paketi İndir (.zip, 17,2 KB)
            </a>
            <button
              type="button"
              className="igyt-cta-btn igyt-btn-outline"
              onClick={() => scrollTo('igyt-moduller')}
            >
              24 Modülü İncele
            </button>
            <button
              type="button"
              className="igyt-cta-btn igyt-btn-outline"
              onClick={() => scrollTo('igyt-manuel')}
            >
              Manuel Kurulum
            </button>
          </div>

          <div className="igyt-repo-row">
            <a
              href={IG_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="igyt-repo-link"
            >
              <InstagramBrandLogo size={16} /> Instagram Agent Skill (13 modül) <ExternalLink size={12} />
            </a>
            <a
              href={YT_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="igyt-repo-link"
            >
              <YouTubeBrandLogo size={18} /> YouTube Agent Skill (11 modül) <ExternalLink size={12} />
            </a>
          </div>

          <div className="igyt-highlights-grid">
            <div className="igyt-highlight-item">
              <span className="igyt-highlight-icon igyt-highlight-icon--brand">
                <InstagramBrandLogo size={19} />
              </span>
              <div>
                <strong>13 Instagram modülü</strong>
                <code>ig-reel</code>, <code>ig-caption</code>, <code>ig-carousel</code>, <code>ig-plan</code> ve
                diğerleri.
              </div>
            </div>

            <div className="igyt-highlight-item">
              <span className="igyt-highlight-icon igyt-highlight-icon--brand">
                <YouTubeBrandLogo size={21} />
              </span>
              <div>
                <strong>11 YouTube modülü</strong>
                <code>yt-package</code>, <code>yt-script</code>, <code>yt-shorts</code>, <code>yt-retention</code> ve
                diğerleri.
              </div>
            </div>

            <div className="igyt-highlight-item">
              <span className="igyt-highlight-icon">
                <Layers size={15} />
              </span>
              <div>
                <strong>3 parçalı Türkçe doğallık altyapısı</strong>
                <code>turkce-dogal/SKILL.md</code> + <code>config/turkce_klise.json</code> +{' '}
                <code>scripts/turkce_kapi.py</code>.
              </div>
            </div>

            <div className="igyt-highlight-item">
              <span className="igyt-highlight-icon">
                <ShieldCheck size={15} />
              </span>
              <div>
                <strong>Yerel ve güvenli çalışma</strong>
                Hesaba bot girişi yok, şifre veya API token istemez; son onay her zaman sende kalır.
              </div>
            </div>
          </div>
        </section>

        <aside
          className="bento-card igyt-video-card"
          aria-label="Instagram ve YouTube Agent Skill Reels önizlemesi"
        >
          <a
            href={INSTAGRAM_REELS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="igyt-video-wrap igyt-video-link"
            aria-label="Videonun tamamını Instagram'da izle"
          >
            <video
              className="igyt-video-player"
              autoPlay
              muted
              playsInline
              preload="metadata"
              poster="/kapaklar/ig-yt-skill.jpg"
              src="/video/ig-yt-skill.mp4"
              onTimeUpdate={(e) => {
                if (e.currentTarget.currentTime >= 5) {
                  e.currentTarget.currentTime = 0;
                }
              }}
            />
            <span className="igyt-video-overlay">
              <span className="igyt-play-circle">
                <Play size={20} fill="currentColor" />
              </span>
              <span className="igyt-play-pill">
                Instagram&apos;da İzle <ExternalLink size={12} />
              </span>
            </span>
          </a>
        </aside>
      </div>

      {/* 2. TEK PAKETLE OTOMATİK KURULUM */}
      <section id="igyt-paket" className="igyt-section" aria-labelledby="igyt-paket-title">
        <div className="igyt-section-head">
          <span className="igyt-section-eyebrow">TEK PAKETLE OTOMATİK KURULUM</span>
          <h2 id="igyt-paket-title" className="igyt-section-title">
            Tek Paketi İndir, Yapay Zeka Aracına Ver, Kendisi Kursun
          </h2>
        </div>

        <article className="bento-card igyt-zip-card">
          <div>
            <p className="igyt-section-desc">
              <code>ig-yt-agent-skill-turkce-paket.zip</code> dosyasını indirip klasöre çıkar. İçindeki{' '}
              <code>KURULUM_REHBERI.md</code> dosyasını (veya tüm klasörü) Claude Code, Codex, Antigravity ya da
              Cursor sohbetine bırak ve <strong>"Bunu bilgisayarıma kur"</strong> de. Araç 24 açık kaynak modülü
              indirip pakette hazır gelen 3 parçalı Türkçe doğallık altyapısını (<code>turkce-dogal/SKILL.md</code>,{' '}
              <code>turkce_klise.json</code>, <code>turkce_kapi.py</code>) tek seferde otomatik kursun.
            </p>

            <div className="igyt-zip-steps">
              <div className="igyt-zip-step">
                <span className="igyt-step-num">1</span>
                <span>
                  <code>{ZIP_FILENAME}</code> dosyasını indirip bir klasöre çıkar.
                </span>
              </div>
              <div className="igyt-zip-step">
                <span className="igyt-step-num">2</span>
                <span>
                  <code>KURULUM_REHBERI.md</code> dosyasını veya tüm klasörü Claude Code, Codex, Antigravity ya da
                  Cursor sohbetine bırak.
                </span>
              </div>
              <div className="igyt-zip-step">
                <span className="igyt-step-num">3</span>
                <span>Sohbete aşağıdaki cümleyi yaz, kurulumu ve doğrulamayı araç kendisi yapsın.</span>
              </div>
            </div>

            <div className="igyt-inline-prompt">
              <span>"Bunu bilgisayarıma kur"</span>
              <button
                type="button"
                className={`igyt-copy-btn${copiedQuickPrompt ? ' is-copied' : ''}`}
                onClick={copyQuickPrompt}
              >
                {copiedQuickPrompt ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedQuickPrompt ? 'Kopyalandı' : 'Kopyala'}</span>
              </button>
            </div>
          </div>

          <div className="igyt-zip-box">
            <div className="igyt-zip-box-head">
              <span className="igyt-zip-filename">{ZIP_FILENAME}</span>
              <span className="igyt-zip-size">17,2 KB</span>
            </div>

            <ul className="igyt-zip-contents">
              <li>
                <FolderArchive size={14} />
                <code>KURULUM_REHBERI.md</code>
              </li>
              <li>
                <FileCode2 size={14} />
                <code>skills/turkce-dogal/SKILL.md</code>
              </li>
              <li>
                <FileCode2 size={14} />
                <code>config/turkce_klise.json</code>
              </li>
              <li>
                <Terminal size={14} />
                <code>scripts/turkce_kapi.py</code>
              </li>
            </ul>

            <a className="bento-btn-primary igyt-cta-btn" href={ZIP_URL} download={ZIP_FILENAME}>
              <Download size={16} /> Paketi İndir ({ZIP_FILENAME})
            </a>
          </div>
        </article>
      </section>

      {/* 3. ORİJİNAL PAKET TÜRKÇEDE NEDEN ROBOT GİBİ KALIYOR? */}
      <section id="igyt-test" className="igyt-section" aria-labelledby="igyt-test-title">
        <div className="igyt-section-head">
          <span className="igyt-section-eyebrow">GERÇEK TEST SONUCU</span>
          <h2 id="igyt-test-title" className="igyt-section-title">
            Orijinal Paket Türkçede Neden Robot Gibi Kalıyor?
          </h2>
        </div>

        <div className="igyt-compare-grid">
          <article className="bento-card igyt-compare-card">
            <span className="igyt-card-kicker igyt-card-kicker--ok">
              <CheckCircle2 size={13} /> Yapısal Araçlar Türkçede Çalışıyor
            </span>
            <h3 className="igyt-compare-title">İki açık kaynak paketin yapısal Python araçları sorunsuz</h3>
            <ul className="igyt-list">
              <li>
                <code>yt-package/title.py</code> başlık ve kapak tekrarını, <strong>60 karakter masaüstü</strong> ve{' '}
                <strong>40 karakter mobil</strong> kesimini Türkçede de doğru ölçer.
              </li>
              <li>
                <code>ig-caption/caption.py</code> ilk <strong>125 karakter önizleme</strong> kesimini ("... daha
                fazla") ve anahtar kelimeleri Türkçede de doğru kontrol eder.
              </li>
            </ul>
          </article>

          <article className="bento-card igyt-compare-card igyt-compare-card--warn">
            <span className="igyt-card-kicker igyt-card-kicker--warn">
              <AlertTriangle size={13} /> Dil Tarafındaki Kritik Açık
            </span>
            <h3 className="igyt-compare-title">
              <code>ig-human/detect.py</code> yalnızca İngilizce sözlüğü tarıyor
            </h3>
            <p className="igyt-section-desc" style={{ fontSize: 14.5 }}>
              "oyun değiştirici", "bir sonraki seviyeye", "devrim niteliğinde", "dönüştürmektedir" gibi robotik Türkçe
              cümleler verdiğimiz gerçek testte <code>detect.py</code> çeviri kokusunu yakalayamadı:
            </p>
            <div className="igyt-test-result-box">
              Test girdisi: "oyun değiştirici", "bir sonraki seviyeye", "devrim niteliğinde", "dönüştürmektedir"
              <br />
              detect.py sonucu: <strong>0 klişe (SLOP DENSITY: 100.0)</strong>
            </div>
          </article>
        </div>

        <div className="igyt-solution-bar">
          <strong>Çözüm:</strong> 24 modülün üstüne sadece "doğal yaz" prompt'u değil, 2 geçişli ve 4 deterministik
          Python kapılı gerçek Türkçe doğallık altyapısını kurmak.
        </div>
      </section>

      {/* 4. 24 UZMAN MODÜLÜN TAM LİSTESİ */}
      <section id="igyt-moduller" className="igyt-section" aria-labelledby="igyt-moduller-title">
        <div className="igyt-section-head">
          <span className="igyt-section-eyebrow">MODÜL HARİTASI</span>
          <h2 id="igyt-moduller-title" className="igyt-section-title">
            24 Uzman Modülün Tam Listesi
          </h2>
          <p className="igyt-section-desc">
            13 Instagram modülü (<code>ig-*</code>) ve 11 YouTube modülü (<code>yt-*</code>) tek klasörde birleşir.
          </p>
        </div>

        <div className="igyt-tabs-row" role="tablist" aria-label="Platform filtresi">
          <button
            type="button"
            role="tab"
            aria-selected={moduleTab === 'all'}
            className={`igyt-tab-btn${moduleTab === 'all' ? ' is-active' : ''}`}
            onClick={() => setModuleTab('all')}
          >
            Tümü (24)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={moduleTab === 'ig'}
            className={`igyt-tab-btn${moduleTab === 'ig' ? ' is-active' : ''}`}
            onClick={() => setModuleTab('ig')}
          >
            <InstagramBrandLogo size={15} /> Instagram (13)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={moduleTab === 'yt'}
            className={`igyt-tab-btn${moduleTab === 'yt' ? ' is-active' : ''}`}
            onClick={() => setModuleTab('yt')}
          >
            <YouTubeBrandLogo size={18} /> YouTube (11)
          </button>
        </div>

        {(moduleTab === 'all' || moduleTab === 'ig') && (
          <div className="igyt-module-group">
            <h3 className="igyt-module-group-title">
              <InstagramBrandLogo size={20} />
              13 Instagram Modülü (<code>ig-*</code>)
              <span className="igyt-count-pill">13 modül</span>
            </h3>
            <div className="igyt-modules-grid">
              {IG_MODULES.map((mod) => (
                <article key={mod.name} className="bento-card igyt-module-card">
                  <span className="igyt-module-name">{mod.name}</span>
                  <p className="igyt-module-desc">{mod.desc}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {(moduleTab === 'all' || moduleTab === 'yt') && (
          <div className="igyt-module-group">
            <h3 className="igyt-module-group-title">
              <YouTubeBrandLogo size={22} />
              11 YouTube Modülü (<code>yt-*</code>)
              <span className="igyt-count-pill">11 modül</span>
            </h3>
            <div className="igyt-modules-grid">
              {YT_MODULES.map((mod) => (
                <article key={mod.name} className="bento-card igyt-module-card">
                  <span className="igyt-module-name">{mod.name}</span>
                  <p className="igyt-module-desc">{mod.desc}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 5. TEK KLASÖRLE MANUEL KURULUM KOMUTLARI */}
      <section id="igyt-manuel" className="igyt-section" aria-labelledby="igyt-manuel-title">
        <div className="igyt-section-head">
          <span className="igyt-section-eyebrow">MANUEL KURULUM</span>
          <h2 id="igyt-manuel-title" className="igyt-section-title">
            Tek Klasörle Manuel Kurulum Komutları
          </h2>
          <p className="igyt-section-desc">
            Kurulumu terminalden kendin yapmak istersen önce iki açık kaynak repoyu indir, sonra tüm <code>ig-*</code>{' '}
            ve <code>yt-*</code> klasörlerini hedef <code>skills</code> dizinine kopyala.
          </p>
        </div>

        <article className="bento-card igyt-code-card">
          <div>
            <p className="igyt-section-desc" style={{ marginBottom: 8, fontWeight: 600, color: 'var(--ink)' }}>
              1. İki repoyu indir
            </p>
            <CodeBlock label="bash" code={GIT_CLONE_CMD} />
          </div>

          <div>
            <p className="igyt-section-desc" style={{ marginBottom: 10, fontWeight: 600, color: 'var(--ink)' }}>
              2. 24 modülü tek klasöre kopyala
            </p>
            <div className="igyt-tabs-row" role="tablist" aria-label="İşletim sistemi seçimi">
              <button
                type="button"
                role="tab"
                aria-selected={osTab === 'windows'}
                className={`igyt-tab-btn${osTab === 'windows' ? ' is-active' : ''}`}
                onClick={() => setOsTab('windows')}
              >
                Windows (PowerShell)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={osTab === 'unix'}
                className={`igyt-tab-btn${osTab === 'unix' ? ' is-active' : ''}`}
                onClick={() => setOsTab('unix')}
              >
                macOS / Linux
              </button>
            </div>
            {osTab === 'windows' ? (
              <CodeBlock label="powershell" code={WINDOWS_INSTALL_CMD} />
            ) : (
              <CodeBlock label="bash" code={UNIX_INSTALL_CMD} />
            )}
          </div>
        </article>
      </section>

      {/* 6. 3 PARÇALI TÜRKÇE DOĞALLIK ALTYAPISI */}
      <section id="igyt-turkce-altyapi" className="igyt-section" aria-labelledby="igyt-altyapi-title">
        <div className="igyt-section-head">
          <span className="igyt-section-eyebrow">DETERMİNİSTİK MİMARİ</span>
          <h2 id="igyt-altyapi-title" className="igyt-section-title">
            3 Parçalı Türkçe Doğallık Altyapısı
          </h2>
          <p className="igyt-section-desc">
            İngilizce <code>ig-human/detect.py</code> yerine kurduğumuz 3 parçalı deterministik sistem ve kök proje
            kuralı. Tüm dosyalar indirdiğin ZIP paketinde hazır gelir; aşağıdan birebir inceleyip kopyalayabilirsin.
          </p>
        </div>

        <div className="igyt-arch-grid">
          <article className="bento-card igyt-arch-card">
            <span className="igyt-arch-num">Parça 1</span>
            <h3 className="igyt-arch-title">skills/turkce-dogal/SKILL.md</h3>
            <p className="igyt-arch-desc">
              İki geçişli (<code>teşhis -&gt; yeniden yazım</code>), maks. 3 tur doğrulama ve sesli okuma testi
              protokolü.
            </p>
          </article>

          <article className="bento-card igyt-arch-card">
            <span className="igyt-arch-num">Parça 2</span>
            <h3 className="igyt-arch-title">config/turkce_klise.json</h3>
            <p className="igyt-arch-desc">
              40 Türkçe Reels/AI klişesi, öneri sözlüğü, yapı uyarıları ve görünmez Unicode karakter listesi.
            </p>
          </article>

          <article className="bento-card igyt-arch-card">
            <span className="igyt-arch-num">Parça 3</span>
            <h3 className="igyt-arch-title">scripts/turkce_kapi.py</h3>
            <p className="igyt-arch-desc">
              Sıfır harici bağımlılıklı 4 deterministik Python kapısı (1. Kilit Kontrolü, 2. Yasak/Klişe Taraması, 3.
              Sapma ve Sıfır Uydurma Rakam, 4. Biçim/Sızıntı + Bilgi Amaçlı Ritim Raporu).
            </p>
          </article>

          <article className="bento-card igyt-arch-card">
            <span className="igyt-arch-num">Kök Kural</span>
            <h3 className="igyt-arch-title">AGENTS.md / CLAUDE.md Kuralı</h3>
            <p className="igyt-arch-desc">
              <code>ig-*</code> ve <code>yt-*</code> modüllerinden çıkan her Türkçe taslağı bu 4 kapıdan geçirmeyi
              zorunlu kılan kök kural.
            </p>
          </article>
        </div>

        <article className="bento-card igyt-code-card" style={{ marginBottom: 14 }}>
          <CodeBlock label="Klasör Yapısı" code={FOLDER_TREE} />
        </article>

        <div className="igyt-accordion" aria-label="Türkçe doğallık altyapısı dosya içerikleri">
          <details open>
            <summary>
              <span className="igyt-summary-path">skills/turkce-dogal/SKILL.md</span>
              <span className="igyt-summary-tag">Tam içerik</span>
            </summary>
            <div className="igyt-accordion-body">
              <p className="igyt-accordion-sub">
                Bu protokol, ajanın metni ezbere düzeltmesini engeller; önce ölçtürür, sonra iki geçişte düzelttirir,
                ardından 4 Python kapısıyla kanıt ister (maksimum 3 tur).
              </p>
              <CodeBlock label="skills/turkce-dogal/SKILL.md" code={TURKCE_DOGAL_SKILL_MD} />
            </div>
          </details>

          <details>
            <summary>
              <span className="igyt-summary-path">config/turkce_klise.json</span>
              <span className="igyt-summary-tag">40 klişe + yapı uyarıları</span>
            </summary>
            <div className="igyt-accordion-body">
              <p className="igyt-accordion-sub">
                Kendi konuşma tarzına göre istediğin ifadeyi ekleyip çıkarabileceğin Türkçe klişe ve biçim sözlüğü (
                <code>"oneri"</code> boşsa cümleyi baştan kur).
              </p>
              <CodeBlock label="config/turkce_klise.json" code={TURKCE_KLISE_JSON} />
            </div>
          </details>

          <details>
            <summary>
              <span className="igyt-summary-path">scripts/turkce_kapi.py</span>
              <span className="igyt-summary-tag">4 kapı + kullanım komutları</span>
            </summary>
            <div className="igyt-accordion-body">
              <p className="igyt-accordion-sub">
                İngilizce <code>ig-human/detect.py</code> dosyasının Türkçe karşılığı olarak çalışan, harici kütüphane
                istemeyen (yalnız Python standart kütüphanesi) doğrulama betiği şu 4 kapıyı denetler (betik dosyası ZIP
                paketinde hazır gelir):
              </p>
              <ol className="igyt-list">
                <li>
                  <strong>Kilit Kontrolü (--kaynak ile):</strong> Girdideki URL, tarih, yüzde, sayı, kod bloğu ve dosya
                  adlarının yeniden yazım sırasında kaybolup kaybolmadığını kontrol eder.
                </li>
                <li>
                  <strong>Yasak / Klişe Taraması:</strong> <code>config/turkce_klise.json</code> içindeki 40 ifadeyi ve
                  Türkçe AI desenlerini (açılış dolgusu, kapanış kalıbı, süslü soyut fiil, çeviri kokan yapı, abartı
                  sıfat, "sadece-değil" kalıbı, resmi <code>-maktadır/-mektedir</code> uzun kipi, sohbet botu dolgusu){' '}
                  <code>sert</code> (KALDI) ve <code>yumuşak</code> (uyarı) olarak ayırır.
                </li>
                <li>
                  <strong>Sapma ve Sıfır Uydurma Rakam (--kaynak ile):</strong> Kaynak metinde olmayan tek bir yeni sayı
                  bile eklendiyse kapı <code>KALDI</code> verir.
                </li>
                <li>
                  <strong>Biçim ve Sızıntı Kontrolü:</strong> Uzun tire, kıvrık tırnak, görünmez Unicode karakterleri,
                  unutulmuş <code>{'{{...}}'}</code> / <code>[LİNK]</code> yer tutucularını ve{' '}
                  <code>"işte düzenlenmiş..."</code> gibi sohbet botu girişlerini yakalar (<code>--temizle</code> ile
                  tipografiyi otomatik temizler).
                </li>
                <li>
                  <strong>Bilgi Amaçlı Ritim Raporu:</strong> Cümle sayısı ve ortalama kelimeyi ölçer ama Türkçe sondan
                  eklemeli dil olduğu için uzun cümleleri zorla bölmez.
                </li>
              </ol>
              <CodeBlock label="bash (turkce_kapi.py kullanım komutları)" code={TURKCE_KAPI_USAGE} />
            </div>
          </details>

          <details>
            <summary>
              <span className="igyt-summary-path">AGENTS.md / CLAUDE.md Kuralı</span>
              <span className="igyt-summary-tag">Proje kök kuralı</span>
            </summary>
            <div className="igyt-accordion-body">
              <p className="igyt-accordion-sub">
                Proje kökündeki <code>AGENTS.md</code> (Claude Code için <code>CLAUDE.md</code>) dosyasına şu bloğu
                ekle:
              </p>
              <CodeBlock label="AGENTS.md / CLAUDE.md" code={AGENTS_RULE_MD} />
            </div>
          </details>
        </div>
      </section>

      {/* 7. İLK DENEME PROMPT'LARI */}
      <section id="igyt-promptlar" className="igyt-section" aria-labelledby="igyt-promptlar-title">
        <div className="igyt-section-head">
          <span className="igyt-section-eyebrow">HIZLI BAŞLANGIÇ</span>
          <h2 id="igyt-promptlar-title" className="igyt-section-title">
            İlk Deneme Prompt'ları
          </h2>
          <p className="igyt-section-desc">
            Kurulumu tamamladıktan sonra ajanına doğrudan kopyalayıp verebileceğin 3 başlangıç görevi.
          </p>
        </div>

        <div className="igyt-prompts-grid">
          {STARTER_PROMPTS.map((item) => (
            <article key={item.title} className="bento-card igyt-prompt-card">
              <h3 className="igyt-prompt-title">{item.title}</h3>
              <CodeBlock label={item.label} code={item.prompt} wrap />
            </article>
          ))}
        </div>
      </section>

      {/* 8. GÜVENLİK PRENSİBİ VE KAYNAKLAR */}
      <section className="igyt-section" aria-labelledby="igyt-guvenlik-title">
        <div className="bento-card igyt-bottom-card">
          <div className="igyt-security-box">
            <span className="igyt-security-icon">
              <ShieldCheck size={18} />
            </span>
            <div>
              <h3 id="igyt-guvenlik-title">Güvenlik Prensibi</h3>
              <p>
                Hesabına bot gibi girip otomatik paylaşım yapmaz, şifre veya API token istemez. Tüm hazırlığı yerelinde
                yapar, son onay her zaman sende kalır.
              </p>
            </div>
          </div>

          <div className="igyt-footer-meta">
            <div>
              <strong>Hazırlayan:</strong> Burak Öksüz ({SITE_PROFILE.instagramHandle}) ·{' '}
              <strong>Tek Paket:</strong> <code>{ZIP_FILENAME}</code> (<code>KURULUM_REHBERI.md</code>,{' '}
              <code>skills/turkce-dogal/SKILL.md</code>, <code>config/turkce_klise.json</code>,{' '}
              <code>scripts/turkce_kapi.py</code>)
            </div>

            <div className="igyt-footer-links">
              <a
                href={INSTAGRAM_REELS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="igyt-repo-link"
              >
                <InstagramBrandLogo size={15} /> Reels Videosunu İzle <ExternalLink size={12} />
              </a>
              <a
                href={IG_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="igyt-repo-link"
              >
                <InstagramBrandLogo size={15} /> Jakeschincariol/instagram-agent-skill <ExternalLink size={12} />
              </a>
              <a
                href={YT_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="igyt-repo-link"
              >
                <YouTubeBrandLogo size={17} /> Jakeschincariol/youtube-agent-skill <ExternalLink size={12} />
              </a>
              <a
                href={SITE_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="igyt-repo-link"
              >
                Instagram ({SITE_PROFILE.instagramHandle}) <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
