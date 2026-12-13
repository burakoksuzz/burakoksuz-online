import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  Film,
  Maximize2,
  Play,
  SlidersHorizontal,
  Terminal,
  X,
} from 'lucide-react';
import {
  ARCHITECTURE_DIAGRAMS,
  COLIBRI_LINKS,
  DECISION_MATRIX,
  DISK_FILTER_OPTIONS,
  DISK_SPEED_CHART,
  FAQ_ITEMS,
  FEATURE_CARDS,
  FULL_CATALOG_MODELS,
  GLM_LADDER_CHART,
  GPU_OS_NOTES,
  GPU_SPEED_CHART,
  HERO_TRUST_CARDS,
  RAM_FILTER_OPTIONS,
  REALITY_CHECKS,
  SCREENSHOT_GALLERY,
  SETUP_FLAGS,
  SUMMARY_MODELS,
  THREE_LAYERS,
  TROUBLESHOOT_ROWS,
  type DiskType,
  type RamTier,
} from './colibriData';
import './colibri.css';

interface ColibriPageProps {
  onBackHome: () => void;
  initialView?: 'overview' | 'table' | 'setup';
}

type PageView = 'overview' | 'table' | 'setup';
type OsTab = 'windows' | 'macos' | 'linux';
type CatalogGroupFilter = 'all' | 'ram' | 'ssd' | 'extra';

function GitHubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function CodeBlock({
  id,
  label,
  code,
  copiedId,
  onCopy,
}: {
  id: string;
  label: string;
  code: string;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  const isCopied = copiedId === id;
  return (
    <div className="colibri-codebox">
      <div className="colibri-codebox-bar">
        <span className="colibri-codebox-lang">{label}</span>
        <button
          type="button"
          className={`colibri-copy-btn ${isCopied ? 'is-copied' : ''}`}
          onClick={() => onCopy(id, code)}
          aria-label="Kodu kopyala"
        >
          {isCopied ? <Check size={13} /> : <Copy size={13} />}
          <span>{isCopied ? 'Kopyalandı' : 'Kopyala'}</span>
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function ColibriPage({ onBackHome, initialView = 'overview' }: ColibriPageProps) {
  const [isDetailMode, setIsDetailMode] = useState<boolean>(initialView !== 'overview');
  const [view, setView] = useState<PageView>(initialView);
  const [basicRam, setBasicRam] = useState<RamTier>('all');
  const [ramFilter, setRamFilter] = useState<RamTier>('all');
  const [diskFilter, setDiskFilter] = useState<DiskType>('all');
  const [catalogGroup, setCatalogGroup] = useState<CatalogGroupFilter>('all');
  const [catalogQuery, setCatalogQuery] = useState('');
  const [osTab, setOsTab] = useState<OsTab>('windows');
  const [galleryTab, setGalleryTab] = useState<string>(SCREENSHOT_GALLERY[0].id);
  const [basicShotIdx, setBasicShotIdx] = useState<number>(0);
  const [showLadderImg, setShowLadderImg] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  const basicQuickRows = useMemo(() => {
    const rows = [
      {
        tier: '4-6' as const,
        ram: '4 - 6 GB RAM',
        model: 'bonsai-4b / bonsai-9b',
        disk: '1,2 - 2,6 GB (HDD / SSD)',
        speed: 'CPU ~22 - 39 tok/sn',
        forWho: 'Eski veya düşük RAM’li bilgisayarlarda hızlı deneme',
      },
      {
        tier: '8' as const,
        ram: '8 GB RAM',
        model: 'qwen3-coder-q3 / inkling2-mini-iq2',
        disk: '9,1 - 13,8 GB (SATA / NVMe)',
        speed: 'CPU 8,4 - 30,4 tok/sn',
        forWho: 'Günlük kodlama, sohbet ve görsel okuma',
      },
      {
        tier: '12-16' as const,
        ram: '16 GB RAM',
        model: 'qwen3-coder / qwen36-35b',
        disk: '17,7 - 23,1 GB (NVMe önerilir)',
        speed: 'CPU 6 - 27,5 · GPU 30 - 124 tok/sn',
        forWho: 'Güçlü günlük sohbet, düşünme ve kodlama',
      },
      {
        tier: '24-32' as const,
        ram: '32 GB RAM',
        model: 'qwen4-35b / deepseek-v4-flash',
        disk: '37,1 GB / 167 GB (NVMe)',
        speed: 'Qwen4: 9,6 - 106 · 284B: 0,93 - 1,6 tok/sn',
        forWho: 'Yeni nesil sohbet veya SSD’den akan dev model denemesi',
      },
      {
        tier: '64+' as const,
        ram: '64 GB+ RAM',
        model: 'mimo-v2.6-flash / kimi-k3',
        disk: '172 GB / 1,56 TB (Hızlı NVMe)',
        speed: '309B: 2,34 - 3,37 tok/sn · 2,8T: ~9,4 sn/token',
        forWho: 'Büyük iş istasyonları ve araştırma amaçlı dev modeller',
      },
    ];
    return basicRam === 'all' ? rows : rows.filter((r) => r.tier === basicRam);
  }, [basicRam]);

  const basicPreviewShots = [
    SCREENSHOT_GALLERY[0], // ui-chat
    SCREENSHOT_GALLERY[1], // ui-monitor
    SCREENSHOT_GALLERY[2], // ui-experts
  ];

  const toggleDetailMode = (nextDetail: boolean) => {
    setIsDetailMode(nextDetail);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDetailCatalog = () => {
    setView('table');
    setIsDetailMode(true);
    window.setTimeout(() => {
      document
        .getElementById('detay-teknik-katalog')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleCopy = async (id: string, text: string) => {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        ta.remove();
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1700);
    }
  };

  const switchView = (next: PageView) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    if (view !== 'overview') {
      setView('overview');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredSummaryModels = useMemo(() => {
    return SUMMARY_MODELS.filter((m) => {
      const okRam = ramFilter === 'all' || m.ramTiers.includes(ramFilter);
      const okDisk = diskFilter === 'all' || m.disks.includes(diskFilter);
      return okRam && okDisk;
    });
  }, [ramFilter, diskFilter]);

  const filteredCatalogModels = useMemo(() => {
    const q = catalogQuery.trim().toLowerCase();
    return FULL_CATALOG_MODELS.filter((m) => {
      const okGroup = catalogGroup === 'all' || m.group === catalogGroup;
      const okRam = ramFilter === 'all' || m.ramTiers.includes(ramFilter);
      const okDisk = diskFilter === 'all' || m.disks.includes(diskFilter);
      const okQ =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.modelId.toLowerCase().includes(q) ||
        m.note.toLowerCase().includes(q);
      return okGroup && okRam && okDisk && okQ;
    });
  }, [catalogGroup, ramFilter, diskFilter, catalogQuery]);

  const activeScreenshot =
    SCREENSHOT_GALLERY.find((s) => s.id === galleryTab) ?? SCREENSHOT_GALLERY[0];

  const maxGpuSpeed = 354.6;

  return (
    <main key="colibri-page" className="ec-shell ec-page-transition colibri-page">
      {/* Top Header Bar: Breadcrumb + Apple-Style Özet / Detay Switch */}
      <div className="colibri-header-bar">
        <div className="bento-resource-breadcrumb">
          <button type="button" className="bento-back-link" onClick={onBackHome}>
            <ArrowLeft size={14} /> Ana sayfaya dön
          </button>
          <span>/</span>
          <span className="bento-keyword-pill">#MODEL</span>
          <span>/</span>
          <span>Colibri</span>
        </div>

        <div className="colibri-mode-switch" role="group" aria-label="Görünüm modu">
          <button
            type="button"
            className={`colibri-mode-label ${!isDetailMode ? 'is-active' : ''}`}
            onClick={() => toggleDetailMode(false)}
          >
            Genel Özet
          </button>
          <button
            type="button"
            role="switch"
            aria-checked={isDetailMode}
            aria-label="Genel Özet ve Detay görünümü arasında geçiş yap"
            className="colibri-apple-toggle"
            onClick={() => toggleDetailMode(!isDetailMode)}
          >
            <span className="colibri-apple-knob" />
          </button>
          <button
            type="button"
            className={`colibri-mode-label ${isDetailMode ? 'is-active' : ''}`}
            onClick={() => toggleDetailMode(true)}
          >
            Detay
          </button>
        </div>
      </div>

      {/* =========================================================
          MODE A: GENEL ÖZET (BASİT, GÖRSEL, YENİ BAŞLAYANLAR İÇİN)
         ========================================================= */}
      {!isDetailMode && (
        <>
          {/* Clean Hero + 9:16 Reels Video Preview */}
          <div className="colibri-hero-split">
            <section className="bento-card colibri-basic-hero">
              <div className="colibri-hero-top" style={{ marginBottom: 0 }}>
                <img
                  src="/images/colibri/colibri-logo.svg"
                  alt="Colibri logosu"
                  className="colibri-logo-img"
                  fetchPriority="high"
                  width={150}
                  height={34}
                />
                <span className="colibri-meta-badge">Ücretsiz · Açık Kaynak · Tamamen Yerel</span>
              </div>

              <h1 className="colibri-hero-title">
                8 GB RAM&apos;le Yerel Yapay Zeka: <span>Colibri</span>
              </h1>

              <p className="colibri-hero-sub" style={{ marginTop: 0 }}>
                Pahalı ekran kartına gerek kalmadan, kendi bilgisayarındaki RAM ve SSD ile ücretsiz,
                internetsiz yapay zeka çalıştıran açık kaynaklı program. Verin bilgisayarından dışarı çıkmaz.
              </p>

              <div className="colibri-basic-meta-line">
                <span>
                  <GitHubIcon size={14} /> 56.000+ GitHub Yıldızı
                </span>
                <span className="colibri-basic-meta-sep" aria-hidden="true">·</span>
                <span>Ekran Kartı Şart Değil</span>
                <span className="colibri-basic-meta-sep" aria-hidden="true">·</span>
                <span>Windows · macOS · Linux</span>
                <span className="colibri-basic-meta-sep" aria-hidden="true">·</span>
                <span>Tek Dosyayla Kurulur</span>
              </div>

              <div className="colibri-cta-row" style={{ marginTop: 6 }}>
                <button
                  type="button"
                  className="colibri-btn colibri-btn--primary"
                  onClick={() =>
                    document.getElementById('ozet-tablo')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Bilgisayarıma Hangi Model Uyar? <ArrowRight size={15} />
                </button>
                <a
                  href={COLIBRI_LINKS.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="colibri-btn colibri-btn--dark"
                >
                  <GitHubIcon size={15} /> GitHub&apos;dan İndir <ExternalLink size={14} />
                </a>
                <button
                  type="button"
                  className="colibri-btn colibri-btn--ghost"
                  onClick={openDetailCatalog}
                >
                  <SlidersHorizontal size={14} /> Detay Tablo ({FULL_CATALOG_MODELS.length} Model)
                </button>
                <a
                  href="/downloads/colibri-kurulum-rehberi.md"
                  download="colibri-kurulum-rehberi.md"
                  className="colibri-btn colibri-btn--ghost"
                >
                  <Download size={14} /> Kurulum Rehberi (.md)
                </a>
                <a
                  href="/downloads/colibri-ram-ssd-uyum-tablosu.md"
                  download="colibri-ram-ssd-uyum-tablosu.md"
                  className="colibri-btn colibri-btn--ghost"
                >
                  <Download size={14} /> RAM/SSD Tablosu (.md)
                </a>
              </div>
            </section>

            <aside className="bento-card colibri-video-card" aria-label="Colibri video önizlemesi">
              <a
                href={COLIBRI_LINKS.instagramPost}
                target="_blank"
                rel="noopener noreferrer"
                className="colibri-video-wrap colibri-video-link"
                aria-label="Videonun tamamını Instagram'da izle"
              >
                <video
                  className="colibri-video-player"
                  autoPlay
                  muted
                  playsInline
                  preload="metadata"
                  poster="/kapaklar/colibri.jpg"
                  src="/video/colibri.mp4"
                  onTimeUpdate={(e) => {
                    if (e.currentTarget.currentTime >= 5) {
                      e.currentTarget.currentTime = 0;
                    }
                  }}
                />
                <span className="colibri-video-overlay">
                  <span className="colibri-play-circle">
                    <Play size={20} fill="currentColor" />
                  </span>
                  <span className="colibri-play-pill">
                    Instagram&apos;da İzle <ExternalLink size={12} />
                  </span>
                </span>
              </a>
              <div className="colibri-video-caption">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 600 }}>
                  <Film size={13} /> 5 sn Önizleme
                </span>
                <span style={{ fontWeight: 700, color: 'var(--cobalt-dark)' }}>#MODEL</span>
              </div>
            </aside>
          </div>

          {/* Visual: Nasıl Çalışır? */}
          <section className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">1 Dakikada Mantığı</span>
              <h2 className="colibri-section-title">Sıradan Bir Bilgisayarda Nasıl Çalışıyor?</h2>
            </div>

            <div className="colibri-basic-visual-split">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <p className="colibri-lead">
                  Yeni nesil büyük modeller tek parça değil, küçük parçalardan (uzmanlardan) oluşur.
                  Colibri tüm modeli aynı anda belleğe yüklemek yerine sadece o an gereken parçayı okur:
                </p>
                <div className="colibri-callout">
                  <strong>Önemli:</strong> Parçaların RAM&apos;de ya da SSD&apos;de durması cevabın zekâsını
                  değiştirmez; sadece yazma hızını etkiler.
                </div>
                <div className="colibri-editorial-notes">
                  <div className="colibri-editorial-note colibri-editorial-note--subtle">
                    <strong>8-16 GB RAM</strong>
                    <span>Günlük sohbet ve kodlamada akıcı hız (8 ile 30+ tok/sn).</span>
                  </div>
                  <div className="colibri-editorial-note">
                    <strong>Dev Modeller (284B — 2,8T)</strong>
                    <span>SSD&apos;den akar; yavaş ama yerel deneme ve gizlilik için.</span>
                  </div>
                </div>
              </div>

              <figure className="colibri-figure">
                <button
                  type="button"
                  className="colibri-figure-btn"
                  onClick={() =>
                    setLightbox({
                      src: '/images/colibri/tiers.webp',
                      title: 'Colibri 3 Katmanlı Bellek Yapısı (VRAM → RAM → NVMe)',
                    })
                  }
                  aria-label="Bellek şemasını büyüt"
                >
                  <img
                    src="/images/colibri/tiers.webp"
                    alt="Colibri bellek katmanları: GPU VRAM, Sistem RAM ve NVMe SSD"
                    width={1884}
                    height={732}
                    loading="lazy"
                  />
                  <span className="colibri-zoom-hint">
                    <Maximize2 size={11} /> Büyüt
                  </span>
                </button>
                <figcaption>
                  <strong>GPU → RAM → NVMe SSD Paylaşımı</strong>
                  <span className="colibri-credit">Kaynak: {COLIBRI_LINKS.sourceCredit}</span>
                </figcaption>
              </figure>
            </div>
          </section>

          {/* Basic RAM & Disk Table */}
          <section id="ozet-tablo" className="bento-card colibri-section">
            <div className="colibri-section-head">
              <div>
                <span className="colibri-eyebrow">Hızlı Seçim</span>
                <h2 className="colibri-section-title">Hangi RAM&apos;de Hangi Model Çalışır?</h2>
              </div>
              <button
                type="button"
                className="colibri-btn colibri-btn--ghost"
                onClick={openDetailCatalog}
              >
                Tüm 29 Modeli Gör <ArrowRight size={14} />
              </button>
            </div>

            <div className="colibri-filter-group" role="group" aria-label="RAM kapasitesi seç">
              <span className="colibri-filter-label">RAM&apos;ini Seç:</span>
              {RAM_FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className="colibri-filter-btn"
                  aria-pressed={basicRam === opt.id}
                  onClick={() => setBasicRam(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div
              className="colibri-table-wrap"
              tabIndex={0}
              role="region"
              aria-labelledby="basic-table-caption"
            >
              <table className="colibri-table">
                <caption id="basic-table-caption">
                  Bilgisayarının RAM&apos;ine göre en mantıklı başlangıç modelleri (HDD / SATA SSD / NVMe)
                </caption>
                <thead>
                  <tr>
                    <th>RAM</th>
                    <th>Önerilen Model</th>
                    <th>Disk Alanı &amp; Türü</th>
                    <th>Ortalama Hız</th>
                    <th>Ne İçin İyi?</th>
                  </tr>
                </thead>
                <tbody>
                  {basicQuickRows.map((row) => (
                    <tr key={row.tier}>
                      <th>{row.ram}</th>
                      <td data-label="Önerilen Model">
                        <code className="colibri-inline-code">{row.model}</code>
                      </td>
                      <td data-label="Disk Alanı & Türü">{row.disk}</td>
                      <td data-label="Ortalama Hız">{row.speed}</td>
                      <td data-label="Ne İçin İyi?">{row.forWho}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="colibri-bar-note">
              Not: SSD&apos;den okuma salt-okunurdur (read-only), SSD ömrünü bitirmez. İndirme için model
              boyutunun %2 fazlası + 2 GB boş alan gerekir.
            </p>
          </section>

          {/* Basit 3 Adımda Kurulum */}
          <section className="bento-card colibri-section">
            <div className="colibri-section-head">
              <div>
                <span className="colibri-eyebrow">3 Adımda Başla</span>
                <h2 className="colibri-section-title">Bilgisayarına Nasıl Kurarsın?</h2>
              </div>
              <button
                type="button"
                className="colibri-btn colibri-btn--ghost"
                onClick={() => {
                  setView('setup');
                  toggleDetailMode(true);
                }}
              >
                Detaylı Kurulum &amp; Mac/Linux <ArrowRight size={14} />
              </button>
            </div>

            <div className="colibri-basic-grid-3">
              <article className="colibri-basic-step-card">
                <span className="colibri-basic-step-num">1</span>
                <h3>İndir ve Klasöre Çıkar</h3>
                <p>
                  <strong>github.com/JustVugg/colibri</strong> sayfasında yeşil <strong>Code → Download ZIP</strong>{' '}
                  ile indirip bilgisayarına aç.
                </p>
              </article>
              <article className="colibri-basic-step-card">
                <span className="colibri-basic-step-num">2</span>
                <h3>Tek Dosyayı Çalıştır</h3>
                <p>
                  Windows&apos;ta <code className="colibri-inline-code">START-HERE.bat</code> dosyasına çift
                  tıkla (Mac/Linux: <code className="colibri-inline-code">./start-here.sh</code>). Bilgisayarını
                  ölçüp en uygun modeli önerir.
                </p>
              </article>
              <article className="colibri-basic-step-card">
                <span className="colibri-basic-step-num">3</span>
                <h3>Tarayıcıda Sohbet Et</h3>
                <p>
                  İndirme bitince <code className="colibri-inline-code">http://127.0.0.1:8000/</code> otomatik
                  açılır. İnternet olmadan kullanabilirsin.
                </p>
              </article>
            </div>
          </section>

          {/* Gerçek Arayüzden Kareler */}
          <section className="bento-card colibri-section">
            <div className="colibri-section-head">
              <div>
                <span className="colibri-eyebrow">Nasıl Görünüyor?</span>
                <h2 className="colibri-section-title">Programın Gerçek Ekran Görüntüleri</h2>
              </div>
              <div className="colibri-filter-group">
                {basicPreviewShots.map((shot, i) => (
                  <button
                    key={shot.id}
                    type="button"
                    className="colibri-filter-btn"
                    aria-pressed={basicShotIdx === i}
                    onClick={() => setBasicShotIdx(i)}
                  >
                    {shot.tabLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="colibri-gallery-stage">
              <button
                type="button"
                className="colibri-gallery-img-btn"
                onClick={() =>
                  setLightbox({
                    src: basicPreviewShots[basicShotIdx].src,
                    title: basicPreviewShots[basicShotIdx].title,
                  })
                }
                aria-label={`${basicPreviewShots[basicShotIdx].title} görselini büyüt`}
              >
                <img
                  src={basicPreviewShots[basicShotIdx].src}
                  alt={basicPreviewShots[basicShotIdx].title}
                  width={basicPreviewShots[basicShotIdx].width}
                  height={basicPreviewShots[basicShotIdx].height}
                  loading="lazy"
                />
                <span className="colibri-zoom-hint">
                  <Maximize2 size={11} /> Tam Ekran
                </span>
              </button>
              <div className="colibri-gallery-caption">
                <div>
                  <strong style={{ display: 'block', fontSize: 14 }}>
                    {basicPreviewShots[basicShotIdx].title}
                  </strong>
                  <span style={{ fontSize: 13, color: 'var(--secondary)' }}>
                    {basicPreviewShots[basicShotIdx].desc}
                  </span>
                </div>
                <span className="colibri-credit">Kaynak: {COLIBRI_LINKS.sourceCredit}</span>
              </div>
            </div>
          </section>

          {/* İndirilebilir Dosyalar */}
          <section className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">İndirilebilir Rehberler</span>
              <h2 className="colibri-section-title">Cihazına Kaydet</h2>
            </div>

            <div className="colibri-dl-cards">
              <a
                href="/downloads/colibri-ram-ssd-uyum-tablosu.md"
                download="colibri-ram-ssd-uyum-tablosu.md"
                className="colibri-dl-card"
              >
                <div className="colibri-dl-meta">
                  <strong>Tam RAM &amp; SSD Uyum Tablosu (.md)</strong>
                  <span>29 modelin RAM, boş disk ve hız ölçümleri (4 GB&apos;tan 64 GB+&apos;a)</span>
                </div>
                <span className="colibri-dl-icon" aria-hidden="true">
                  <Download size={18} />
                </span>
              </a>

              <a
                href="/downloads/colibri-kurulum-rehberi.md"
                download="colibri-kurulum-rehberi.md"
                className="colibri-dl-card"
              >
                <div className="colibri-dl-meta">
                  <strong>Adım Adım Kurulum Rehberi (.md)</strong>
                  <span>Windows / macOS / Linux, CUDA paketi, API bağlantısı ve sorun giderme</span>
                </div>
                <span className="colibri-dl-icon" aria-hidden="true">
                  <Download size={18} />
                </span>
              </a>
            </div>
          </section>

          {/* Detay Moduna Geçiş Kartı */}
          <div className="colibri-detail-nudge">
            <div>
              <strong style={{ display: 'block', fontSize: 15, color: 'var(--ink)' }}>
                Teknik detayları, grafikleri ve 29 modelin tamamını mı görmek istiyorsun?
              </strong>
              <span style={{ fontSize: 13.5, color: 'var(--secondary)' }}>
                CPU vs Vulkan vs CUDA hız grafikleri, tüm kurulum parametreleri ve sorun giderme Detay modunda.
              </span>
            </div>
            <button
              type="button"
              className="colibri-btn colibri-btn--dark"
              onClick={() => toggleDetailMode(true)}
            >
              Detay Modunu Aç <ArrowRight size={15} />
            </button>
          </div>
        </>
      )}

      {/* =========================================================
          MODE B: DETAY (TÜM GRAFİKLER, 29 MODEL KATALOĞU, KURULUM)
         ========================================================= */}
      {isDetailMode && (
        <>
          {/* Top Download Buttons Bar */}
          <div className="colibri-detail-downloads">
            <span className="colibri-detail-downloads-label">İndirilebilir Rehber Dosyaları</span>
            <div className="colibri-detail-downloads-actions">
              <a
                href="/downloads/colibri-ram-ssd-uyum-tablosu.md"
                download="colibri-ram-ssd-uyum-tablosu.md"
                className="colibri-btn colibri-btn--ghost"
              >
                <Download size={14} /> RAM &amp; SSD Tablosu (.md)
              </a>
              <a
                href="/downloads/colibri-kurulum-rehberi.md"
                download="colibri-kurulum-rehberi.md"
                className="colibri-btn colibri-btn--ghost"
              >
                <Download size={14} /> Detaylı Kurulum Rehberi (.md)
              </a>
              <a
                href={COLIBRI_LINKS.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="colibri-btn colibri-btn--dark"
              >
                <GitHubIcon size={15} /> GitHub Deposu <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* Sticky Section Switcher */}
          <nav className="colibri-subnav-wrap" aria-label="Colibri rehber bölümleri">
            <div className="colibri-subnav">
              <button
                type="button"
                className="colibri-subnav-btn"
                aria-current={view === 'overview' ? 'page' : undefined}
                onClick={() => switchView('overview')}
              >
                <BookOpen size={15} /> Genel Bakış
              </button>
              <button
                type="button"
                className="colibri-subnav-btn"
                aria-current={view === 'table' ? 'page' : undefined}
                onClick={() => switchView('table')}
              >
                <SlidersHorizontal size={15} /> Tam RAM &amp; SSD Tablosu
                <span className="colibri-subnav-count">{FULL_CATALOG_MODELS.length}</span>
              </button>
              <button
                type="button"
                className="colibri-subnav-btn"
                aria-current={view === 'setup' ? 'page' : undefined}
                onClick={() => switchView('setup')}
              >
                <Terminal size={15} /> Detaylı Kurulum
              </button>
            </div>
          </nav>

      {/* =========================================================
          VIEW 1: GENEL BAKIŞ (ÖZET REHBER)
         ========================================================= */}
      {view === 'overview' && (
        <>
          {/* BÖLÜM 1: HERO */}
          <section className="bento-card colibri-hero-card">
            <div className="colibri-hero-top">
              <div className="colibri-logo-badge">
                <img
                  src="/images/colibri/colibri-logo.svg"
                  alt="Colibri logosu"
                  className="colibri-logo-img"
                  fetchPriority="high"
                  width={150}
                  height={34}
                />
              </div>
              <span className="colibri-meta-badge">
                Açık Kaynak · Apache-2.0 · Saf C · Windows / macOS / Linux
              </span>
            </div>

            <h1 className="colibri-hero-title">
              8 GB RAM&apos;le Yerel Yapay Zeka: <span>Colibri Rehberi</span>
            </h1>

            <p className="colibri-hero-sub">
              Pahalı sunucu ekran kartı olmadan, kendi bilgisayarındaki RAM ve NVMe SSD&apos;yi akıllıca
              kullanarak büyük açık kaynak MoE yapay zeka modellerini çalıştıran ücretsiz motor.
            </p>

            <div className="colibri-cta-row">
              <button
                type="button"
                className="colibri-btn colibri-btn--primary"
                onClick={() => scrollToSection('model-secici')}
              >
                Bilgisayarıma Hangi Model Uyar? <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="colibri-btn colibri-btn--dark"
                onClick={() => scrollToSection('hizli-kurulum')}
              >
                3 Adımda Kurulum
              </button>
              <a
                href={COLIBRI_LINKS.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="colibri-btn colibri-btn--ghost"
              >
                <GitHubIcon size={15} /> GitHub Deposunu Aç <ExternalLink size={14} />
              </a>
            </div>

            <div className="colibri-trust-grid">
              {HERO_TRUST_CARDS.map((card) => (
                <div key={card.label} className="colibri-trust-card">
                  <span className="colibri-trust-val">{card.value}</span>
                  <span className="colibri-trust-label">{card.label}</span>
                  <span className="colibri-trust-sub">{card.sub}</span>
                </div>
              ))}
            </div>
          </section>

          {/* BÖLÜM 2: COLIBRI NEDİR VE BUNU NASIL BAŞARIYOR? */}
          <section className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">Çalışma Mantığı</span>
              <h2 className="colibri-section-title">
                Yüzlerce Milyar Parametre Sıradan Bir Bilgisayara Nasıl Sığıyor?
              </h2>
            </div>

            <p className="colibri-lead">
              Yeni nesil büyük yapay zeka modellerinin çoğu tek parça dev bir blok değildir. MoE
              (Mixture-of-Experts / Uzmanlar Karışımı) mimarisiyle içinde onlarca veya yüzlerce küçük
              uzman barındırır. Örneğin 744 milyar parametreli GLM-5.2, her kelimeyi üretirken toplam
              ağırlıklarının yalnızca yaklaşık <strong>%5,4&apos;ünü</strong> devreye sokar.
            </p>

            <p className="colibri-lead">
              Saf C ile yazılmış açık kaynaklı Colibri motoru tam bu yapıdan yararlanır. Modelin
              tamamını dev bir ekran kartına sığdırmaya çalışmak yerine ağırlıkları üç katmana
              akıllıca yerleştirir:
            </p>

            <div className="colibri-layers-grid">
              {THREE_LAYERS.map((layer) => (
                <article key={layer.step} className="colibri-layer-card">
                  <span className="colibri-layer-num">KATMAN {layer.step}</span>
                  <h3>{layer.title}</h3>
                  <p>{layer.desc}</p>
                </article>
              ))}
            </div>

            <div className="colibri-callout">
              <strong>En kritik ilke:</strong> Bir uzmanın ekran kartında, RAM&apos;de ya da SSD&apos;de durması
              cevabın kalitesini ve modelin matematiksel doğruluğunu değiştirmez; yalnızca cevabın
              gelme hızını etkiler.
            </div>

            <div className="colibri-diagram-grid">
              {ARCHITECTURE_DIAGRAMS.map((diag) => (
                <figure key={diag.id} className="colibri-figure">
                  <button
                    type="button"
                    className="colibri-figure-btn"
                    onClick={() => setLightbox({ src: diag.src, title: diag.title })}
                    aria-label={`${diag.title} görselini büyüt`}
                  >
                    <img
                      src={diag.src}
                      alt={diag.title}
                      width={diag.width}
                      height={diag.height}
                      loading="lazy"
                    />
                    <span className="colibri-zoom-hint">
                      <Maximize2 size={11} /> Büyüt
                    </span>
                  </button>
                  <figcaption>
                    <strong>{diag.title}</strong>
                    <span>{diag.caption}</span>
                    <span className="colibri-credit">Kaynak: {COLIBRI_LINKS.sourceCredit}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* BÖLÜM 3: GERÇEKÇİ BEKLENTİLER (HYPE YOK KUTUSU) */}
          <section className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">Hype Yok · Şeffaf Sınırlar</span>
              <h2 className="colibri-section-title">Kurmadan Önce Bilmen Gereken 3 Gerçek</h2>
            </div>

            <div className="colibri-reality-grid">
              {REALITY_CHECKS.map((item) => (
                <article key={item.title} className="colibri-reality-card">
                  <div className="colibri-reality-top">
                    <h3>{item.title}</h3>
                    <span className="colibri-pill colibri-pill--cobalt">{item.badge}</span>
                  </div>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </section>

          {/* BÖLÜM 4: BİLGSAYARINA GÖRE MODEL SEÇİCİ */}
          <section id="model-secici" className="bento-card colibri-section">
            <div className="colibri-section-head">
              <div>
                <span className="colibri-eyebrow">İnteraktif Seçici</span>
                <h2 className="colibri-section-title">Bilgisayarına Göre Model Seçici</h2>
              </div>
              <button
                type="button"
                className="colibri-btn colibri-btn--ghost"
                onClick={() => switchView('table')}
              >
                Tam RAM &amp; SSD Tablosu ({FULL_CATALOG_MODELS.length} Model) <ArrowRight size={14} />
              </button>
            </div>

            <p className="colibri-lead">
              Kurulumda <code className="colibri-inline-code">--list</code> parametresini çalıştırdığında
              Colibri kendi donanımını ölçüp en iyi modeli zaten önerir. İndirmeden önce fikir edinmen
              için resmi katalog verilerinin özeti aşağıda:
            </p>

            <div className="colibri-filter-panel">
              <div className="colibri-filter-group" role="group" aria-label="RAM kapasitesi seç">
                <span className="colibri-filter-label">RAM&apos;in:</span>
                {RAM_FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className="colibri-filter-btn"
                    aria-pressed={ramFilter === opt.id}
                    onClick={() => setRamFilter(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <div className="colibri-filter-group" role="group" aria-label="Disk türü seç">
                <span className="colibri-filter-label">Disk Türün:</span>
                {DISK_FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className="colibri-filter-btn"
                    aria-pressed={diskFilter === opt.id}
                    onClick={() => setDiskFilter(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="colibri-model-grid">
              {filteredSummaryModels.map((m) => {
                const firstId = m.modelId.split('/')[0].trim();
                const cmd = `.\\START-HERE.bat --model ${firstId}`;
                const isCopied = copiedId === m.id;
                return (
                  <article key={m.id} className="colibri-model-card">
                    <div className="colibri-model-top">
                      <span className="colibri-model-id">{m.modelId}</span>
                      <span
                        className={`colibri-pill ${
                          m.category === 'ram' ? 'colibri-pill--green' : 'colibri-pill--amber'
                        }`}
                      >
                        {m.category === 'ram' ? 'RAM Hızlı' : 'SSD Akışı'}
                      </span>
                    </div>

                    <div className="colibri-model-meta">
                      <span className="colibri-pill">{m.ramLabel}</span>
                      <span className="colibri-pill">{m.diskLabel}</span>
                      <span className="colibri-pill">Disk: {m.diskSize}</span>
                    </div>

                    <div className="colibri-model-speed">{m.speedSummary}</div>

                    <p className="colibri-model-use">{m.useCase}</p>

                    <div className="colibri-model-foot">
                      <span>RAM: {m.ramMinComfort}</span>
                      <button
                        type="button"
                        className={`colibri-mini-copy ${isCopied ? 'is-copied' : ''}`}
                        onClick={() => handleCopy(m.id, cmd)}
                      >
                        {isCopied ? <Check size={12} /> : <Copy size={12} />}
                        {isCopied ? 'Kopyalandı' : 'Komutu Kopyala'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {filteredSummaryModels.length === 0 && (
              <div className="colibri-callout colibri-callout--warn">
                Seçtiğin RAM ve disk kombinasyonu için özet listede eşleşme çıkmadı. Filtreyi sıfırla
                veya tüm 29 modeli görmek için <strong>Tam RAM &amp; SSD Tablosu</strong> sekmesine geç.
              </div>
            )}

            <div className="colibri-callout">
              <strong>Not:</strong> Tüm indirmelerde indirme boyutunun <strong>%2 fazlası + 2 GB</strong>{' '}
              ek boş alan gerekir. Görsel üretim için ayrıca 12-18 GB RAM ve ~33 GB disk isteyen{' '}
              <code className="colibri-inline-code">qwen-image-2.1-turbo</code> modeli bulunur; ticari
              olmayan lisanslıdır.
            </div>
          </section>

          {/* BÖLÜM 5: GERÇEK ÖLÇÜMLERDEN GRAFİKLER */}
          <section className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">Gerçek Ölçümler</span>
              <h2 className="colibri-section-title">Disk, GPU ve Donanım Sınıfına Göre Hız Grafikleri</h2>
            </div>

            <div className="colibri-charts-stack">
              {/* Grafik 1: Disk Türü */}
              <div className="colibri-chart-card">
                <div className="colibri-chart-head">
                  <h3>1. Disk Türü Büyük Modellerde Hızı Nasıl Belirler?</h3>
                  <span className="colibri-chart-sub">
                    Colibri <code className="colibri-inline-code">model_fit.py</code> rastgele okuma hızları (GB/sn)
                  </span>
                </div>

                <div className="colibri-bars" role="img" aria-label="Disk türüne göre rastgele okuma hızı grafiği">
                  {DISK_SPEED_CHART.map((row) => {
                    const pct = Math.max(2, Math.min(100, (row.readSpeedNum / 8.0) * 100));
                    return (
                      <div key={row.shortLabel} className="colibri-bar-row">
                        <div className="colibri-bar-label-row">
                          <span className="colibri-bar-name">{row.shortLabel}</span>
                          <span className="colibri-bar-val">{row.readSpeedLabel}</span>
                        </div>
                        <div className="colibri-bar-track">
                          <div className="colibri-bar-fill" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <span className="colibri-bar-note">
                  Not: İki bağımsız NVMe arasında model aynalama (<code className="colibri-inline-code">COLI_MODEL_MIRROR</code>)
                  gerçek testte <strong>+%37,5</strong> hız artışı ölçtü.
                </span>
              </div>

              {/* Grafik 2: CPU vs Vulkan vs CUDA */}
              <div className="colibri-chart-card">
                <div className="colibri-chart-head">
                  <h3>2. Ekran Kartı (Vulkan / CUDA) Ne Kadar Hızlandırır?</h3>
                  <span className="colibri-chart-sub">
                    Aynı makine: i5-13500 + 62 GB RAM + RTX PRO 4000 24 GB (tok/sn)
                  </span>
                </div>

                <div className="colibri-legend">
                  <span className="colibri-legend-item">
                    <span className="colibri-legend-swatch" style={{ background: '#64748b' }} /> CPU
                  </span>
                  <span className="colibri-legend-item">
                    <span className="colibri-legend-swatch" style={{ background: '#0d9488' }} /> Vulkan
                  </span>
                  <span className="colibri-legend-item">
                    <span className="colibri-legend-swatch" style={{ background: 'var(--cobalt-dark)' }} /> CUDA
                  </span>
                </div>

                <div className="colibri-grouped-list">
                  {GPU_SPEED_CHART.map((d) => (
                    <div key={d.model} className="colibri-grouped-item">
                      <span className="colibri-grouped-title">{d.model}</span>

                      <div className="colibri-mini-bar-grid">
                        <span>CPU</span>
                        <div className="colibri-bar-track">
                          <div
                            className="colibri-bar-fill colibri-bar-fill--muted"
                            style={{ width: `${(d.cpu / maxGpuSpeed) * 100}%` }}
                          />
                        </div>
                        <span>{d.cpu.toString().replace('.', ',')} tok/sn</span>
                      </div>

                      <div className="colibri-mini-bar-grid">
                        <span>Vulkan</span>
                        <div className="colibri-bar-track">
                          <div
                            className="colibri-bar-fill colibri-bar-fill--vulkan"
                            style={{ width: `${(d.vulkan / maxGpuSpeed) * 100}%` }}
                          />
                        </div>
                        <span>{d.vulkan.toString().replace('.', ',')} tok/sn</span>
                      </div>

                      <div className="colibri-mini-bar-grid">
                        <span>CUDA</span>
                        <div className="colibri-bar-track">
                          <div
                            className="colibri-bar-fill colibri-bar-fill--cuda"
                            style={{ width: `${(d.cuda / maxGpuSpeed) * 100}%` }}
                          />
                        </div>
                        <span>{d.cuda.toString().replace('.', ',')} tok/sn</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grafik 3: 744B GLM-5.2 Hız Merdiveni */}
              <div className="colibri-chart-card">
                <div className="colibri-chart-head">
                  <h3>3. 744B GLM-5.2 Donanıma Göre Hız Merdiveni</h3>
                  <span className="colibri-chart-sub">Üretim hızı (tok/sn)</span>
                </div>

                <div className="colibri-bars">
                  {GLM_LADDER_CHART.map((item) => {
                    const pct = Math.max(2, (item.speedValue / 9.2) * 100);
                    return (
                      <div key={item.hardware} className="colibri-bar-row">
                        <div className="colibri-bar-label-row">
                          <span className="colibri-bar-name">{item.hardware}</span>
                          <span className="colibri-bar-val">{item.speedLabel}</span>
                        </div>
                        <div className="colibri-bar-track">
                          <div className="colibri-bar-fill colibri-bar-fill--amber" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="colibri-bar-note">{item.note}</span>
                      </div>
                    );
                  })}
                </div>

                <div>
                  <button
                    type="button"
                    className="colibri-btn colibri-btn--ghost"
                    onClick={() => setShowLadderImg((s) => !s)}
                  >
                    {showLadderImg ? 'Orijinal Kaynak Görselini Gizle' : 'Orijinal Kaynak Görselini Göster (ladder.png)'}
                  </button>
                </div>

                {showLadderImg && (
                  <figure className="colibri-figure">
                    <button
                      type="button"
                      className="colibri-figure-btn"
                      onClick={() =>
                        setLightbox({
                          src: '/images/colibri/ladder.webp',
                          title: 'GLM-5.2 Donanım Sınıfına Göre Hız Merdiveni',
                        })
                      }
                    >
                      <img
                        src="/images/colibri/ladder.webp"
                        alt="Donanım sınıfına göre GLM-5.2 hız merdiveni orijinal görseli"
                        width={1884}
                        height={738}
                        loading="lazy"
                      />
                    </button>
                    <figcaption>
                      <span className="colibri-credit">Kaynak: {COLIBRI_LINKS.sourceCredit}</span>
                    </figcaption>
                  </figure>
                )}
              </div>
            </div>
          </section>

          {/* BÖLÜM 6: 3 ADIMDA HIZLI KURULUM */}
          <section id="hizli-kurulum" className="bento-card colibri-section">
            <div className="colibri-section-head">
              <div>
                <span className="colibri-eyebrow">Hızlı Başlangıç</span>
                <h2 className="colibri-section-title">3 Adımda Kendi Bilgisayarında Dene</h2>
              </div>
              <button
                type="button"
                className="colibri-btn colibri-btn--ghost"
                onClick={() => switchView('setup')}
              >
                Detaylı Kurulum &amp; Sorun Giderme <ArrowRight size={14} />
              </button>
            </div>

            <div>
              <div className="colibri-tablist" role="tablist" aria-label="İşletim sistemi seç">
                {(['windows', 'macos', 'linux'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    id={`quick-tab-${tab}`}
                    aria-selected={osTab === tab}
                    className="colibri-tab"
                    onClick={() => setOsTab(tab)}
                  >
                    {tab === 'windows' ? 'Windows (10/11)' : tab === 'macos' ? 'macOS' : 'Linux (Ubuntu / Debian)'}
                  </button>
                ))}
              </div>

              <div
                role="tabpanel"
                aria-labelledby="quick-tab-windows"
                hidden={osTab !== 'windows'}
              >
                <div className="colibri-tabpanel-inner">
                  <ol className="colibri-step-list">
                    <li>
                      <a
                        href={COLIBRI_LINKS.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'var(--cobalt-dark)', textDecoration: 'underline' }}
                      >
                        github.com/JustVugg/colibri
                      </a>{' '}
                      adresinden <strong>Code → Download ZIP</strong> indir ve klasöre çıkar.
                    </li>
                    <li>
                      İndirme yapmadan bilgisayarına uyan modelleri görmek için klasörde PowerShell açıp çalıştır:
                    </li>
                  </ol>
                  <CodeBlock
                    id="quick-win-list"
                    label="PowerShell — Donanım ve Model Kontrolü"
                    code={'.\\START-HERE.bat --list'}
                    copiedId={copiedId}
                    onCopy={handleCopy}
                  />
                  <ol className="colibri-step-list" start={3}>
                    <li>
                      Kurulumu başlatmak için <code className="colibri-inline-code">START-HERE.bat</code>{' '}
                      dosyasına çift tıkla (veya başka diske indirmek için aşağıdaki komutu kullan). Python
                      yoksa kendisi kurmayı teklif eder.
                    </li>
                  </ol>
                  <CodeBlock
                    id="quick-win-dir"
                    label="PowerShell — Farklı Diske Kurulum (Opsiyonel)"
                    code={'.\\START-HERE.bat --dir D:\\colibri-models'}
                    copiedId={copiedId}
                    onCopy={handleCopy}
                  />
                  <div className="colibri-callout">
                    <strong>NVIDIA RTX 30/40/50 Notu:</strong> Releases sayfasındaki{' '}
                    <code className="colibri-inline-code">windows-x86_64-cuda.zip</code> paketini aynı
                    klasöre açarak CUDA Toolkit kurmadan CUDA hızlandırması alabilirsin.
                  </div>
                </div>
              </div>

              <div
                role="tabpanel"
                aria-labelledby="quick-tab-macos"
                hidden={osTab !== 'macos'}
              >
                <div className="colibri-tabpanel-inner">
                  <CodeBlock
                    id="quick-macos"
                    label="macOS Terminal"
                    code={`xcode-select --install\nbrew install libomp git python\ngit clone https://github.com/JustVugg/colibri.git\ncd colibri\n./start-here.sh --list\n./start-here.sh`}
                    copiedId={copiedId}
                    onCopy={handleCopy}
                  />
                </div>
              </div>

              <div
                role="tabpanel"
                aria-labelledby="quick-tab-linux"
                hidden={osTab !== 'linux'}
              >
                <div className="colibri-tabpanel-inner">
                  <CodeBlock
                    id="quick-linux"
                    label="Linux (Ubuntu / Debian)"
                    code={`sudo apt update && sudo apt install -y git python3 build-essential\ngit clone https://github.com/JustVugg/colibri.git\ncd colibri\n./start-here.sh --list\n./start-here.sh`}
                    copiedId={copiedId}
                    onCopy={handleCopy}
                  />
                </div>
              </div>
            </div>

            <div className="colibri-endpoints">
              <div className="colibri-endpoint-card">
                <span>Tarayıcı Sohbeti</span>
                <code>http://127.0.0.1:8000/</code>
                <small>Kurulum bitince otomatik açılır</small>
              </div>
              <div className="colibri-endpoint-card">
                <span>OpenAI Uyumlu API</span>
                <code>http://127.0.0.1:8000/v1</code>
                <small>Cursor, Open WebUI, Continue</small>
              </div>
              <div className="colibri-endpoint-card">
                <span>Anthropic Uyumlu API</span>
                <code>http://127.0.0.1:8000</code>
                <small>Claude Code (/v1/messages)</small>
              </div>
            </div>
          </section>

          {/* BÖLÜM 7: SADECE SOHBET DEĞİL, CANLI İZLEME VE ARAÇ ENTEGRASYONU */}
          <section className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">Arayüzler ve Entegrasyon</span>
              <h2 className="colibri-section-title">
                Sadece Sohbet Değil, Canlı İzleme ve Araç Entegrasyonu
              </h2>
            </div>

            <div className="colibri-feature-grid">
              {FEATURE_CARDS.map((f) => (
                <article key={f.title} className="colibri-feature-card">
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </article>
              ))}
            </div>

            <div>
              <div className="colibri-tablist" role="tablist" aria-label="Colibri arayüz ekran görüntüleri">
                {SCREENSHOT_GALLERY.map((shot) => (
                  <button
                    key={shot.id}
                    type="button"
                    role="tab"
                    id={`shot-tab-${shot.id}`}
                    aria-selected={galleryTab === shot.id}
                    className="colibri-tab"
                    onClick={() => setGalleryTab(shot.id)}
                  >
                    {shot.tabLabel}
                  </button>
                ))}
              </div>

              <div
                role="tabpanel"
                aria-labelledby={`shot-tab-${activeScreenshot.id}`}
                className="colibri-tabpanel-inner"
              >
                <div className="colibri-gallery-stage">
                  <button
                    type="button"
                    className="colibri-gallery-img-btn"
                    onClick={() =>
                      setLightbox({ src: activeScreenshot.src, title: activeScreenshot.title })
                    }
                    aria-label={`${activeScreenshot.title} görselini tam ekran aç`}
                  >
                    <img
                      src={activeScreenshot.src}
                      alt={activeScreenshot.title}
                      width={activeScreenshot.width}
                      height={activeScreenshot.height}
                      loading="lazy"
                    />
                    <span className="colibri-zoom-hint">
                      <Maximize2 size={11} /> Tam Ekran
                    </span>
                  </button>
                  <div className="colibri-gallery-caption">
                    <div>
                      <strong style={{ display: 'block', fontSize: 14 }}>{activeScreenshot.title}</strong>
                      <span style={{ fontSize: 13, color: 'var(--secondary)' }}>
                        {activeScreenshot.desc}
                      </span>
                    </div>
                    <span className="colibri-credit">Kaynak: {COLIBRI_LINKS.sourceCredit}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BÖLÜM 8: SIK SORULAN SORULAR (SSS) */}
          <section className="bento-card colibri-section" aria-labelledby="colibri-faq-heading">
            <div>
              <span className="colibri-eyebrow">Sık Sorulan Sorular</span>
              <h2 id="colibri-faq-heading" className="colibri-section-title">
                Merak Edilenler
              </h2>
            </div>

            <div className="colibri-accordion">
              {FAQ_ITEMS.map((item) => (
                <details key={item.id}>
                  <summary>{item.question}</summary>
                  <div className="colibri-accordion-body">{item.answer}</div>
                </details>
              ))}
            </div>
          </section>
        </>
      )}

      {/* =========================================================
          VIEW 2: TAM RAM VE SSD UYUM TABLOSU (DOSYA 2)
         ========================================================= */}
      {view === 'table' && (
        <>
          <section className="bento-card colibri-section">
            <div className="colibri-section-head">
              <div>
                <span className="colibri-eyebrow">Tam Katalog · 29 Model</span>
                <h1 className="colibri-section-title">
                  Colibri: Hangi RAM ve Hangi SSD&apos;de Hangi Model Çalışır?
                </h1>
              </div>
              <a
                href="/downloads/colibri-ram-ssd-uyum-tablosu.md"
                download="colibri-ram-ssd-uyum-tablosu.md"
                className="colibri-btn colibri-btn--ghost"
              >
                <Download size={14} /> Tabloyu .md İndir
              </a>
            </div>

            <p className="colibri-lead">
              Bu tablo, <strong>Colibri (JustVugg/colibri)</strong> projesinin kendi resmi katalog
              dosyasından (<code className="colibri-inline-code">c/setup_catalog.py</code>), hız tahmin
              motorundan (<code className="colibri-inline-code">c/model_fit.py</code>),{' '}
              <code className="colibri-inline-code">README.md</code> ve{' '}
              <code className="colibri-inline-code">docs/benchmarks.md</code> ölçümlerinden çıkarılmış,
              tahmin veya uydurma içermeyen net uyum rehberidir.
            </p>

            {/* 1. SSD Türü Neyi Değiştirir? */}
            <div className="colibri-check-grid">
              <div className="colibri-check-card">
                <strong>1. GPU (VRAM)</strong>
                <p>Tüm ağırlıklar ekran kartındaysa en yüksek hız alınır.</p>
              </div>
              <div className="colibri-check-card">
                <strong>2. Hibrit (GPU + RAM)</strong>
                <p>Yoğun katmanlar ve sıcak uzmanlar GPU&apos;da, kalan uzmanlar RAM&apos;de çalışır.</p>
              </div>
              <div className="colibri-check-card">
                <strong>3. RAM (CPU)</strong>
                <p>
                  Küçük ve orta boy modellerin tamamı RAM&apos;e sığar. Bu grupta SSD türü yalnızca ilk açılış
                  süresini etkiler; cevap üretme hızı RAM bant genişliğine ve işlemciye bağlıdır.
                </p>
              </div>
              <div className="colibri-check-card">
                <strong>4. SSD Akışı (Streaming)</strong>
                <p>
                  Büyük ve dev MoE modellerinde çekirdek katmanlar RAM&apos;de kalır, sığmayan uzmanlar her
                  kelimede diskten okunur. Bu grupta cevap hızını doğrudan SSD türü ve hızı belirler.
                </p>
              </div>
            </div>

            <div
              className="colibri-table-wrap"
              tabIndex={0}
              role="region"
              aria-labelledby="disk-speed-caption"
            >
              <table className="colibri-table">
                <caption id="disk-speed-caption">
                  Colibri c/model_fit.py Disk Türüne Göre Varsayılan Rastgele Okuma Hızları
                </caption>
                <thead>
                  <tr>
                    <th>Disk Türü</th>
                    <th>Rastgele Okuma Hızı</th>
                    <th>Hangi Modeller İçin Uygun?</th>
                    <th>Kritik Not</th>
                  </tr>
                </thead>
                <tbody>
                  {DISK_SPEED_CHART.map((row) => (
                    <tr key={row.type}>
                      <th>{row.type}</th>
                      <td data-label="Rastgele Okuma Hızı">
                        <strong>{row.readSpeedLabel}</strong>
                      </td>
                      <td data-label="Hangi Modeller İçin Uygun?">{row.suitableFor}</td>
                      <td data-label="Kritik Not">{row.criticalNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="colibri-callout">
              <strong>Boş Disk Alanı &amp; SSD Ömrü:</strong> Colibri indirme boyutunun{' '}
              <strong>%2 fazlası + 2 GB tampon alan</strong> ister (ör. 17,7 GB model için ~20 GB boş alan).
              Disk akışı <strong>salt-okunurdur (read-only)</strong>. Otomatik RAM bütçeleme toplam RAM&apos;in{' '}
              <code className="colibri-inline-code">%90 - 2 GB</code> kısmını kullanır; sistemi swap&apos;a
              düşürmemek ve uzun akışlarda soğutmasız NVMe sıcaklığını (thermal throttling) izlemek yeterlidir.
            </div>
          </section>

          {/* 2. RAM + Disk Karar Matrisi */}
          <section className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">Hızlı Karar Matrisi</span>
              <h2 className="colibri-section-title">RAM + Disk Türüne Göre En Mantıklı Seçim</h2>
            </div>

            <div
              className="colibri-table-wrap"
              tabIndex={0}
              role="region"
              aria-labelledby="matrix-caption"
            >
              <table className="colibri-table">
                <caption id="matrix-caption">
                  Kendi bilgisayarının RAM satırına bakıp disk türüne göre doğrudan seçim yapabilirsin
                </caption>
                <thead>
                  <tr>
                    <th>Bilgisayarının RAM&apos;i</th>
                    <th>HDD veya SATA SSD Varsa</th>
                    <th>Tek NVMe SSD Varsa</th>
                    <th>NVMe + Harici GPU (8-24 GB VRAM)</th>
                  </tr>
                </thead>
                <tbody>
                  {DECISION_MATRIX.map((row) => (
                    <tr
                      key={row.ramTier}
                      className={ramFilter === row.ramTier ? 'is-highlighted' : undefined}
                    >
                      <th>{row.ramLabel}</th>
                      <td data-label="HDD veya SATA SSD">{row.hddSata}</td>
                      <td data-label="Tek NVMe SSD">{row.singleNvme}</td>
                      <td data-label="NVMe + Harici GPU">{row.nvmeGpu}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. Tüm Modeller: Filtrelenebilir Tam Teknik Katalog */}
          <section id="detay-teknik-katalog" className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">Detaylı Teknik Katalog</span>
              <h2 className="colibri-section-title">
                Tüm Modeller ({filteredCatalogModels.length} / {FULL_CATALOG_MODELS.length})
              </h2>
            </div>

            <p className="colibri-lead">
              <strong>RAM sütunu:</strong> İlk sayı modelin <strong>açılabileceği en düşük RAM</strong>,
              ikinci sayı ise <strong>ölçüldüğü gibi rahat çalıştığı RAM</strong> değeridir.{' '}
              <strong>Test makineleri:</strong> (A) Ryzen 7 PRO 8700GE, 64 GB DDR5, NVMe, Radeon 780M ·
              (C) RTX 3070 8 GB · (D) i5-13500, 62 GB RAM, RTX PRO 4000 24 GB, çift NVMe.
            </p>

            <div className="colibri-filter-panel">
              <div className="colibri-filter-group" role="group" aria-label="Model grubu">
                <span className="colibri-filter-label">Grup:</span>
                {(
                  [
                    { id: 'all', label: 'Tümü (29)' },
                    { id: 'ram', label: 'A. RAM Hızlı (14)' },
                    { id: 'ssd', label: 'B. SSD Akışlı Dev (11)' },
                    { id: 'extra', label: 'C. Görsel & Karar (4)' },
                  ] as const
                ).map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    className="colibri-filter-btn"
                    aria-pressed={catalogGroup === g.id}
                    onClick={() => setCatalogGroup(g.id)}
                  >
                    {g.label}
                  </button>
                ))}
              </div>

              <div className="colibri-filter-group" role="group" aria-label="RAM filtresi">
                <span className="colibri-filter-label">RAM&apos;in:</span>
                {RAM_FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className="colibri-filter-btn"
                    aria-pressed={ramFilter === opt.id}
                    onClick={() => setRamFilter(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="colibri-filter-group" role="group" aria-label="Disk türü filtresi">
                <span className="colibri-filter-label">Disk Türün:</span>
                {DISK_FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className="colibri-filter-btn"
                    aria-pressed={diskFilter === opt.id}
                    onClick={() => setDiskFilter(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="colibri-filter-group">
                <span className="colibri-filter-label">Model Ara:</span>
                <input
                  type="search"
                  className="colibri-search-input"
                  value={catalogQuery}
                  onChange={(e) => setCatalogQuery(e.target.value)}
                  placeholder="ör. qwen3-coder, bonsai, glm-5.2, deepseek..."
                  aria-label="Model adı veya ID ara"
                />
              </div>
            </div>

            <div
              className="colibri-table-wrap"
              tabIndex={0}
              role="region"
              aria-labelledby="full-catalog-caption"
            >
              <table className="colibri-table">
                <caption id="full-catalog-caption">
                  Colibri Resmi Model Kataloğu — İndirme Boyutu, RAM, Disk ve Resmi Ölçülen Hızlar (tok/sn)
                </caption>
                <thead>
                  <tr>
                    <th>Model Adı</th>
                    <th>Kurulum ID (--model)</th>
                    <th>İndirme / Boş Disk</th>
                    <th>RAM (Min / Rahat)</th>
                    <th>Disk / Tür</th>
                    <th>Resmi Ölçülen Hız</th>
                    <th>Kullanım / Lisans Notu</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCatalogModels.map((m) => (
                    <tr key={`${m.group}-${m.name}`}>
                      <th>{m.name}</th>
                      <td data-label="Kurulum ID">
                        <code className="colibri-inline-code">{m.modelId}</code>
                      </td>
                      <td data-label="İndirme / Boş Disk">
                        {m.downloadSize}
                        {m.freeDisk ? ` (Boş: ${m.freeDisk})` : ''}
                      </td>
                      <td data-label="RAM (Min / Rahat)">{m.ramMinComfort}</td>
                      <td data-label="Disk / Tür">{m.diskReq ?? m.type}</td>
                      <td data-label="Resmi Ölçülen Hız">{m.speed}</td>
                      <td data-label="Kullanım Notu">{m.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="colibri-bar-note">
              Not: Manuel kurulumla gelen <code className="colibri-inline-code">OLMoE 7B</code> modeli 8 GB
              RAM ve 7 GB disk ister, CPU&apos;da 22-23 tok/sn hız verir.
            </p>
          </section>

          {/* 4. Hangi İşletim Sistemi ve GPU Ne Sağlar? */}
          <section className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">Donanım Hızlandırma</span>
              <h2 className="colibri-section-title">Hangi İşletim Sistemi ve GPU Ne Sağlar?</h2>
            </div>

            <div className="colibri-check-grid">
              {GPU_OS_NOTES.map((note) => (
                <article key={note.title} className="colibri-check-card">
                  <strong>{note.title}</strong>
                  <p>{note.body}</p>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      {/* =========================================================
          VIEW 3: DETAYLI KURULUM REHBERİ (DOSYA 3)
         ========================================================= */}
      {view === 'setup' && (
        <>
          {/* 0. Başlamadan Önce 1 Dakikalık Kontrol */}
          <section className="bento-card colibri-section">
            <div className="colibri-section-head">
              <div>
                <span className="colibri-eyebrow">Adım Adım Kurulum</span>
                <h1 className="colibri-section-title">
                  Colibri Detaylı Kurulum ve Kullanım Rehberi (Windows, macOS, Linux)
                </h1>
              </div>
              <a
                href="/downloads/colibri-kurulum-rehberi.md"
                download="colibri-kurulum-rehberi.md"
                className="colibri-btn colibri-btn--ghost"
              >
                <Download size={14} /> Rehberi .md İndir
              </a>
            </div>

            <p className="colibri-lead">
              C, derleyici veya yapay zeka kurulumu bilmen gerekmez; adımlar baştan sona takip edilebilir ve
              istenirse tek seferde geri alınabilir.
            </p>

            <div className="colibri-check-grid">
              <div className="colibri-check-card">
                <strong>1. RAM</strong>
                <p>
                  En az <strong>8 GB RAM</strong> gerekir (rahat kullanım ve büyük modeller için 16 GB ve
                  üzeri önerilir).
                </p>
              </div>
              <div className="colibri-check-card">
                <strong>2. Boş Disk Alanı</strong>
                <p>
                  Başlangıç modelleri için en az <strong>22 GB boş alan</strong> bulundur (en hafif test
                  modeli <code className="colibri-inline-code">bonsai-4b</code> 1,2 GB, kodlama modeli{' '}
                  <code className="colibri-inline-code">qwen3-coder-q3</code> 13,8 GB, büyük SSD akışlı
                  modeller 80 GB ile 1,56 TB arası yer ister).
                </p>
              </div>
              <div className="colibri-check-card">
                <strong>3. İşlemci</strong>
                <p>
                  Hazır sürümler 2013 sonrası (AVX2 destekli) işlemciler içindir. Daha eski işlemciler için
                  aşağıdaki Sorun Giderme tablosundaki çözümü uygula.
                </p>
              </div>
              <div className="colibri-check-card">
                <strong>4. Ekran Kartı (GPU)</strong>
                <p>
                  Zorunlu değildir. Yalnızca işlemciyle (CPU) çalışır; harici NVIDIA/AMD/Intel kartın veya
                  uyumlu entegre GPU&apos;n varsa hızlandırma için otomatik devreye girer.
                </p>
              </div>
            </div>
          </section>

          {/* 1. En Kolay Yol: Tek Adımlı Otomatik Kurulum */}
          <section className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">Yöntem 1 · Önerilen</span>
              <h2 className="colibri-section-title">Tek Adımlı Otomatik Kurulum</h2>
            </div>

            <p className="colibri-lead">
              Bu yöntem bilgisayarının RAM&apos;ini, RAM bant genişliğini, disk türünü (NVMe / SATA SSD / HDD)
              ve ekran kartını kendi ölçer, hangi modelin ne hızda çalışacağını tahmini olarak listeler,
              motoru hazırlar, modeli indirir ve tarayıcıda sohbeti açar.
            </p>

            <div>
              <div className="colibri-tablist" role="tablist" aria-label="Detaylı kurulum işletim sistemi">
                {(['windows', 'macos', 'linux'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    id={`setup-tab-${tab}`}
                    aria-selected={osTab === tab}
                    className="colibri-tab"
                    onClick={() => setOsTab(tab)}
                  >
                    {tab === 'windows' ? 'Windows (10 / 11)' : tab === 'macos' ? 'macOS (Apple Silicon / Intel)' : 'Linux (Ubuntu / Debian)'}
                  </button>
                ))}
              </div>

              <div role="tabpanel" aria-labelledby="setup-tab-windows" hidden={osTab !== 'windows'}>
                <div className="colibri-tabpanel-inner">
                  <ol className="colibri-step-list">
                    <li>
                      <a
                        href={COLIBRI_LINKS.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'var(--cobalt-dark)', textDecoration: 'underline' }}
                      >
                        github.com/JustVugg/colibri
                      </a>{' '}
                      sayfasına gir. Yeşil <strong>Code</strong> butonuna tıkla, <strong>Download ZIP</strong>{' '}
                      seç ve dosyayı bir klasöre çıkar (örneğin <code className="colibri-inline-code">C:\colibri</code>).
                    </li>
                    <li>
                      Klasörün içindeki <code className="colibri-inline-code">START-HERE.bat</code> dosyasına
                      çift tıkla. Python 3 kurulu değilse <code className="colibri-inline-code">winget</code>{' '}
                      üzerinden otomatik kurmayı teklif eder.
                    </li>
                    <li>
                      Açılan pencerede bilgisayarının donanım özeti ve sığan modellerin listesi çıkar. Önerilen
                      1 numaralı modeli seçmek için yalnızca <strong>Enter</strong> tuşuna basman yeterlidir.
                    </li>
                  </ol>

                  <CodeBlock
                    id="setup-win-git"
                    label="Git ile indirmek istersen (PowerShell)"
                    code={`git clone https://github.com/JustVugg/colibri.git\ncd colibri`}
                    copiedId={copiedId}
                    onCopy={handleCopy}
                  />

                  <CodeBlock
                    id="setup-win-cmds"
                    label="İndirmeden Önce Test Et, Disk Seç veya Belirli Model Kur"
                    code={`# Bilgisayarına uyan modelleri gör\n.\\START-HERE.bat --list\n\n# Modelleri D: NVMe diskine indir\n.\\START-HERE.bat --dir D:\\colibri-models\n\n# Doğrudan belirli bir modeli (ör. qwen3-coder-q3) kur\n.\\START-HERE.bat --model qwen3-coder-q3 --dir D:\\colibri-models`}
                    copiedId={copiedId}
                    onCopy={handleCopy}
                  />
                </div>
              </div>

              <div role="tabpanel" aria-labelledby="setup-tab-macos" hidden={osTab !== 'macos'}>
                <div className="colibri-tabpanel-inner">
                  <p className="colibri-lead">
                    Önce derleme ve OpenMP araçlarını kur (Homebrew kurulu olmalıdır):
                  </p>
                  <CodeBlock
                    id="setup-macos"
                    label="macOS Terminal"
                    code={`xcode-select --install\nbrew install libomp git python\ngit clone https://github.com/JustVugg/colibri.git\ncd colibri\n./start-here.sh`}
                    copiedId={copiedId}
                    onCopy={handleCopy}
                  />
                  <div className="colibri-callout">
                    <strong>Apple Silicon (M1/M2/M3/M4/M5) Notu:</strong> Metal hızlandırmasını kullanmak için
                    Yöntem 2&apos;deki hazır macOS sürümünü indirip{' '}
                    <code className="colibri-inline-code">COLI_METAL=1</code> ile çalıştırabilir veya kaynak
                    koddan <code className="colibri-inline-code">METAL=1</code> ile derleyebilirsin.
                  </div>
                </div>
              </div>

              <div role="tabpanel" aria-labelledby="setup-tab-linux" hidden={osTab !== 'linux'}>
                <div className="colibri-tabpanel-inner">
                  <CodeBlock
                    id="setup-linux"
                    label="Ubuntu / Debian"
                    code={`sudo apt update\nsudo apt install -y git python3 build-essential\ngit clone https://github.com/JustVugg/colibri.git\ncd colibri\n./start-here.sh`}
                    copiedId={copiedId}
                    onCopy={handleCopy}
                  />
                  <p className="colibri-lead">
                    Diğer Linux dağıtımlarında aynı 3 paketin (<code className="colibri-inline-code">git</code>,{' '}
                    <code className="colibri-inline-code">python3</code>, C derleyici +{' '}
                    <code className="colibri-inline-code">make</code> + OpenMP) karşılığını kurman yeterlidir.
                  </p>
                </div>
              </div>
            </div>

            <CodeBlock
              id="setup-output"
              label="Kurulum Bittikten Sonra Görünen Adresler"
              code={`Starting colibri\n  Browser:             http://127.0.0.1:8000/\n  OpenAI base URL:     http://127.0.0.1:8000/v1\n  Anthropic base URL:  http://127.0.0.1:8000\n  stop: press Ctrl+C here (or close this window)`}
              copiedId={copiedId}
              onCopy={handleCopy}
            />

            <p className="colibri-lead">
              <strong>Sonraki günlerde tekrar açmak için:</strong> Yeniden{' '}
              <code className="colibri-inline-code">START-HERE.bat</code> (veya{' '}
              <code className="colibri-inline-code">./start-here.sh</code>) çalıştırman yeterlidir. Tekrar
              indirme veya derleme yapmadan doğrudan açılır.
            </p>

            <div
              className="colibri-table-wrap"
              tabIndex={0}
              role="region"
              aria-labelledby="flags-caption"
            >
              <table className="colibri-table">
                <caption id="flags-caption">Faydalı Kurulum Parametreleri</caption>
                <thead>
                  <tr>
                    <th>Parametre</th>
                    <th>Ne İşe Yarar?</th>
                  </tr>
                </thead>
                <tbody>
                  {SETUP_FLAGS.map((row) => (
                    <tr key={row.flag}>
                      <th>
                        <code className="colibri-inline-code">{row.flag}</code>
                      </th>
                      <td data-label="Ne İşe Yarar?">{row.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 2. Hazır Sürüm (Releases) ve Windows CUDA */}
          <section className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">Yöntem 2 · Derleyici Yok</span>
              <h2 className="colibri-section-title">
                Hazır Sürüm (Releases) ve Windows NVIDIA RTX 30 / 40 / 50 CUDA Paketi
              </h2>
            </div>

            <ol className="colibri-step-list">
              <li>
                <a
                  href={COLIBRI_LINKS.releases}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--cobalt-dark)', textDecoration: 'underline' }}
                >
                  github.com/JustVugg/colibri/releases
                </a>{' '}
                sayfasından işletim sistemine uygun ana arşivi indir (Windows için{' '}
                <code className="colibri-inline-code">colibri-&lt;surum&gt;-windows-x86_64.zip</code>) ve bir
                klasöre aç. Bu paket hem CPU hem de Vulkan (AMD / Intel / NVIDIA) hızlandırmasını hazır içerir.
              </li>
              <li>
                <strong>NVIDIA RTX 30, 40 veya 50 serisi ekran kartın varsa</strong> (Compute Capability 8.0+):
                Aynı Releases sayfasından{' '}
                <code className="colibri-inline-code">colibri-&lt;surum&gt;-windows-x86_64-cuda.zip</code>{' '}
                dosyasını da indirip <strong>aynı klasörün üzerine aç</strong>. Bu ek paket{' '}
                <code className="colibri-inline-code">coli_cuda.dll</code> ve{' '}
                <code className="colibri-inline-code">cudart64_12.dll</code> dosyalarını getirir;{' '}
                <strong>dev NVIDIA CUDA Toolkit kurmana gerek kalmaz</strong>, güncel NVIDIA sürücüsü yeterlidir.
              </li>
              <li>
                Bilgisayarında Python 3 kurulu olduğundan emin ol (kurarken{' '}
                <strong>&quot;Add python.exe to PATH&quot;</strong> kutusunu işaretle).
              </li>
            </ol>

            <div className="colibri-callout colibri-callout--warn">
              <strong>Önemli Windows Notu:</strong> Klasördeki{' '}
              <code className="colibri-inline-code">colibri.exe</code> dosyasına çift tıklama!{' '}
              <code className="colibri-inline-code">.exe</code> dosyaları model yolu bekleyen saf C
              motorlarıdır; doğrudan tıklarsan pencere anlık açılıp kapanır. Başlatıcı olarak her zaman{' '}
              <code className="colibri-inline-code">coli.cmd</code> kullan:
            </div>

            <CodeBlock
              id="setup-releases-cmd"
              label="PowerShell — Hazır Sürüm Başlatma"
              code={`.\\coli.cmd setup\n\n# Veya mevcut bir modelle başlatmak için:\n.\\coli.cmd web --model D:\\colibri-models\\qwen3-coder`}
              copiedId={copiedId}
              onCopy={handleCopy}
            />
          </section>

          {/* 3. Yapay Zeka Kodlama Asistanına Kurdurma */}
          <section className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">Yöntem 3 · AI Ajanı ile</span>
              <h2 className="colibri-section-title">Yapay Zeka Kodlama Asistanına Kurdurma</h2>
            </div>

            <p className="colibri-lead">
              Bilgisayarında Claude Code, Antigravity, Cursor veya Codex gibi bir ajan kullanıyorsan kurulumu
              doğrudan ona yaptırabilirsin. Colibri&apos;nin ayrıca dahili MCP sunucusu da vardır (
              <code className="colibri-inline-code">coli mcp</code>).
            </p>

            <CodeBlock
              id="setup-ai-prompt"
              label="Ajana Vereceğin Hazır Komut"
              code={
                'https://github.com/JustVugg/colibri reposundaki docs/AI_SETUP.md adımlarını izleyerek bu bilgisayara colibri kur. Model indirmeden veya sistem paketi kurmadan önce bana sor.'
              }
              copiedId={copiedId}
              onCopy={handleCopy}
            />
          </section>

          {/* 4. Günlük Kullanım, API, GGUF İçe Aktarma ve İleri Ayarlar */}
          <section className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">Günlük Kullanım &amp; İleri İpuçları</span>
              <h2 className="colibri-section-title">Temel Komutlar, API Bağlantısı ve Hız Ayarları</h2>
            </div>

            <p className="colibri-lead">
              Windows&apos;ta <code className="colibri-inline-code">c\coli.cmd</code>, macOS/Linux&apos;ta{' '}
              <code className="colibri-inline-code">./c/coli</code> (hazır pakette direkt{' '}
              <code className="colibri-inline-code">coli.cmd</code> veya{' '}
              <code className="colibri-inline-code">python3 coli</code>) kullanılır:
            </p>

            <CodeBlock
              id="setup-daily-cmds"
              label="Temel Colibri Komutları"
              code={`coli web    --model /yol/model      # Sunucu + tarayıcı sohbet arayüzünü açar\ncoli tui    --model /yol/model      # Terminal içinde tam ekran sohbet + canlı monitör + uzman haritası\ncoli chat   --model /yol/model      # Klasik satır satır terminal sohbeti\ncoli serve  --model /yol/model      # Sadece yerel API sunucusunu başlatır\ncoli status                         # Kurulu modeli, çalışma durumunu ve son hız ölçümünü gösterir\ncoli stop                           # Arka planda çalışan Colibri sunucusunu durdurur\ncoli doctor --model /yol/model      # Eksik dosya/kütüphane var mı salt-okunur kontrol eder\ncoli plan   --model /yol/model      # Modelin ne kadarının VRAM, RAM ve SSD'de duracağını gösterir\ncoli tune   --model /yol/model      # Kendi makinen için en hızlı güvenli ayarları ölçüp kaydeder`}
              copiedId={copiedId}
              onCopy={handleCopy}
            />

            <div className="colibri-check-grid">
              <div className="colibri-check-card">
                <strong>OpenAI Uyumlu Araçlar (Cursor, Continue, Open WebUI)</strong>
                <p>
                  Base URL: <code className="colibri-inline-code">http://127.0.0.1:8000/v1</code> · Model
                  adı: <code className="colibri-inline-code">coli status</code> çıktısındaki ID · API Key:
                  Boş olmayan herhangi bir metin (ör. <code className="colibri-inline-code">local</code>).
                </p>
              </div>
              <div className="colibri-check-card">
                <strong>Anthropic Uyumlu Araçlar (Claude Code vb.)</strong>
                <p>
                  Base URL: <code className="colibri-inline-code">http://127.0.0.1:8000</code> (uç nokta{' '}
                  <code className="colibri-inline-code">/v1/messages</code>).
                </p>
              </div>
            </div>

            <div>
              <h3 style={{ margin: '0 0 8px', fontSize: 16 }}>
                Elindeki .gguf Dosyasını Dönüştürmeden Kullanma
              </h3>
              <p className="colibri-lead" style={{ marginBottom: 10 }}>
                Ollama / LM Studio / Hugging Face üzerinden daha önce indirdiğin uyumlu bir{' '}
                <code className="colibri-inline-code">.gguf</code> dosyan varsa yeniden sıkıştırmadan hemen
                yanına <code className="colibri-inline-code">.colibri</code> dizini oluşturup doğrudan açar:
              </p>
              <CodeBlock
                id="setup-gguf-import"
                label="GGUF İçe Aktar"
                code={'coli import D:\\modeller\\Qwen3-Coder-30B-A3B-Instruct-UD-Q4_K_XL.gguf'}
                copiedId={copiedId}
                onCopy={handleCopy}
              />
            </div>

            <div>
              <h3 style={{ margin: '0 0 8px', fontSize: 16 }}>Büyük Modellerde Hızı Artıran 2 Gerçek Ayar</h3>
              <ol className="colibri-step-list" style={{ marginBottom: 12 }}>
                <li>
                  <strong>Top-P ayarı (<code className="colibri-inline-code">--topp 0.85</code>):</strong>{' '}
                  Diskten akan büyük modellerde (GLM-5.2 gibi) her tokenda diskten daha az uzman baytı
                  okunmasını sağlar; resmi rehbere göre kaliteyi düşürmeden hızı artırır.
                </li>
                <li>
                  <strong>İki NVMe diskin varsa (<code className="colibri-inline-code">COLI_MODEL_MIRROR</code>):</strong>{' '}
                  Modelin kopyasını ikinci bir bağımsız NVMe diske koyduğunda Colibri okumayı iki diske böler
                  (resmi testte <strong>+%37,5</strong> hız artışı ölçülmüştür):
                </li>
              </ol>
              <CodeBlock
                id="setup-mirror"
                label="PowerShell — Çift NVMe Aynalama"
                code={`$env:COLI_MODEL_MIRROR = 'E:\\colibri-models\\glm52_i4'\n.\\coli.cmd chat --model 'D:\\colibri-models\\glm52_i4'`}
                copiedId={copiedId}
                onCopy={handleCopy}
              />
            </div>
          </section>

          {/* 5. Sorun Giderme */}
          <section className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">Sorun Giderme</span>
              <h2 className="colibri-section-title">Sık Karşılaşılan Sorunlar ve Net Çözümleri</h2>
            </div>

            <div
              className="colibri-table-wrap"
              tabIndex={0}
              role="region"
              aria-labelledby="troubleshoot-caption"
            >
              <table className="colibri-table">
                <caption id="troubleshoot-caption">Kurulum ve Çalıştırma Sorunları</caption>
                <thead>
                  <tr>
                    <th>Sorun</th>
                    <th>Nedeni ve Net Çözümü</th>
                  </tr>
                </thead>
                <tbody>
                  {TROUBLESHOOT_ROWS.map((row) => (
                    <tr key={row.issue}>
                      <th>{row.issue}</th>
                      <td data-label="Çözüm">{row.solution}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 6. Temiz Kaldırma (Rollback) */}
          <section className="bento-card colibri-section">
            <div>
              <span className="colibri-eyebrow">Temiz Kaldırma (Rollback)</span>
              <h2 className="colibri-section-title">Beğenmezsen 3 Adımda Tamamen Kaldır</h2>
            </div>

            <p className="colibri-lead">
              Colibri sistem kayıt defterine (registry) veya sistem klasörlerine dağınık servis kurmaz:
            </p>

            <ol className="colibri-step-list">
              <li>
                Çalışan sunucuyu durdur: Windows&apos;ta{' '}
                <code className="colibri-inline-code">c\coli.cmd stop</code> (veya açık terminalde{' '}
                <code className="colibri-inline-code">Ctrl+C</code>), macOS/Linux&apos;ta{' '}
                <code className="colibri-inline-code">./c/coli stop</code>.
              </li>
              <li>
                Model klasörünü sil (en çok yer kaplayan kısım): Varsayılan konum{' '}
                <code className="colibri-inline-code">C:\Users\&lt;KullaniciAdin&gt;\colibri-models</code>{' '}
                (macOS/Linux: <code className="colibri-inline-code">~/colibri-models</code>) veya{' '}
                <code className="colibri-inline-code">--dir</code> ile seçtiğin klasör.
              </li>
              <li>
                İndirdiğin <code className="colibri-inline-code">colibri</code> klasörünü sil.
              </li>
            </ol>
          </section>
        </>
      )}
        </>
      )}

      {/* BÖLÜM 9: ALT BİLGİ VE RESMİ KAYNAKLAR (Tüm sekmelerde ortak) */}
      <footer className="bento-card colibri-footer-card">
        <div className="colibri-section-head">
          <div>
            <span className="colibri-eyebrow">Resmi Kaynaklar &amp; Hazırlayan</span>
            <h2 className="colibri-section-title" style={{ fontSize: 20 }}>
              Hazırlayan: Burak Öksüz (@burakoksuz.tech)
            </h2>
          </div>
          <span className="colibri-credit">
            Görsel &amp; Benchmark Kaynağı: {COLIBRI_LINKS.sourceCredit}
          </span>
        </div>

        <div className="colibri-footer-links">
          <a
            href={COLIBRI_LINKS.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="colibri-btn colibri-btn--ghost"
          >
            <GitHubIcon size={15} /> GitHub Deposu <ExternalLink size={14} />
          </a>
          <a
            href={COLIBRI_LINKS.releases}
            target="_blank"
            rel="noopener noreferrer"
            className="colibri-btn colibri-btn--ghost"
          >
            Hazır Sürümler (Releases) <ExternalLink size={14} />
          </a>
          <a
            href={COLIBRI_LINKS.site}
            target="_blank"
            rel="noopener noreferrer"
            className="colibri-btn colibri-btn--ghost"
          >
            Resmi Proje Sitesi <ExternalLink size={14} />
          </a>
          <a
            href={COLIBRI_LINKS.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="colibri-btn colibri-btn--ghost"
          >
            Topluluk Discord <ExternalLink size={14} />
          </a>
          <a
            href="/downloads/colibri-ram-ssd-uyum-tablosu.md"
            download="colibri-ram-ssd-uyum-tablosu.md"
            className="colibri-btn colibri-btn--ghost"
          >
            <Download size={14} /> RAM/SSD Tablosu (.md)
          </a>
          <a
            href="/downloads/colibri-kurulum-rehberi.md"
            download="colibri-kurulum-rehberi.md"
            className="colibri-btn colibri-btn--ghost"
          >
            <Download size={14} /> Kurulum Rehberi (.md)
          </a>
        </div>
      </footer>

      {/* Lightbox Modal for Diagrams & Screenshots */}
      {lightbox && (
        <div
          className="colibri-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
        >
          <div className="colibri-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="colibri-lightbox-bar">
              <div>
                <strong style={{ display: 'block', fontSize: 14 }}>{lightbox.title}</strong>
                <span className="colibri-credit">Kaynak: {COLIBRI_LINKS.sourceCredit}</span>
              </div>
              <button
                type="button"
                className="colibri-lightbox-close"
                onClick={() => setLightbox(null)}
                aria-label="Görseli kapat"
              >
                <X size={18} />
              </button>
            </div>
            <div className="colibri-lightbox-body">
              <img src={lightbox.src} alt={lightbox.title} />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
