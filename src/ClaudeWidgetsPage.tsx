import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileCode2,
  Search,
  Smartphone,
  Sparkles,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { LiveWidgetPreview } from './LiveWidgetPreview';
import {
  HERO_HEADING,
  HERO_SUBTITLE,
  HOW_TO_STEPS,
  LIMITS_AND_TIPS,
  PAGE_DESCRIPTION,
  PAGE_SLUG,
  PAGE_TITLE,
  PROMPT_RULES,
  REQUIREMENTS,
  WIDGET_ITEMS,
  WIDGET_SECTIONS,
  ZIP_CTA_TEXT,
  ZIP_FILENAME,
  ZIP_SUMMARY,
  ZIP_URL,
  type WidgetItem,
  type WidgetSectionId,
} from './claudeWidgetData';
import { SITE_PROFILE } from './siteData';
import './claude-widgets.css';

interface ClaudeWidgetsPageProps {
  onBackHome: () => void;
}

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="6" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

interface WidgetCardProps {
  item: WidgetItem;
  deferRender: boolean;
  prefersReducedMotion: boolean;
}

function WidgetCard({
  item,
  deferRender,
  prefersReducedMotion,
}: WidgetCardProps) {
  const promptCodeId = `widget-prompt-${item.num}`;

  const invokerAttrs: Record<string, string> = {
    command: '--copy',
    commandfor: promptCodeId,
  };

  return (
    <article
      id={`widget-${item.num}`}
      className={`cw-card ${deferRender ? 'cw-card--deferred' : ''}`}
    >
      {/* Left: Glossy Animated & Interactive Live Widget Card */}
      <LiveWidgetPreview
        id={item.id}
        title={item.title}
        prefersReducedMotion={prefersReducedMotion}
      />

      {/* Right: Metadata + Copyable Ready Prompt */}
      <div className="cw-content-col">
        <div className="cw-card-meta">
          <span className="cw-num-pill">#{item.num}</span>
          <span className={`cw-source-pill cw-source-pill--${item.sourceKind}`}>
            {item.sourceKind === 'local' ? (
              <WifiOff size={13} aria-hidden="true" />
            ) : (
              <Wifi size={13} aria-hidden="true" />
            )}
            <span>Veri kaynağı: {item.source}</span>
          </span>
        </div>

        <h3 className="cw-card-title">
          {item.id}) {item.title}
        </h3>

        <p className="cw-card-purpose">{item.purpose}</p>

        <div className="cw-prompt-box">
          <div className="cw-prompt-bar">
            <span className="cw-prompt-label">
              <FileCode2 size={13} aria-hidden="true" />
              <span>Hazır Prompt</span>
            </span>

            <span className="cw-copy">
              <button
                type="button"
                className="cw-copy-btn"
                {...invokerAttrs}
              >
                <span className="cw-icon-copy" aria-hidden="true">
                  <Copy size={14} />
                </span>
                <span className="cw-icon-check" aria-hidden="true">
                  <Check size={14} />
                </span>
                <span>Promptu Kopyala</span>
              </button>
              <span className="cw-copy-tip" role="status" />
            </span>
          </div>

          <pre className="cw-prompt-pre" tabIndex={0}>
            <code id={promptCodeId}>{item.prompt}</code>
          </pre>
        </div>
      </div>
    </article>
  );
}

export default function ClaudeWidgetsPage({ onBackHome }: ClaudeWidgetsPageProps) {
  const [selectedSection, setSelectedSection] = useState<'ALL' | WidgetSectionId>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  // Sync page <title> and meta description
  useEffect(() => {
    const previousTitle = document.title;
    const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDesc = descEl?.getAttribute('content') ?? null;

    document.title = PAGE_TITLE;
    if (descEl) {
      descEl.setAttribute('content', PAGE_DESCRIPTION);
    }

    return () => {
      document.title = previousTitle;
      if (descEl && previousDesc !== null) {
        descEl.setAttribute('content', previousDesc);
      }
    };
  }, []);

  // Track prefers-reduced-motion live
  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  // Single-path Copy Button handler (Modern Web Guidance: Invoker Commands + click fallback)
  useEffect(() => {
    const timers = new WeakMap<HTMLElement, number>();
    let lastMessage = '';

    const report = (button: HTMLElement, ok: boolean) => {
      const tip = button.nextElementSibling as HTMLElement | null;
      const existing = timers.get(button);
      if (existing !== undefined) {
        window.clearTimeout(existing);
      }
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');

      let message = ok ? 'Kopyalandı' : 'Kopyalanamadı';
      if (message === lastMessage) {
        message += '\u00A0';
      }
      lastMessage = message;

      if (tip) {
        tip.textContent = '';
      }
      void button.offsetWidth;
      button.setAttribute(ok ? 'data-copied' : 'data-failed', '');

      window.requestAnimationFrame(() => {
        if (tip) {
          tip.textContent = message;
        }
      });

      const timeoutId = window.setTimeout(() => {
        button.removeAttribute('data-copied');
        button.removeAttribute('data-failed');
        if (tip) {
          tip.textContent = '';
        }
      }, 2000);
      timers.set(button, timeoutId);
    };

    const copyFromTarget = async (button: HTMLElement, target: HTMLElement) => {
      const text =
        target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement
          ? target.value
          : target.innerText.trim();
      if (!text) return;

      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(text);
        } else if (!legacyCopy(text)) {
          throw new Error('Copy failed');
        }
        report(button, true);
      } catch {
        if (legacyCopy(text)) {
          report(button, true);
        } else {
          report(button, false);
        }
      }
    };

    if ('CommandEvent' in window) {
      const onCommand = (event: Event) => {
        const cmdEvent = event as Event & {
          command?: string;
          source?: HTMLElement | null;
          target?: EventTarget | null;
        };
        if (
          cmdEvent.command?.startsWith('--copy') &&
          cmdEvent.source instanceof HTMLElement &&
          cmdEvent.target instanceof HTMLElement
        ) {
          void copyFromTarget(cmdEvent.source, cmdEvent.target);
        }
      };
      document.addEventListener('command', onCommand, true);
      return () => document.removeEventListener('command', onCommand, true);
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      const el = event.target instanceof Element ? event.target : null;
      const button = el?.closest<HTMLButtonElement>('button[command^="--copy"]');
      if (!button) return;
      const targetId = button.getAttribute('commandfor');
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (target) {
        void copyFromTarget(button, target);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return WIDGET_ITEMS.filter((item) => {
      const sectionMatch = selectedSection === 'ALL' || item.section === selectedSection;
      if (!sectionMatch) return false;
      if (!q) return true;
      const haystack = `${item.id} ${item.num} ${item.title} ${item.purpose} ${item.source} ${item.prompt}`.toLocaleLowerCase(
        'tr-TR',
      );
      return haystack.includes(q);
    });
  }, [selectedSection, searchQuery]);

  const groupedSections = useMemo(() => {
    return WIDGET_SECTIONS.map((sec) => ({
      ...sec,
      items: filteredItems.filter((item) => item.section === sec.id),
    })).filter((sec) => sec.items.length > 0);
  }, [filteredItems]);

  const sectionCounts = useMemo(() => {
    const counts: Record<WidgetSectionId, number> = { A: 0, B: 0, C: 0, D: 0 };
    for (const item of WIDGET_ITEMS) {
      counts[item.section] += 1;
    }
    return counts;
  }, []);

  let renderedCardIndex = 0;

  return (
    <main className="bento-shell bento-page-transition cw-page">
      {/* Breadcrumb */}
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} aria-hidden="true" /> Ana sayfaya dön
        </button>
        <span aria-hidden="true">/</span>
        <span className="bento-keyword-pill">#WIDGET</span>
        <span className="bento-keyword-pill bento-keyword-pill--slug">{PAGE_SLUG}</span>
      </div>

      {/* 1. Giriş ve Gereksinimler */}
      <header className="cw-hero">
        <div className="cw-eyebrow">
          <span className="cw-eyebrow-dot" aria-hidden="true" />
          <span>Claude Home Screen Widgets (Beta) · 36 Hareketli Örnek</span>
        </div>

        <h1 className="cw-title">{HERO_HEADING}</h1>
        <p className="cw-subtitle">{HERO_SUBTITLE}</p>

        <div className="cw-hero-actions">
          <a href={ZIP_URL} download={ZIP_FILENAME} className="cw-btn cw-btn--primary">
            <Download size={16} aria-hidden="true" />
            <span>{ZIP_CTA_TEXT}</span>
          </a>
          <button
            type="button"
            className="cw-btn cw-btn--secondary"
            onClick={() => {
              document.getElementById('widget-koleksiyonu')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>36 Örneği İncele</span>
            <ArrowDown size={15} aria-hidden="true" />
          </button>
        </div>
        <p className="cw-zip-note">
          Tek paket ({ZIP_FILENAME}): {ZIP_SUMMARY}
        </p>

        <div className="cw-req-wrap">
          <h2 className="cw-req-heading">Gereksinimler (Aralık 2026 Beta)</h2>
          <div className="cw-req-grid">
            {REQUIREMENTS.map((req, idx) => (
              <div key={req.label} className="cw-req-card">
                <span className="cw-req-icon" aria-hidden="true">
                  {idx === 0 ? (
                    <Sparkles size={16} />
                  ) : idx === 1 ? (
                    <Smartphone size={16} />
                  ) : (
                    <Check size={16} />
                  )}
                </span>
                <div>
                  <strong>{req.label}</strong>
                  <span>{req.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* 2. 3 Adımda Nasıl Yapılır? */}
      <section className="cw-section" aria-labelledby="cw-howto-heading">
        <div className="cw-section-head">
          <div>
            <span className="cw-kicker">Hızlı Başlangıç</span>
            <h2 id="cw-howto-heading" className="cw-section-title">
              3 Adımda Nasıl Yapılır?
            </h2>
          </div>
        </div>

        <ol className="cw-steps-grid">
          {HOW_TO_STEPS.map((item) => (
            <li key={item.step} className="cw-step-card">
              <span className="cw-step-num">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 3 - 6. 36 Widget Koleksiyonu */}
      <section id="widget-koleksiyonu" className="cw-collection" aria-label="36 Widget Örneği">
        <div className="cw-toolbar">
          <div className="cw-toolbar-top">
            <div>
              <span className="cw-kicker">36 Canlı Önizleme · Tek Tıkla Kopyala</span>
              <h2 className="cw-section-title">Tüm Widget Örnekleri ve Hazır Promptlar</h2>
            </div>

            <label className="cw-search">
              <Search size={15} aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Widget ara (kahve, hava, TCMB, 21)..."
                aria-label="Widget ve promptlarda ara"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="cw-search-clear"
                  onClick={() => setSearchQuery('')}
                  aria-label="Aramayı temizle"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </label>
          </div>

          <div className="cw-tabs" role="group" aria-label="Bölüm filtresi">
            <button
              type="button"
              className={`cw-tab ${selectedSection === 'ALL' ? 'is-active' : ''}`}
              aria-pressed={selectedSection === 'ALL'}
              onClick={() => setSelectedSection('ALL')}
            >
              <span>Tümü</span>
              <span className="cw-tab-count">({WIDGET_ITEMS.length})</span>
            </button>
            {WIDGET_SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                className={`cw-tab ${selectedSection === sec.id ? 'is-active' : ''}`}
                aria-pressed={selectedSection === sec.id}
                onClick={() => setSelectedSection(sec.id)}
              >
                <span>
                  Bölüm {sec.id} · {sec.shortLabel}
                </span>
                <span className="cw-tab-count">({sectionCounts[sec.id]})</span>
              </button>
            ))}
          </div>

          <div className="cw-result-meta" aria-live="polite">
            {filteredItems.length} / {WIDGET_ITEMS.length} widget gösteriliyor
          </div>
        </div>

        {groupedSections.length === 0 ? (
          <div className="cw-empty">
            <p>&ldquo;{searchQuery}&rdquo; aramasıyla eşleşen bir widget bulunamadı.</p>
            <button
              type="button"
              className="cw-btn cw-btn--secondary"
              onClick={() => {
                setSearchQuery('');
                setSelectedSection('ALL');
              }}
            >
              Tüm 36 Widget&apos;ı Göster
            </button>
          </div>
        ) : (
          groupedSections.map((group) => (
            <div key={group.id} id={`bolum-${group.id.toLowerCase()}`} className="cw-group">
              <div className="cw-group-head">
                <h2 className="cw-group-title">{group.heading}</h2>
                <span className="cw-group-range">{group.items.length} örnek</span>
              </div>

              <div className="cw-cards-stack">
                {group.items.map((item) => {
                  const idx = renderedCardIndex;
                  renderedCardIndex += 1;
                  return (
                    <WidgetCard
                      key={item.id}
                      item={item}
                      deferRender={idx >= 2}
                      prefersReducedMotion={prefersReducedMotion}
                    />
                  );
                })}
              </div>
            </div>
          ))
        )}
      </section>

      {/* 7. İyi Widget Promptu Yazmanın 6 Kuralı */}
      <section className="cw-section" aria-labelledby="cw-rules-heading">
        <div className="cw-section-head">
          <div>
            <span className="cw-kicker">Prompt Formülü</span>
            <h2 id="cw-rules-heading" className="cw-section-title">
              İyi Widget Promptu Yazmanın 6 Kuralı
            </h2>
          </div>
        </div>

        <ol className="cw-rules-grid">
          {PROMPT_RULES.map((rule, index) => (
            <li key={index} className="cw-rule-item">
              <span className="cw-rule-index">{index + 1}</span>
              <p>{rule}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 8. Bilerek Başla: Doğrulanmış 4 Sınır ve Teknik İpuçları */}
      <section className="cw-section cw-section--limits" aria-labelledby="cw-limits-heading">
        <div className="cw-section-head">
          <div>
            <span className="cw-kicker">Beta Gerçekleri</span>
            <h2 id="cw-limits-heading" className="cw-section-title">
              Bilerek Başla: Doğrulanmış 4 Sınır ve Teknik İpuçları
            </h2>
          </div>
        </div>

        <div className="cw-limits-grid">
          {LIMITS_AND_TIPS.map((entry) => (
            <article
              key={entry.label}
              className={`cw-limit-card cw-limit-card--${entry.kind}`}
            >
              <div className="cw-limit-head">
                <span className="cw-limit-badge">
                  {entry.kind === 'limit' ? 'Beta Sınırı' : 'Teknik İpucu'}
                </span>
                <h3>{entry.label}</h3>
              </div>
              <p>{entry.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 9. Alt Bölüm */}
      <section className="cw-bottom-cta" aria-labelledby="cw-bottom-heading">
        <div>
          <span className="cw-kicker">Tek Paket İndirme</span>
          <h2 id="cw-bottom-heading">Tüm 36 Promptu Tek Seferde İndir</h2>
          <p>{ZIP_SUMMARY}.</p>
        </div>

        <div className="cw-bottom-actions">
          <a href={ZIP_URL} download={ZIP_FILENAME} className="cw-btn cw-btn--primary">
            <Download size={16} aria-hidden="true" />
            <span>{ZIP_CTA_TEXT}</span>
          </a>

          <a
            href={SITE_PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cw-btn cw-btn--secondary"
          >
            <InstagramIcon size={15} />
            <span>Instagram: {SITE_PROFILE.instagramHandle}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <button type="button" className="cw-btn cw-btn--secondary" onClick={onBackHome}>
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Ana sayfaya dön</span>
          </button>
        </div>
      </section>
    </main>
  );
}
