import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Download,
  Film,
  Images,
  Search,
  Sparkles,
} from 'lucide-react';
import { copyText } from './clipboard';
import { matchesSearch } from './turkishText';
import { ANIMATION_PROMPTS, type AnimationPrompt } from './animationsData';
import { LIVE_DEMOS, LiveAnimationCanvas, type DemoKey } from './AnimationDemos';

const POST_SLIDES = [
  '/anim-posts/slayt-01.mp4',
  '/anim-posts/slayt-02.mp4',
  '/anim-posts/slayt-03.mp4',
  '/anim-posts/slayt-04.mp4',
  '/anim-posts/slayt-05.mp4',
  '/anim-posts/slayt-06.mp4',
];

interface AnimationsPageProps {
  onBackHome: () => void;
}

export default function AnimationsPage({ onBackHome }: AnimationsPageProps) {
  const [showcaseMode, setShowcaseMode] = useState<'demo' | 'video' | 'posts'>('demo');
  const [postSlideIdx, setPostSlideIdx] = useState(0);
  const [activeDemo, setActiveDemo] = useState<DemoKey>('kinetic');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [highlightedId, setHighlightedId] = useState<number | null>(null);

  const categories = useMemo(
    () => ['Tümü', ...Array.from(new Set(ANIMATION_PROMPTS.map((p) => p.category)))],
    [],
  );

  const filteredPrompts = useMemo(() => {
    return ANIMATION_PROMPTS.filter((item) => {
      const catOk = selectedCategory === 'Tümü' || item.category === selectedCategory;
      const qOk = matchesSearch(query, [item.num, item.title, item.summary, item.category]);
      return catOk && qOk;
    });
  }, [selectedCategory, query]);

  const currentDemoMeta = LIVE_DEMOS.find((d) => d.key === activeDemo) ?? LIVE_DEMOS[0];

  const handleCopy = async (item: AnimationPrompt) => {
    try {
      await copyText(item.prompt);
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === item.id ? null : cur));
      }, 1800);
    } catch {
      setExpandedId(item.id);
    }
  };

  const jumpToPrompt = (promptId: number) => {
    setSelectedCategory('Tümü');
    setQuery('');
    setExpandedId(promptId);
    setHighlightedId(promptId);
    window.setTimeout(() => {
      const el = document.getElementById(`prompt-${promptId}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
    window.setTimeout(() => {
      setHighlightedId((cur) => (cur === promptId ? null : cur));
    }, 2400);
  };

  return (
    <main key="anim-page" className="ec-shell ec-page-transition">
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} /> Ana sayfaya dön
        </button>
        <span>/</span>
        <span className="bento-keyword-pill">#HARAKET</span>
        <span className="bento-keyword-pill">#ANIMASYON</span>
      </div>

      {/* HERO + LIVE SHOWCASE */}
      <section className="ec-hero">
        <div className="ec-hero-head">
          <div className="ec-avatar-row">
            <img src="/avatar/profil.webp" alt="Burak Öksüz" className="ec-avatar" />
            <div className="ec-eyebrow-pill">
              <span className="ec-cobalt-dot" />
              <span>50 CLAUDE ANİMASYONU · CANLI GÖSTERİM &amp; PROMPTLAR</span>
            </div>
          </div>

          <h1 className="ec-title">
            Tek prompt ile <span className="ec-title-accent">canlı</span> Canvas 2D animasyonlar.
          </h1>

          <p className="ec-subtitle">
            Aşağıdaki gösterimlerden örnekleri incele, ardından 50 prompttan istediğini tek tıkla kopyalayıp Claude’a yapıştır. Kütüphane yok, kurulum yok — tek HTML dosyası.
          </p>

          <div className="ec-hero-cta-row">
            <a
              href="#promptlar"
              className="ec-btn-cobalt"
              onClick={(e) => {
                // Hash değişirse App ana sayfaya döner; yalnızca bölüme kaydır
                e.preventDefault();
                document.getElementById('promptlar')?.scrollIntoView({ block: 'start' });
              }}
            >
              50 Promptu Gör <ArrowDown size={15} />
            </a>
            <a
              href="/downloads/50-Claude-Animations.md"
              download="50-Claude-Animations.md"
              className="ec-btn-ghost"
            >
              <Download size={15} /> Markdown Paketini İndir
            </a>
            <button type="button" onClick={onBackHome} className="ec-btn-ghost">
              <ArrowLeft size={15} /> Ana Sayfaya Dön
            </button>
          </div>
        </div>

        {/* LIVE SHOWCASE STAGE */}
        <div className="ec-showcase-card">
          <div className="ec-showcase-toolbar">
            <div className="ec-mode-switch">
              <button
                type="button"
                className={`ec-mode-btn ${showcaseMode === 'demo' ? 'is-active' : ''}`}
                onClick={() => setShowcaseMode('demo')}
              >
                <Sparkles size={14} /> Canlı Gösterimler
              </button>
              <button
                type="button"
                className={`ec-mode-btn ${showcaseMode === 'video' ? 'is-active' : ''}`}
                onClick={() => setShowcaseMode('video')}
              >
                <Film size={14} /> Paylaşım Videosu
              </button>
              <button
                type="button"
                className={`ec-mode-btn ${showcaseMode === 'posts' ? 'is-active' : ''}`}
                onClick={() => setShowcaseMode('posts')}
              >
                <Images size={14} /> Post Slaytları (6)
              </button>
            </div>

            {showcaseMode === 'demo' && (
              <button
                type="button"
                className="ec-jump-prompt"
                onClick={() => jumpToPrompt(currentDemoMeta.promptId)}
              >
                #{currentDemoMeta.label} Promptuna Git <ArrowDown size={13} />
              </button>
            )}
          </div>

          {showcaseMode === 'demo' ? (
            <>
              <div className="ec-stage-frame">
                <LiveAnimationCanvas demoKey={activeDemo} />
              </div>

              <div className="ec-demo-tabs" role="tablist" aria-label="Canlı animasyon örnekleri">
                {LIVE_DEMOS.map((demo) => (
                  <button
                    key={demo.key}
                    type="button"
                    role="tab"
                    aria-selected={activeDemo === demo.key}
                    className={`ec-demo-tab ${activeDemo === demo.key ? 'is-active' : ''}`}
                    onClick={() => setActiveDemo(demo.key)}
                  >
                    <Sparkles size={11} />
                    <span>{demo.label}</span>
                    <small>{demo.category}</small>
                  </button>
                ))}
              </div>
            </>
          ) : showcaseMode === 'video' ? (
            <div className="ec-stage-frame ec-stage-frame--video">
              <video
                src="/video/animasyon.mp4"
                poster="/kapaklar/50-claude-animasyonu.png"
                controls
                playsInline
                className="ec-reel-video"
              />
            </div>
          ) : (
            <div>
              <div className="ec-stage-frame ec-stage-frame--video">
                <video
                  key={POST_SLIDES[postSlideIdx]}
                  src={POST_SLIDES[postSlideIdx]}
                  autoPlay
                  muted
                  loop
                  controls
                  playsInline
                  className="ec-reel-video"
                />
              </div>
              <div className="token-slide-controls" style={{ marginTop: 12 }}>
                <button
                  type="button"
                  onClick={() => setPostSlideIdx((i) => (i - 1 + POST_SLIDES.length) % POST_SLIDES.length)}
                  className="bento-btn-secondary"
                >
                  <ChevronLeft size={16} /> Önceki Slayt
                </button>
                <strong className="token-slide-caption">
                  Post Slayt {postSlideIdx + 1} / {POST_SLIDES.length}
                </strong>
                <button
                  type="button"
                  onClick={() => setPostSlideIdx((i) => (i + 1) % POST_SLIDES.length)}
                  className="bento-btn-primary"
                >
                  Sonraki Slayt <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PROMPTS SECTION */}
      <section id="promptlar" className="ec-prompts-section">
        <div className="ec-prompts-head">
          <div>
            <span className="ec-section-kicker">TÜM KOLEKSİYON</span>
            <h2 className="ec-section-title">50 Animasyon Promptu</h2>
          </div>

          <label className="ec-search">
            <Search size={15} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Prompt ara (ör: Kinetic, 3D, 14)..."
              aria-label="Promptlarda ara"
            />
          </label>
        </div>

        <div className="ec-filters">
          {categories.map((cat) => {
            const count =
              cat === 'Tümü'
                ? ANIMATION_PROMPTS.length
                : ANIMATION_PROMPTS.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                className={`ec-filter-pill ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat} <span>{count}</span>
              </button>
            );
          })}
        </div>

        <div className="ec-prompts-grid">
          {filteredPrompts.map((item) => {
            const isExpanded = expandedId === item.id;
            const isCopied = copiedId === item.id;
            const isHighlighted = highlightedId === item.id;

            return (
              <article
                key={item.id}
                id={`prompt-${item.id}`}
                className={`ec-prompt-card ${isHighlighted ? 'is-highlighted' : ''}`}
              >
                <div className="ec-prompt-preview-wrap">
                  <video
                    src={item.clipUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="ec-prompt-preview"
                  />
                </div>

                <div className="ec-prompt-top">
                  <span className="ec-prompt-num">{item.num}</span>
                  <span className="ec-prompt-cat">{item.category}</span>
                  <button
                    type="button"
                    className={`ec-copy-btn ${isCopied ? 'is-copied' : ''}`}
                    onClick={() => handleCopy(item)}
                  >
                    {isCopied ? (
                      <>
                        <Check size={13} /> Kopyalandı
                      </>
                    ) : (
                      <>
                        <Copy size={13} /> Kopyala
                      </>
                    )}
                  </button>
                </div>

                <h3 className="ec-prompt-title">{item.title}</h3>
                <p className="ec-prompt-summary">{item.summary}</p>

                <button
                  type="button"
                  className="ec-toggle-code"
                  onClick={() => setExpandedId(isExpanded ? null : item.id)}
                >
                  <span>{isExpanded ? 'Promptu gizle' : 'Promptu aç'}</span>
                  {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>

                {isExpanded && (
                  <pre className="ec-prompt-code">
                    <code>{item.prompt}</code>
                  </pre>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
