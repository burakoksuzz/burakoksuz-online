import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { copyText } from './clipboard';
import {
  CATEGORIES,
  CONTEXT_SHARE,
  CUMULATIVE_USD,
  EXAMPLES,
  QUALITY,
  TOTALS,
} from './cavemanData';

interface CavemanPageProps {
  onBackHome: () => void;
  onNavigate: (id: string) => void;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function CountUp({
  value,
  decimals = 1,
  prefix = '',
  active,
  reduced,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  active: boolean;
  reduced: boolean;
}) {
  const [display, setDisplay] = useState(reduced ? value : 0);

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 700);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced, value]);

  return (
    <span>
      {prefix}
      {display.toFixed(decimals).replace('.', ',')}
    </span>
  );
}

function ArmLegend() {
  return (
    <div className="cv-legend" aria-label="Koşul renkleri">
      <span className="cv-legend-item">
        <span className="cv-dot cv-dot--a" /> A · Düz
      </span>
      <span className="cv-legend-item">
        <span className="cv-dot cv-dot--b" /> B · Caveman
      </span>
      <span className="cv-legend-item">
        <span className="cv-dot cv-dot--c" /> C · Kısa ve öz
      </span>
    </div>
  );
}

const ARM_DETAILS = {
  A: {
    badge: 'A',
    title: 'Düz Claude Code',
    short: 'Boş klasör, ek talimat yok.',
    output: '83.880',
    total: '5.485.668',
    cost: '$3,78',
    judge: '4,81 / 5',
    tests: '22/22',
  },
  B: {
    badge: 'B',
    title: 'Caveman kurulu',
    short: 'v5.1.0 skill + 4 hook aktif.',
    output: '65.725 (−%21,6)',
    total: '5.503.344 (+%0,3)',
    cost: '$4,11 (+%8,9)',
    judge: '4,83 / 5',
    tests: '22/22',
  },
  C: {
    badge: 'C',
    title: 'Tek satır talimat',
    short: 'CLAUDE.md: "Kısa ve öz cevap ver."',
    output: '54.725 (−%34,8)',
    total: '5.206.435 (−%5,1)',
    cost: '$3,39 (−%10,2)',
    judge: '4,58 / 5',
    tests: '22/22',
  },
} as const;

type ChartTab = 'compare' | 'why' | 'categories' | 'cumulative';

export default function CavemanPage({ onBackHome, onNavigate }: CavemanPageProps) {
  const reduced = useReducedMotion();
  const kpiObs = useInView<HTMLElement>(0.15);

  const [selectedArm, setSelectedArm] = useState<'A' | 'B' | 'C'>('B');
  const [chartTab, setChartTab] = useState<ChartTab>('compare');
  const [metricTab, setMetricTab] = useState<'output' | 'total' | 'cost'>('output');
  const [exampleId, setExampleId] = useState<'q03' | 'w04' | 'a02'>('q03');
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const activeExample = useMemo(
    () => EXAMPLES.find((e) => e.id === exampleId) ?? EXAMPLES[0],
    [exampleId],
  );

  const handleCopyPrompt = async () => {
    try {
      await copyText('Kısa ve öz cevap ver.');
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 1800);
    } catch {
      setCopiedPrompt(false);
    }
  };

  // SVG line chart geometry
  const lineChart = useMemo(() => {
    const padL = 44;
    const padR = 52;
    const padT = 18;
    const padB = 30;
    const w = 640 - padL - padR;
    const h = 250 - padT - padB;
    const maxY = 4.5;
    const n = CUMULATIVE_USD.A.length;

    const toPoints = (arr: readonly number[]) =>
      arr
        .map((v, i) => {
          const x = padL + (i / (n - 1)) * w;
          const y = padT + (1 - v / maxY) * h;
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(' ');

    const x29 = padL + (28 / (n - 1)) * w;
    const lastX = padL + w;
    const yEndA = padT + (1 - CUMULATIVE_USD.A[n - 1] / maxY) * h;
    const yEndB = padT + (1 - CUMULATIVE_USD.B[n - 1] / maxY) * h;
    const yEndC = padT + (1 - CUMULATIVE_USD.C[n - 1] / maxY) * h;

    return {
      padL,
      padT,
      h,
      maxY,
      x29,
      lastX,
      ptsA: toPoints(CUMULATIVE_USD.A),
      ptsB: toPoints(CUMULATIVE_USD.B),
      ptsC: toPoints(CUMULATIVE_USD.C),
      yEndA,
      yEndB,
      yEndC,
    };
  }, []);

  const donutR = 54;
  const donutCirc = 2 * Math.PI * donutR;
  const outputArc = (CONTEXT_SHARE.outputPct / 100) * donutCirc;

  const metricConfig = useMemo(() => {
    if (metricTab === 'output') {
      return {
        max: TOTALS.A.output,
        bars: [
          { key: 'A' as const, label: 'A · Düz', value: '83.880', raw: TOTALS.A.output, delta: 'Referans' },
          { key: 'B' as const, label: 'B · Caveman', value: '65.725', raw: TOTALS.B.output, delta: '−%21,6' },
          { key: 'C' as const, label: 'C · Kısa ve öz', value: '54.725', raw: TOTALS.C.output, delta: '−%34,8' },
        ],
      };
    }
    if (metricTab === 'total') {
      return {
        max: TOTALS.B.total,
        bars: [
          { key: 'A' as const, label: 'A · Düz', value: '5.485.668', raw: TOTALS.A.total, delta: 'Referans' },
          { key: 'B' as const, label: 'B · Caveman', value: '5.503.344', raw: TOTALS.B.total, delta: '+%0,3' },
          { key: 'C' as const, label: 'C · Kısa ve öz', value: '5.206.435', raw: TOTALS.C.total, delta: '−%5,1' },
        ],
      };
    }
    return {
      max: TOTALS.B.usd,
      bars: [
        { key: 'A' as const, label: 'A · Düz', value: '$3,78', raw: TOTALS.A.usd, delta: 'Referans' },
        { key: 'B' as const, label: 'B · Caveman', value: '$4,11', raw: TOTALS.B.usd, delta: '+%8,9' },
        { key: 'C' as const, label: 'C · Kısa ve öz', value: '$3,39', raw: TOTALS.C.usd, delta: '−%10,2' },
      ],
    };
  }, [metricTab]);

  const maxExampleOut = useMemo(
    () => Math.max(...activeExample.arms.map((a) => a.output)),
    [activeExample],
  );

  const armDetail = ARM_DETAILS[selectedArm];

  return (
    <main key="caveman-page" className="ec-shell ec-page-transition">
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} /> Ana sayfaya dön
        </button>
        <span>/</span>
        <span className="bento-keyword-pill">#CAVEMAN</span>
        <span className="bento-keyword-pill">#TOKEN</span>
      </div>

      {/* 1. HERO */}
      <section className="ec-hero">
        <div className="ec-hero-head cv-hero-wrap">
          <div className="cv-hero-main">
            <div className="ec-avatar-row">
              <img src="/avatar/selam.webp" alt="Burak Öksüz" className="ec-avatar" />
              <div className="ec-eyebrow-pill">
                <span className="ec-cobalt-dot" />
                <span>174 ÇALIŞTIRMA · SONNET 5.5 · 3 ARALIK 2026</span>
              </div>
            </div>

            <h1 className="ec-title">
              Caveman, Claude’a gerçekten <span className="ec-title-accent">%75</span> token kazandırıyor mu?
            </h1>

            <p className="ec-subtitle">
              29 görev, 3 ayar, 2’şer tekrar. Aşağıdaki butonlarla test sonuçlarını ve grafikleri doğrudan incele.
            </p>

            <div className="ec-hero-cta-row">
              <button
                type="button"
                onClick={() => onNavigate('claude-token-direktifleri')}
                className="ec-btn-cobalt"
              >
                <Sparkles size={15} /> 10 Direktifi Gör <ArrowRight size={15} />
              </button>
              <a
                href="/downloads/caveman-test-raporu.md"
                download="caveman-test-raporu.md"
                className="ec-btn-ghost"
              >
                <Download size={15} /> Ham Rapor (.md)
              </a>
            </div>
          </div>

          <div className="cv-stamp-box" aria-label="Test hükmü: Abartı">
            <span className="cv-stamp">ABARTI</span>
            <p className="cv-stamp-note">
              Cevabı <strong>%21,6</strong> kısaltıyor ama toplam token’ı düşürmüyor (<strong>+%0,3</strong>), maliyeti <strong>+%8,9</strong> artırıyor.
            </p>
          </div>
        </div>
      </section>

      {/* 2. KPI ŞERİDİ (Sade: sadece rakam + kısa etiket) */}
      <section ref={kpiObs.ref} className="cv-section">
        <div className="cv-kpi-grid">
          <article className="bento-card cv-kpi-card">
            <span className="cv-kpi-label">B · Caveman çıktı</span>
            <div className="cv-kpi-val">
              <CountUp value={21.6} prefix="−%" active={kpiObs.inView} reduced={reduced} />
            </div>
          </article>

          <article className="bento-card cv-kpi-card">
            <span className="cv-kpi-label">B · Toplam token</span>
            <div className="cv-kpi-val">
              <CountUp value={0.3} prefix="+%" active={kpiObs.inView} reduced={reduced} />
            </div>
          </article>

          <article className="bento-card cv-kpi-card">
            <span className="cv-kpi-label">B · Fatura</span>
            <div className="cv-kpi-val cv-kpi-val--red">
              <CountUp value={8.9} prefix="+%" active={kpiObs.inView} reduced={reduced} />
            </div>
          </article>

          <article className="bento-card cv-kpi-card cv-kpi-card--winner">
            <span className="cv-kpi-label">C · “Kısa ve öz” fatura</span>
            <div className="cv-kpi-val cv-kpi-val--cobalt">
              <CountUp value={10.2} prefix="−%" active={kpiObs.inView} reduced={reduced} />
            </div>
          </article>
        </div>
      </section>

      {/* 3. İNTERAKTİF KOŞUL SEÇİCİ (Yeni sayfa açmaz, yerinde detay gösterir) */}
      <section className="cv-section">
        <article className="bento-card">
          <div className="cv-section-head" style={{ marginBottom: 14 }}>
            <div>
              <span className="bento-section-eyebrow">KOŞULLARI İNCELE</span>
              <h2 className="cv-h2">Bir ayara tıkla, 58 çalıştırma özetini gör</h2>
            </div>
          </div>

          <div className="cv-arm-tabs" role="tablist" aria-label="Test koşulları">
            {(['A', 'B', 'C'] as const).map((k) => {
              const item = ARM_DETAILS[k];
              const isSelected = selectedArm === k;
              return (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedArm(k)}
                  className={`cv-arm-tab ${isSelected ? 'is-active' : ''}`}
                >
                  <span className={`cv-arm-badge cv-arm-badge--${k.toLowerCase()}`}>{item.badge}</span>
                  <div className="cv-arm-tab-txt">
                    <strong>{item.title}</strong>
                    <span>{item.short}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="cv-arm-detail-strip">
            <div>
              <span>Çıktı Token</span>
              <strong>{armDetail.output}</strong>
            </div>
            <div>
              <span>Toplam Token</span>
              <strong>{armDetail.total}</strong>
            </div>
            <div>
              <span>Maliyet</span>
              <strong>{armDetail.cost}</strong>
            </div>
            <div>
              <span>Hakem</span>
              <strong>{armDetail.judge}</strong>
            </div>
            <div>
              <span>Kod Testleri</span>
              <strong>{armDetail.tests}</strong>
            </div>
          </div>
        </article>
      </section>

      {/* 4. İNTERAKTİF GRAFİK LABORATUVARI */}
      <section className="cv-section">
        <article className="bento-card">
          <div className="cv-section-head">
            <div>
              <span className="bento-section-eyebrow">İNTERAKTİF GRAFİKLER</span>
              <h2 className="cv-h2">Veriyi seç, grafiği gör</h2>
            </div>

            <div className="cv-chart-tabs" role="tablist" aria-label="Grafik seçimi">
              <button
                type="button"
                role="tab"
                aria-selected={chartTab === 'compare'}
                className={`ec-filter-pill ${chartTab === 'compare' ? 'is-active' : ''}`}
                onClick={() => setChartTab('compare')}
              >
                Karşılaştırma &amp; İddia
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={chartTab === 'why'}
                className={`ec-filter-pill ${chartTab === 'why' ? 'is-active' : ''}`}
                onClick={() => setChartTab('why')}
              >
                Neden Düşmedi?
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={chartTab === 'categories'}
                className={`ec-filter-pill ${chartTab === 'categories' ? 'is-active' : ''}`}
                onClick={() => setChartTab('categories')}
              >
                Kategoriler
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={chartTab === 'cumulative'}
                className={`ec-filter-pill ${chartTab === 'cumulative' ? 'is-active' : ''}`}
                onClick={() => setChartTab('cumulative')}
              >
                58 Adım Fatura ($)
              </button>
            </div>
          </div>

          {/* GRAFİK 1: KARŞILAŞTIRMA & İDDİA */}
          {chartTab === 'compare' && (
            <div className="cv-chart-panel">
              <div className="cv-panel-toolbar">
                <ArmLegend />
                <div className="ec-mode-switch" role="tablist" aria-label="Metrik">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={metricTab === 'output'}
                    className={`ec-mode-btn ${metricTab === 'output' ? 'is-active' : ''}`}
                    onClick={() => setMetricTab('output')}
                  >
                    Çıktı token
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={metricTab === 'total'}
                    className={`ec-mode-btn ${metricTab === 'total' ? 'is-active' : ''}`}
                    onClick={() => setMetricTab('total')}
                  >
                    Toplam token
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={metricTab === 'cost'}
                    className={`ec-mode-btn ${metricTab === 'cost' ? 'is-active' : ''}`}
                    onClick={() => setMetricTab('cost')}
                  >
                    Maliyet ($)
                  </button>
                </div>
              </div>

              <div className="cv-vbars">
                {metricConfig.bars.map((b) => {
                  const pct = Math.max(10, (b.raw / metricConfig.max) * 100);
                  return (
                    <div key={b.key} className="cv-vbar-col">
                      <div className="cv-vbar-top">
                        <strong>{b.value}</strong>
                        <span className={`cv-delta-pill cv-delta-pill--${b.key.toLowerCase()}`}>
                          {b.delta}
                        </span>
                      </div>
                      <div className="cv-vbar-stage">
                        <div
                          className={`cv-vbar-fill cv-vbar-fill--${b.key.toLowerCase()}`}
                          style={{ height: `${pct}%` }}
                        />
                      </div>
                      <div className="cv-vbar-label">{b.label}</div>
                    </div>
                  );
                })}
              </div>

              <div className="cv-claim-mini">
                <div className="cv-hbar-row">
                  <div className="cv-hbar-meta">
                    <span>Viral iddia</span>
                    <strong>%75</strong>
                  </div>
                  <div className="cv-hbar-track">
                    <div className="cv-hbar-fill cv-hbar-fill--dashed" style={{ width: '100%' }} />
                  </div>
                </div>
                <div className="cv-hbar-row">
                  <div className="cv-hbar-meta">
                    <span>En iyi kategori (soru-cevap çıktı)</span>
                    <strong>%43</strong>
                  </div>
                  <div className="cv-hbar-track">
                    <div className="cv-hbar-fill cv-hbar-fill--b" style={{ width: `${(43 / 75) * 100}%` }} />
                  </div>
                </div>
                <div className="cv-hbar-row">
                  <div className="cv-hbar-meta">
                    <span>Ortalama çıktı azalması</span>
                    <strong>%22</strong>
                  </div>
                  <div className="cv-hbar-track">
                    <div className="cv-hbar-fill cv-hbar-fill--b" style={{ width: `${(21.6 / 75) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* GRAFİK 2: NEDEN DÜŞMEDİ? */}
          {chartTab === 'why' && (
            <div className="cv-chart-panel cv-why-grid">
              <div className="cv-donut-box">
                <svg viewBox="0 0 150 150" className="cv-donut-svg" aria-label="%1,53 çıktı, %98,47 bağlam">
                  <circle cx="75" cy="75" r={donutR} fill="none" stroke="#e9ecf5" strokeWidth="18" />
                  <circle
                    cx="75"
                    cy="75"
                    r={donutR}
                    fill="none"
                    stroke="var(--cobalt)"
                    strokeWidth="18"
                    strokeLinecap="round"
                    strokeDasharray={`${outputArc} ${donutCirc}`}
                    transform="rotate(-90 75 75)"
                  />
                  <text x="75" y="72" textAnchor="middle" className="cv-donut-num">
                    %1,5
                  </text>
                  <text x="75" y="90" textAnchor="middle" className="cv-donut-cap">
                    çıktı payı
                  </text>
                </svg>
                <div className="cv-donut-legend">
                  <div>
                    <span className="cv-dot cv-dot--c" /> Çıktı: <strong>%1,53</strong>
                  </div>
                  <div>
                    <span className="cv-dot cv-dot--light" /> Bağlam: <strong>%98,47</strong>
                  </div>
                </div>
              </div>

              <div className="cv-reasons">
                <div className="cv-reason-item">
                  <span className="cv-reason-num">1</span>
                  <div>
                    <h3>Çıktı toplamın %1,53’ü</h3>
                    <p>Geri kalan %98,47 her çağrıda modele giden bağlam.</p>
                  </div>
                </div>

                <div className="cv-reason-item">
                  <span className="cv-reason-num">2</span>
                  <div>
                    <h3>Önbellek yazımı +%23 arttı</h3>
                    <p>Caveman oturuma ~{CONTEXT_SHARE.cavemanRuleTokens} token kural ekliyor; önbellek yazımı okumadan pahalı.</p>
                    <div className="cv-cache-bars">
                      <div className="cv-cache-row">
                        <span>A önbellek yazımı</span>
                        <div className="cv-cache-track">
                          <div
                            className="cv-cache-fill cv-cache-fill--a"
                            style={{ width: `${(TOTALS.A.cacheWrite / TOTALS.B.cacheWrite) * 100}%` }}
                          />
                        </div>
                        <strong>570.729</strong>
                      </div>
                      <div className="cv-cache-row">
                        <span>B önbellek yazımı</span>
                        <div className="cv-cache-track">
                          <div className="cv-cache-fill cv-cache-fill--b" style={{ width: '100%' }} />
                        </div>
                        <strong>701.837</strong>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="cv-reason-item">
                  <span className="cv-reason-num">3</span>
                  <div>
                    <h3>Ajan görevinde araç çağrıları baskın</h3>
                    <p>Ajan kategorisinde çıktı farkı yalnızca −%4,7.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* GRAFİK 3: KATEGORİLER */}
          {chartTab === 'categories' && (
            <div className="cv-chart-panel">
              <div className="cv-panel-toolbar">
                <ArmLegend />
                <span className="cv-chip-note">A’ya göre medyan çıktı değişimi</span>
              </div>

              <div className="cv-cat-list">
                {CATEGORIES.map((cat) => {
                  const wB = Math.min(100, (Math.abs(cat.bVsA) / 55) * 100);
                  const wC = Math.min(100, (Math.abs(cat.cVsA) / 55) * 100);
                  return (
                    <div key={cat.name} className={`cv-cat-row ${!cat.bRange ? 'is-summary' : ''}`}>
                      <div className="cv-cat-name">
                        <strong>{cat.name}</strong>
                        <span>{cat.count} prompt</span>
                      </div>

                      <div className="cv-cat-bars">
                        <div className="cv-neg-line">
                          <span className="cv-neg-tag">B</span>
                          <div className="cv-neg-track">
                            <div className="cv-neg-fill cv-neg-fill--b" style={{ width: `${wB}%` }} />
                          </div>
                          <strong className="cv-neg-val">
                            {cat.bVsA.toFixed(1).replace('.', ',')}%
                          </strong>
                        </div>

                        <div className="cv-neg-line">
                          <span className="cv-neg-tag">C</span>
                          <div className="cv-neg-track">
                            <div className="cv-neg-fill cv-neg-fill--c" style={{ width: `${wC}%` }} />
                          </div>
                          <strong className="cv-neg-val cv-neg-val--c">
                            {cat.cVsA.toFixed(1).replace('.', ',')}%
                          </strong>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* GRAFİK 4: 58 ADIM FATURA ($) */}
          {chartTab === 'cumulative' && (
            <div className="cv-chart-panel">
              <div className="cv-panel-toolbar">
                <ArmLegend />
                <span className="cv-chip-note">B, 29 promptun hiçbirinde C’den ucuz değildi</span>
              </div>

              <div className="cv-line-wrap">
                <svg
                  viewBox="0 0 640 250"
                  className="cv-line-svg is-visible"
                  role="img"
                  aria-label="58 adımda kümülatif maliyet: B $4,11, A $3,78, C $3,39"
                >
                  {[0, 1, 2, 3, 4].map((tick) => {
                    const y = lineChart.padT + (1 - tick / lineChart.maxY) * lineChart.h;
                    return (
                      <g key={tick}>
                        <line
                          x1={lineChart.padL}
                          y1={y}
                          x2={lineChart.lastX}
                          y2={y}
                          stroke="rgba(11,11,12,0.08)"
                          strokeWidth="1"
                        />
                        <text x={lineChart.padL - 8} y={y + 4} textAnchor="end" className="cv-axis-txt">
                          ${tick}
                        </text>
                      </g>
                    );
                  })}

                  <line
                    x1={lineChart.x29}
                    y1={lineChart.padT}
                    x2={lineChart.x29}
                    y2={lineChart.padT + lineChart.h}
                    stroke="rgba(11,11,12,0.22)"
                    strokeDasharray="4 4"
                    strokeWidth="1.2"
                  />
                  <text x={lineChart.x29 + 5} y={lineChart.padT + 12} className="cv-axis-txt">
                    29. adım
                  </text>

                  <text x={lineChart.padL} y={240} className="cv-axis-txt">
                    1
                  </text>
                  <text x={lineChart.x29} y={240} textAnchor="middle" className="cv-axis-txt">
                    29
                  </text>
                  <text x={lineChart.lastX} y={240} textAnchor="end" className="cv-axis-txt">
                    58
                  </text>

                  <polyline
                    fill="none"
                    stroke="#9aa0ab"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    points={lineChart.ptsA}
                  />
                  <polyline
                    fill="none"
                    stroke="#0b0b0c"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    points={lineChart.ptsB}
                  />
                  <polyline
                    fill="none"
                    stroke="#4f7cff"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    points={lineChart.ptsC}
                  />

                  <text x={lineChart.lastX + 6} y={lineChart.yEndB + 4} className="cv-end-txt cv-end-txt--b">
                    $4,11
                  </text>
                  <text x={lineChart.lastX + 6} y={lineChart.yEndA + 4} className="cv-end-txt cv-end-txt--a">
                    $3,78
                  </text>
                  <text x={lineChart.lastX + 6} y={lineChart.yEndC + 4} className="cv-end-txt cv-end-txt--c">
                    $3,39
                  </text>
                </svg>
              </div>
            </div>
          )}
        </article>
      </section>

      {/* 5. GERÇEK ÖRNEKLER + KALİTE */}
      <section className="cv-section">
        <article className="bento-card">
          <div className="cv-section-head">
            <div>
              <span className="bento-section-eyebrow">ÖRNEK &amp; KALİTE</span>
              <h2 className="cv-h2">Gerçek çalıştırmalar</h2>
            </div>

            <div className="ec-mode-switch" role="tablist" aria-label="Örnek seçimi">
              {EXAMPLES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  role="tab"
                  aria-selected={exampleId === ex.id}
                  className={`ec-mode-btn ${exampleId === ex.id ? 'is-active' : ''}`}
                  onClick={() => setExampleId(ex.id)}
                >
                  {ex.tabLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="cv-ex-prompt">
            <p>{activeExample.promptText}</p>
          </div>

          <div className="cv-ex-rows">
            {activeExample.arms.map((arm) => (
              <div key={arm.arm} className="cv-ex-row">
                <div className="cv-ex-arm">{arm.name}</div>
                <div className="cv-ex-bar-wrap">
                  <div
                    className={`cv-ex-bar cv-ex-bar--${arm.arm.toLowerCase()}`}
                    style={{ width: `${(arm.output / maxExampleOut) * 100}%` }}
                  />
                </div>
                <div className="cv-ex-stats">
                  <span>
                    <strong>{arm.output.toLocaleString('tr-TR')}</strong> çıktı
                  </span>
                  <span>{arm.usd}</span>
                  <span className="cv-score-pill">{arm.score}</span>
                </div>
              </div>
            ))}
          </div>

          <p className="cv-footnote">{activeExample.note}</p>

          <div className="cv-quality-strip">
            <div>
              <span>Kod testleri</span>
              <strong>22/22 · 22/22 · 22/22</strong>
            </div>
            <div>
              <span>Kör hakem (A / B / C)</span>
              <strong>
                {QUALITY.judgeScore.A.toFixed(2).replace('.', ',')} /{' '}
                {QUALITY.judgeScore.B.toFixed(2).replace('.', ',')} /{' '}
                {QUALITY.judgeScore.C.toFixed(2).replace('.', ',')}
              </strong>
            </div>
            <div>
              <span>Hatasız cevap</span>
              <strong>%83,3 · %91,7 · %94,4</strong>
            </div>
          </div>
        </article>
      </section>

      {/* 6. HÜKÜM & TEK SATIR */}
      <section className="cv-section">
        <article className="bento-card cv-verdict-card">
          <div className="cv-verdict-top">
            <span className="cv-stamp">ABARTI</span>
            <h2>Sonuç: Tek satır yeterli</h2>
          </div>
          <p className="cv-verdict-desc">
            Caveman cevabı kısaltıyor ama faturayı %8,9 artırıyor. Tek satırlık talimat ondan %20 daha kısa ve %21 daha ucuz.
          </p>

          <div className="cv-copy-box">
            <code>Kısa ve öz cevap ver.</code>
            <button
              type="button"
              className={`ec-copy-btn ${copiedPrompt ? 'is-copied' : ''}`}
              onClick={handleCopyPrompt}
            >
              {copiedPrompt ? (
                <>
                  <Check size={14} /> Kopyalandı
                </>
              ) : (
                <>
                  <Copy size={14} /> Kopyala
                </>
              )}
            </button>
          </div>

          <div className="cv-ext-inline">
            <span>Dış ölçümler:</span>
            <a
              href="https://blog.jetbrains.com/ai/2026/07/speak-to-ai-agents-like-cavemen-tosave-tokens/"
              target="_blank"
              rel="noreferrer"
            >
              JetBrains (−%8,5) <ExternalLink size={12} />
            </a>
            <a
              href="https://docs.caveman.so/caveman/benchmarks"
              target="_blank"
              rel="noreferrer"
            >
              Caveman Docs (%3) <ExternalLink size={12} />
            </a>
            <a
              href="https://github.com/JuliusBrussee/caveman"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ExternalLink size={12} />
            </a>
          </div>
        </article>
      </section>

      {/* 7. SINIRLAR (Açılır) */}
      <section className="cv-section">
        <details className="bento-card cv-limits">
          <summary className="cv-limits-summary">
            <span>Testin sınırları</span>
            <ChevronDown size={16} />
          </summary>
          <ul className="cv-limits-list">
            <li>Yalnız “kısa konuşma” skill’i test edildi (proxy / Read less hariç).</li>
            <li>Tek model (Claude Sonnet 5.5), 2 tekrar, tek hakem (Opus 5.5).</li>
            <li>Tek turlu headless oturumlar (<code>claude -p</code>), <code>CAVEMAN_DEFAULT_MODE=caveman</code>.</li>
            <li>Dolar değerleri API liste fiyatı karşılığıdır.</li>
          </ul>
        </details>
      </section>
    </main>
  );
}
