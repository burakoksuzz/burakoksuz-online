import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Box,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  Info,
  Maximize2,
  Sparkles,
  Terminal,
  X,
  XCircle,
} from 'lucide-react';
import { SITE_PROFILE } from './siteData';
import './sculta.css';

interface ScultaPageProps {
  onBackHome: () => void;
}

type SetupTabId = 'claude' | 'codex' | 'antigravity' | 'rust';

interface GalleryItem {
  id: string;
  title: string;
  tag: string;
  src: string;
  rawUrl: string;
  desc: string;
}

interface LightboxState {
  title: string;
  src: string;
  desc: string;
  galleryIndex?: number;
}

const SCULTA_GITHUB = 'https://github.com/wrong-nebula/sculta';
const SCULTA_SITE = 'https://sculta.org';
const GUIDE_FILE_URL = '/downloads/sculta-kurulum-rehberi.md';
const GUIDE_FILE_NAME = 'sculta-kurulum-rehberi.md';

const TRUST_CARDS = [
  {
    value: '27.800+ GitHub Yıldızı',
    sub: 'Aktif açık kaynak',
  },
  {
    value: '~1,7 MB Native / ~0,8 MB WASM',
    sub: 'Blender ~953 MB yerine',
  },
  {
    value: 'Sıfır GPU Gerekli',
    sub: "CPU'da ~2,8 ms'de 4 açılı önizleme",
  },
  {
    value: '3D Yazıcıya Hazır Çıktı',
    sub: '.stl, .step, .glb, .3mf, .obj',
  },
];

const BENCHMARK_ROWS = [
  {
    metric: 'Kurulum Boyutu',
    blender: 'Headless Blender ~953 MB',
    sculta: '~1,7 MB (native) / ~0,8 MB (WASM)',
    diff: '~560x daha küçük',
  },
  {
    metric: 'Açılış Süresi',
    blender: 'Headless Blender ~1.306 ms',
    sculta: '~15 ms',
    diff: '~77-80x daha hızlı',
  },
  {
    metric: 'RAM Tüketimi',
    blender: 'Headless Blender ~223 MB',
    sculta: '6-14 MB',
    diff: '~16-35x daha az',
  },
  {
    metric: 'GPU Gereksinimi',
    blender: 'Blender ağır render',
    sculta: 'Sıfır GPU, dahili 4 açılı önizleme (~2,8 ms)',
    diff: "CPU'da 4 açı",
  },
];

const PIPE_SNIPPET = 'flange = box(4, 2, 0.4) | bevel(0.1) | cut(cyl(0.5, 1))';

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'steel-flange',
    title: 'Çelik Montaj Flanşı (5 Delikli CSG)',
    tag: '.step / .glb',
    src: '/images/sculta/01_steel_flange.png',
    rawUrl: 'https://raw.githubusercontent.com/wrong-nebula/sculta/main/assets/launch/01_steel_flange.png',
    desc: 'Tek komut zinciriyle delik açılmış su geçirmez çelik flanş (.step / .glb uyumlu).',
  },
  {
    id: 'titanium-bolt',
    title: 'Titanyum Cıvata (Helisel Diş)',
    tag: '.3mf / .glb',
    src: '/images/sculta/02_titanium_bolt.png',
    rawUrl: 'https://raw.githubusercontent.com/wrong-nebula/sculta/main/assets/launch/02_titanium_bolt.png',
    desc: 'Altıgen baş ve helisel vida dişiyle doğrudan 3D baskıya hazır parça (.3mf / .glb).',
  },
  {
    id: 'copper-loft-duct',
    title: 'Bakır Geçiş Kanalı (Kareden Daireye Loft)',
    tag: 'Loft / CAD',
    src: '/images/sculta/03_copper_loft_duct.png',
    rawUrl: 'https://raw.githubusercontent.com/wrong-nebula/sculta/main/assets/launch/03_copper_loft_duct.png',
    desc: 'Altı kare, üstü dairesel geçişli parametrik havalandırma kanalı.',
  },
  {
    id: 'terracotta-mug',
    title: 'Kulplu Kupa (Kabuk + Kulp)',
    tag: 'Shell + CSG',
    src: '/images/sculta/04_terracotta_mug.png',
    rawUrl: 'https://raw.githubusercontent.com/wrong-nebula/sculta/main/assets/launch/04_terracotta_mug.png',
    desc: 'İçi oyulmuş gövde ve kulp birleşimiyle üretilmiş kupa modeli.',
  },
  {
    id: 'sculta-plaque',
    title: '3D Kabartma Plaka (SCULTA Yazılı)',
    tag: 'Bevel + Text',
    src: '/images/sculta/05_sculta_plaque.png',
    rawUrl: 'https://raw.githubusercontent.com/wrong-nebula/sculta/main/assets/launch/05_sculta_plaque.png',
    desc: 'Pahlı taban üzerine 3 boyutlu kabartma yazı eklenmiş örnek plaka.',
  },
  {
    id: 'beveled-enclosure',
    title: 'Pahlı Elektronik Kutusu (Beveled Enclosure)',
    tag: 'Enclosure',
    src: '/images/sculta/06_beveled_enclosure.png',
    rawUrl: 'https://raw.githubusercontent.com/wrong-nebula/sculta/main/assets/launch/06_beveled_enclosure.png',
    desc: 'Dikey köşeleri pahlanmış, içi oyuk elektronik muhafaza kutusu.',
  },
];

const SETUP_TABS: Array<{
  id: SetupTabId;
  label: string;
  logos: string[];
  fileHint: string;
  lang: string;
  note: string;
  code: string;
}> = [
  {
    id: 'claude',
    label: 'Claude Code',
    logos: ['/logos/claude.webp'],
    fileHint: 'Terminal komutu',
    lang: 'bash',
    note: 'Tek komutla Sculta MCP sunucusunu Claude Code ortamına ekler.',
    code: 'claude mcp add sculta -- npx -y -p sculta-3d sculta-mcp',
  },
  {
    id: 'codex',
    label: 'Codex CLI',
    logos: ['/logos/chatgpt.png'],
    fileHint: '~/.codex/config.toml',
    lang: 'toml',
    note: 'OpenAI Codex CLI yapılandırma dosyasına aşağıdaki bloğu ekle.',
    code: `[mcp_servers.sculta]
command = "npx"
args = ["-y", "-p", "sculta-3d", "sculta-mcp"]`,
  },
  {
    id: 'antigravity',
    label: 'Antigravity / Cursor',
    logos: ['/logos/antigravity.png', '/logos/cursor.svg'],
    fileHint: 'mcp_config.json / .cursor/mcp.json',
    lang: 'json',
    note: 'Google Antigravity veya Cursor MCP ayar dosyasına bu JSON bloğunu ekle.',
    code: `{
  "mcpServers": {
    "sculta": {
      "command": "npx",
      "args": ["-y", "-p", "sculta-3d", "sculta-mcp"]
    }
  }
}`,
  },
  {
    id: 'rust',
    label: 'Saf Rust Derleme',
    logos: ['/logos/rust.svg'],
    fileHint: 'İsteğe bağlı · Native binary',
    lang: 'bash',
    note: 'Node.js yerine yerel Rust ikili dosyasını kendin derlemek istersen:',
    code: `git clone https://github.com/wrong-nebula/sculta.git
cd sculta
cargo build --release`,
  },
];

const FIRST_MODEL_PROMPT =
  'Bağlı olan Sculta MCP sunucusunu kullan. 40x20x4 mm ölçülerinde, kenarları 1 mm pahlı (bevel), ortasında 5 mm delik bulunan bir montaj flanşı oluştur. Ekran kartı kullanmadan 4 açılı önizleme al, parçayı kendin kontrol et ve sorun yoksa su geçirmez (watertight) .stl ile .step dosyalarını ./cikti/ klasörüne kaydet.';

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
    <div className="sculta-codebox">
      <div className="sculta-codebox-bar">
        <span className="sculta-codebox-lang">{label}</span>
        <button
          type="button"
          className={`sculta-copy-btn ${isCopied ? 'is-copied' : ''}`}
          onClick={() => onCopy(id, code)}
          aria-label={`${label} içeriğini kopyala`}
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

export default function ScultaPage({ onBackHome }: ScultaPageProps) {
  const [activeTab, setActiveTab] = useState<SetupTabId>('claude');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const tabRefs = useRef<Record<SetupTabId, HTMLButtonElement | null>>({
    claude: null,
    codex: null,
    antigravity: null,
    rust: null,
  });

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

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const selectTab = (nextId: SetupTabId, shouldFocus = false) => {
    setActiveTab(nextId);
    const btn = tabRefs.current[nextId];
    if (btn) {
      btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (shouldFocus) btn.focus();
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    const lastIdx = SETUP_TABS.length - 1;
    let targetIdx: number | null = null;
    if (e.key === 'ArrowRight') targetIdx = currentIdx === lastIdx ? 0 : currentIdx + 1;
    else if (e.key === 'ArrowLeft') targetIdx = currentIdx === 0 ? lastIdx : currentIdx - 1;
    else if (e.key === 'Home') targetIdx = 0;
    else if (e.key === 'End') targetIdx = lastIdx;

    if (targetIdx !== null) {
      e.preventDefault();
      selectTab(SETUP_TABS[targetIdx].id, true);
    }
  };

  // Sync native <dialog> top-layer modal state + Safari light-dismiss fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightbox) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightbox]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setLightbox(null);
    };
    dialog.addEventListener('close', handleClose);

    // Fallback for browsers without native `closedby="any"` support (e.g. Safari)
    const handleBackdropClick = (event: MouseEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isDialogContent) {
        dialog.close();
      }
    };
    dialog.addEventListener('click', handleBackdropClick);

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleBackdropClick);
    };
  }, []);

  const navigateLightbox = (dir: -1 | 1) => {
    setLightbox((current) => {
      if (!current || typeof current.galleryIndex !== 'number') return current;
      const nextIdx = (current.galleryIndex + dir + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      const nextItem = GALLERY_ITEMS[nextIdx];
      return {
        title: nextItem.title,
        src: nextItem.src,
        desc: nextItem.desc,
        galleryIndex: nextIdx,
      };
    });
  };

  return (
    <main key="sculta-page" className="bento-shell bento-page-transition sculta-page">
      {/* Breadcrumb */}
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} /> Ana sayfaya dön
        </button>
        <span>/</span>
        <span className="bento-keyword-pill">#SCULTA</span>
      </div>

      {/* BÖLÜM 1: HERO (ÜST ALAN) */}
      <section className="bento-card sculta-hero" aria-labelledby="sculta-hero-title">
        <div className="sculta-hero-top">
          <div className="sculta-hero-copy">
            <div className="sculta-badge-row">
              <span className="sculta-badge">
                <Box size={13} /> Açık Kaynak · GPL-3.0 · Saf Rust · MCP Destekli
              </span>
            </div>

            <h1 id="sculta-hero-title" className="sculta-hero-title">
              1 GB&apos;lık Blender&apos;a Rakip 1,7 MB Rust 3D Motoru: Sculta
            </h1>

            <p className="sculta-hero-sub">
              İnsanlar tıklayıp çizsin diye değil, yapay zeka ajanları tek satır komutla hatasız
              3D model ve CAD parçası üretsin diye yazılmış açık kaynaklı motor (eski adıyla Forma).
            </p>

            <div className="sculta-cta-row">
              <button
                type="button"
                className="bento-btn-primary sculta-cta-btn"
                onClick={() => scrollToSection('sculta-kurulum')}
              >
                <Terminal size={15} /> 1 Dakikada Kur ve Bağla <ArrowDown size={14} />
              </button>
              <button
                type="button"
                className="sculta-btn-outline sculta-cta-btn"
                onClick={() => scrollToSection('sculta-prompt')}
              >
                <Sparkles size={15} /> İlk 3D Model Prompt&apos;u
              </button>
              <a
                href={GUIDE_FILE_URL}
                download={GUIDE_FILE_NAME}
                className="sculta-btn-md sculta-cta-btn"
              >
                <Download size={15} /> Sculta Kurulum MD İndir
              </a>
            </div>

            <div className="sculta-md-note">
              <FileText size={15} />
              <span>
                <strong>Kurulum MD Dokümanı</strong> · Dosyayı indirip Claude Code, Codex,
                Antigravity veya Cursor sohbetine bırak ve &apos;Bunu kur&apos; de, kurulumu kendisi
                yapsın.
              </span>
            </div>

            <div className="sculta-ext-links">
              <a
                href={SCULTA_GITHUB}
                target="_blank"
                rel="noreferrer"
                className="sculta-ext-link"
              >
                <GitHubIcon size={14} /> GitHub Deposu <ArrowUpRight size={13} />
              </a>
              <a
                href={SCULTA_SITE}
                target="_blank"
                rel="noreferrer"
                className="sculta-ext-link"
              >
                <ExternalLink size={14} /> Resmi Site (sculta.org) <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <figure className="sculta-hero-visual">
            <button
              type="button"
              className="sculta-figure-btn"
              onClick={() =>
                setLightbox({
                  title: 'Blender vs Sculta Genel Bakış',
                  src: '/images/sculta/readme_hero.png',
                  desc: "Sculta'nın resmi GitHub deposundan Blender vs Sculta genel bakış görseli.",
                })
              }
              aria-label="Blender vs Sculta genel bakış görselini büyüt"
            >
              <img
                src="/images/sculta/readme_hero.png"
                alt="Blender ve Sculta 3D motoru genel bakış karşılaştırması"
                fetchPriority="high"
                width={1200}
                height={675}
                className="sculta-hero-img"
              />
              <span className="sculta-zoom-pill">
                <Maximize2 size={13} /> Büyüt
              </span>
            </button>
            <figcaption className="sculta-figcaption">
              Resmi depo görseli · Büyütmek için görsele tıkla
            </figcaption>
          </figure>
        </div>

        {/* Hızlı Güven Kartları (4 küçük kart) */}
        <div className="sculta-trust-grid" aria-label="Öne çıkan teknik veriler">
          {TRUST_CARDS.map((card) => (
            <div key={card.value} className="sculta-trust-card">
              <strong className="sculta-trust-value">{card.value}</strong>
              <span className="sculta-trust-sub">{card.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* BÖLÜM 2: NEDEN BLENDER YERİNE SCULTA? */}
      <section className="sculta-section" aria-labelledby="sculta-why-title">
        <div className="sculta-section-head">
          <span className="bento-section-eyebrow">NEDEN BLENDER YERİNE SCULTA?</span>
          <h2 id="sculta-why-title" className="sculta-section-title">
            Asıl Olay Boyutu Değil, Yapay Zekanın Hata Yapmaması
          </h2>
          <p className="sculta-section-desc">
            Normalde bir AI ajanına 3D model çizdirmek için bilgisayara ağır Blender kurup yüzlerce
            satır kırılgan Python (<code>bpy</code>) kodu yazdırman gerekir. Ajan tek bir köşe
            numarasını şaşırdığında tüm model bozulur, hem zamanın hem token limitin gider. Sculta,
            anlamsal seçiciler (<code>top_rim</code>, <code>vertical</code>, <code>sides</code>) ve
            tek satırlık Sculta-Pipe komut diliyle bunu çözer.
          </p>
        </div>

        <article className="bento-card sculta-bench-card">
          <div className="sculta-bench-head">
            <span className="bento-chip">
              <Cpu size={12} /> Geliştirici Benchmark&apos;ı
            </span>
            <span className="sculta-bench-hint">Headless Blender vs Sculta</span>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="sculta-bench-caption"
            className="sculta-table-wrap"
          >
            <table className="sculta-bench-table">
              <caption id="sculta-bench-caption" className="sculta-sr-only">
                Headless Blender ve Sculta geliştirici benchmark karşılaştırma tablosu
              </caption>
              <thead>
                <tr>
                  <th scope="col">Kriter</th>
                  <th scope="col">Headless Blender</th>
                  <th scope="col">Sculta</th>
                  <th scope="col">Fark</th>
                </tr>
              </thead>
              <tbody>
                {BENCHMARK_ROWS.map((row) => (
                  <tr key={row.metric}>
                    <th scope="row">{row.metric}</th>
                    <td className="sculta-td-muted">{row.blender}</td>
                    <td className="sculta-td-strong">{row.sculta}</td>
                    <td>
                      <span className="sculta-diff-pill">{row.diff}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="sculta-pipe-block">
            <div className="sculta-pipe-meta">
              <strong>Tek Satır Sculta-Pipe Örneği</strong>
              <span>Yüzlerce satır Python yerine zincirlenebilir tek satırlık CAD komutu</span>
            </div>
            <CodeBlock
              id="pipe-example"
              label="Sculta-Pipe"
              code={PIPE_SNIPPET}
              copiedId={copiedId}
              onCopy={handleCopy}
            />
          </div>

          <figure className="sculta-quad-figure">
            <button
              type="button"
              className="sculta-figure-btn"
              onClick={() =>
                setLightbox({
                  title: 'Sıfır GPU 4 Açılı Önizleme & Anlamsal Seçiciler',
                  src: '/images/sculta/readme_quad_views.png',
                  desc: "Sculta'nın CPU'da ~2,8 ms'de ürettiği 4 açılı teknik önizleme ve anlamsal seçiciler.",
                })
              }
              aria-label="Sıfır GPU 4 açılı önizleme görselini büyüt"
            >
              <img
                src="/images/sculta/readme_quad_views.png"
                alt="Sculta sıfır GPU 4 açılı önizleme ve anlamsal seçiciler"
                loading="lazy"
                width={1200}
                height={675}
                className="sculta-quad-img"
              />
              <span className="sculta-zoom-pill">
                <Maximize2 size={13} /> Büyüt
              </span>
            </button>
            <figcaption className="sculta-figcaption">
              Sıfır GPU 4 Açılı Önizleme &amp; Anlamsal Seçiciler (<code>top_rim</code>,{' '}
              <code>vertical</code>, <code>sides</code>)
            </figcaption>
          </figure>
        </article>
      </section>

      {/* BÖLÜM 3: SCULTA İLE ÜRETİLMİŞ GERÇEK 3D ÖRNEKLER (6'LI GALERİ) */}
      <section className="sculta-section" aria-labelledby="sculta-gallery-title">
        <div className="sculta-section-head">
          <span className="bento-section-eyebrow">GERÇEK ÇIKTILAR · 6 MODEL</span>
          <h2 id="sculta-gallery-title" className="sculta-section-title">
            Sıfır GPU ile Üretilmiş Gerçek Sculta 3D Modelleri
          </h2>
          <p className="sculta-section-desc">
            Aşağıdaki 6 modelin tamamı Sculta&apos;nın resmi GitHub deposundan alınmış gerçek, su
            geçirmez (3D yazıcıya hazır) çıktılardır. Her görselde ekran kartı kullanmadan üretilen
            4 açılı teknik önizleme (Ön, Sağ, Üst, İzometrik) görünür.
          </p>
        </div>

        <div className="sculta-gallery-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <article key={item.id} className="bento-card sculta-gallery-card">
              <button
                type="button"
                className="sculta-gallery-thumb-btn"
                onClick={() =>
                  setLightbox({
                    title: item.title,
                    src: item.src,
                    desc: item.desc,
                    galleryIndex: idx,
                  })
                }
                aria-label={`${item.title} görselini büyüt`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="sculta-gallery-img"
                />
                <span className="sculta-zoom-pill">
                  <Maximize2 size={13} /> İncele
                </span>
              </button>
              <div className="sculta-gallery-body">
                <div className="sculta-gallery-top">
                  <h3>{item.title}</h3>
                  <span className="sculta-gallery-tag">{item.tag}</span>
                </div>
                <p>{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BÖLÜM 4: TÜM AI ARAÇLARINA KURULUM (SEKMELİ KOD ALANI) */}
      <section id="sculta-kurulum" className="sculta-section" aria-labelledby="sculta-setup-title">
        <div className="sculta-section-head">
          <span className="bento-section-eyebrow">1 DAKİKADA KUR VE BAĞLA</span>
          <h2 id="sculta-setup-title" className="sculta-section-title">
            Tüm AI Araçlarına Kurulum (MCP)
          </h2>
          <div className="sculta-prereq-note">
            <Info size={16} />
            <span>
              <strong>Ön gereksinim:</strong> Bilgisayarında <strong>Node.js 18+</strong> varsa
              Rust kurmana gerek yok; <code>npx</code> üzerinden sıfır derlemeyle doğrudan çalışır.
            </span>
          </div>
        </div>

        <article className="bento-card sculta-setup-card">
          <div
            className="sculta-tablist"
            role="tablist"
            aria-label="AI aracı kurulum sekmeleri"
          >
            {SETUP_TABS.map((tab, idx) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`sculta-tab-${tab.id}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  className="sculta-tab-btn"
                  onClick={() => selectTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <span className="sculta-tab-logos" aria-hidden="true">
                    {tab.logos.map((logoSrc) => (
                      <img
                        key={logoSrc}
                        src={logoSrc}
                        alt=""
                        width={18}
                        height={18}
                        className="sculta-tab-logo"
                      />
                    ))}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="sculta-tabpanels">
            {SETUP_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <div
                  key={tab.id}
                  role="tabpanel"
                  aria-labelledby={`sculta-tab-${tab.id}`}
                  hidden={!isSelected}
                  className="sculta-tabpanel"
                >
                  <div className="sculta-tabpanel-inner">
                    <div className="sculta-tabpanel-head">
                      <p className="sculta-tabpanel-note">{tab.note}</p>
                      <span className="sculta-file-pill">{tab.fileHint}</span>
                    </div>
                    <CodeBlock
                      id={`setup-${tab.id}`}
                      label={`${tab.label} · ${tab.lang}`}
                      code={tab.code}
                      copiedId={copiedId}
                      onCopy={handleCopy}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      {/* BÖLÜM 5: İLK 3D MODELİNİ ÜRET (KOPYALANABİLİR PROMPT) */}
      <section id="sculta-prompt" className="sculta-section" aria-labelledby="sculta-prompt-title">
        <div className="sculta-section-head">
          <span className="bento-section-eyebrow">İLK TEST · KOPYALA &amp; YAPIŞTIR</span>
          <h2 id="sculta-prompt-title" className="sculta-section-title">
            İlk 3D Modelini Üret
          </h2>
          <p className="sculta-section-desc">
            Kurulum bittikten sonra Claude Code, Codex veya Antigravity sohbetine şu promptu
            yapıştırıp 4 açılı önizleme ve 3D yazıcı çıktısını hemen test edebilirsin:
          </p>
        </div>

        <article className="bento-card sculta-prompt-card">
          <div className="sculta-prompt-bar">
            <span className="bento-chip">
              <Sparkles size={12} /> Hazır Test Prompt&apos;u
            </span>
            <button
              type="button"
              className={`bento-btn-primary sculta-prompt-copy-btn ${
                copiedId === 'first-prompt' ? 'is-copied' : ''
              }`}
              onClick={() => handleCopy('first-prompt', FIRST_MODEL_PROMPT)}
            >
              {copiedId === 'first-prompt' ? <Check size={15} /> : <Copy size={15} />}
              <span>{copiedId === 'first-prompt' ? 'Prompt Kopyalandı' : 'Promptu Kopyala'}</span>
            </button>
          </div>
          <blockquote className="sculta-prompt-text">{FIRST_MODEL_PROMPT}</blockquote>
        </article>
      </section>

      {/* BÖLÜM 6: KİM İÇİN UYGUN, NE DEĞİLDİR? (DÜRÜST SINIRLAR) */}
      <section className="sculta-section" aria-labelledby="sculta-limits-title">
        <div className="sculta-section-head">
          <span className="bento-section-eyebrow">DÜRÜST SINIRLAR</span>
          <h2 id="sculta-limits-title" className="sculta-section-title">
            Kim İçin Uygun, Ne Değildir?
          </h2>
        </div>

        <div className="sculta-limits-grid">
          <article className="bento-card sculta-limit-card sculta-limit-card--good">
            <div className="sculta-limit-head">
              <CheckCircle2 size={20} className="sculta-icon-good" />
              <h3>Ne için mükemmel?</h3>
            </div>
            <p>
              3D yazıcı parçaları, mekanik/CAD bileşenleri, hızlı prototipleme, token yakmadan
              parametrik 3D modeller.
            </p>
          </article>

          <article className="bento-card sculta-limit-card sculta-limit-card--not">
            <div className="sculta-limit-head">
              <XCircle size={20} className="sculta-icon-not" />
              <h3>Ne değildir?</h3>
            </div>
            <p>
              Fotorealistik sinema karakteri veya organik heykel/film animasyonu için
              Blender&apos;ın tamamen yerini almaz; asıl gücü parametrik/CAD modelleme ve AI ajan
              hızıdır.
            </p>
          </article>
        </div>
      </section>

      {/* BÖLÜM 7: KAYNAKLAR VE ALT BİLGİ */}
      <section className="sculta-section" aria-label="Kaynaklar ve alt bilgi">
        <article className="bento-card sculta-footer-card">
          <div className="sculta-footer-links-row">
            <div className="sculta-footer-author">
              <span>Hazırlayan</span>
              <a
                href={SITE_PROFILE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="sculta-author-link"
              >
                Burak Öksüz ({SITE_PROFILE.instagramHandle}) <ArrowUpRight size={14} />
              </a>
            </div>
            <div className="sculta-footer-ext">
              <a
                href={SCULTA_GITHUB}
                target="_blank"
                rel="noreferrer"
                className="sculta-ext-link"
              >
                <GitHubIcon size={14} /> Resmi GitHub <ArrowUpRight size={13} />
              </a>
              <a
                href={SCULTA_SITE}
                target="_blank"
                rel="noreferrer"
                className="sculta-ext-link"
              >
                <ExternalLink size={14} /> Resmi Web (sculta.org) <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </article>
      </section>

      {/* Native <dialog> Lightbox with light-dismiss (closedby="any" + Safari fallback) */}
      <dialog
        ref={dialogRef}
        className="sculta-lightbox"
        aria-labelledby="sculta-lightbox-title"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {lightbox && (
          <div className="sculta-lightbox-inner">
            <div className="sculta-lightbox-bar">
              <div>
                <h3 id="sculta-lightbox-title">{lightbox.title}</h3>
                <p>{lightbox.desc}</p>
              </div>
              <button
                type="button"
                className="sculta-lightbox-close"
                onClick={() => setLightbox(null)}
                aria-label="Görsel önizlemeyi kapat"
              >
                <X size={18} />
              </button>
            </div>

            <div className="sculta-lightbox-stage">
              <img src={lightbox.src} alt={lightbox.title} className="sculta-lightbox-img" />
            </div>

            {typeof lightbox.galleryIndex === 'number' && (
              <div className="sculta-lightbox-nav">
                <button
                  type="button"
                  className="sculta-lightbox-nav-btn"
                  onClick={() => navigateLightbox(-1)}
                >
                  <ChevronLeft size={16} /> Önceki Model
                </button>
                <span className="sculta-lightbox-counter">
                  {lightbox.galleryIndex + 1} / {GALLERY_ITEMS.length}
                </span>
                <button
                  type="button"
                  className="sculta-lightbox-nav-btn"
                  onClick={() => navigateLightbox(1)}
                >
                  Sonraki Model <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </main>
  );
}
