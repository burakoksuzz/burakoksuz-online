import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  Film,
  Images,
} from 'lucide-react';
import { SITE_PROFILE } from './siteData';

const TOKEN_SLIDES = [
  { src: '/token-slides/token-01.png', title: 'Yapay zekâ seni neden kesiyor?' },
  { src: '/token-slides/token-02.png', title: 'Metnin parçalara ayrılması' },
  { src: '/token-slides/token-03.png', title: 'Token kimlikleri' },
  { src: '/token-slides/token-04.png', title: 'Türkçe ve token sayısı' },
  { src: '/token-slides/token-05.png', title: 'Girdi ve çıktı kotası' },
  { src: '/token-slides/token-06.png', title: 'Token özeti' },
];

interface TokenPageProps {
  onBackHome: () => void;
}

export default function TokenPage({ onBackHome }: TokenPageProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const currentSlide = TOKEN_SLIDES[slideIdx];

  const prev = () => setSlideIdx((i) => (i - 1 + TOKEN_SLIDES.length) % TOKEN_SLIDES.length);
  const next = () => setSlideIdx((i) => (i + 1) % TOKEN_SLIDES.length);

  return (
    <main key="token-page" className="ec-shell ec-page-transition">
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} /> Ana sayfaya dön
        </button>
        <span>/</span>
        <span className="bento-keyword-pill">#TOKEN</span>
      </div>

      <section className="ec-hero">
        <div className="ec-hero-head">
          <div className="ec-avatar-row">
            <img src="/avatar/selam.webp" alt="Burak Öksüz" className="ec-avatar" />
            <div className="ec-eyebrow-pill">
              <span className="ec-cobalt-dot" />
              <span>YAPAY ZEKÂ 101 · 6 SLAYT &amp; VİDEO</span>
            </div>
          </div>

          <h1 className="ec-title">
            <span className="ec-title-accent">Token</span> nedir?
          </h1>

          <p className="ec-subtitle">
            Token mantığı, token kimlikleri, Türkçe metinlerde token maliyeti ve girdi/çıktı kotasını 6 slaytta ve kısa videoda incele.
          </p>

          <div className="ec-hero-cta-row">
            <a
              href="/downloads/yapay-zeka-101-notlar.md"
              download="yapay-zeka-101-notlar.md"
              className="ec-btn-cobalt"
            >
              <Download size={15} /> Özet Notu İndir (.md)
            </a>
            <button type="button" onClick={onBackHome} className="ec-btn-ghost">
              <ArrowLeft size={15} /> Ana Sayfaya Dön
            </button>
          </div>
        </div>
      </section>

      <section className="bento-resource-layout" style={{ marginTop: 28 }}>
        {/* Left: 6-Slide Interactive Viewer */}
        <article className="bento-card bento-resource-media">
          <div className="bento-card-header">
            <span className="bento-chip">
              <Images size={12} /> 6 Slaytlık Rehber
            </span>
            <span className="bento-platform-tag">
              {slideIdx + 1} / {TOKEN_SLIDES.length}
            </span>
          </div>

          <div className="token-slide-stage">
            <img
              src={currentSlide.src}
              alt={currentSlide.title}
              className="token-slide-img"
            />
          </div>

          <div className="token-slide-controls">
            <button
              type="button"
              onClick={prev}
              className="bento-btn-secondary"
              aria-label="Önceki slayt"
            >
              <ChevronLeft size={16} /> Önceki
            </button>
            <strong className="token-slide-caption">{currentSlide.title}</strong>
            <button
              type="button"
              onClick={next}
              className="bento-btn-primary"
              aria-label="Sonraki slayt"
            >
              Sonraki <ChevronRight size={16} />
            </button>
          </div>

          <div className="token-thumbs">
            {TOKEN_SLIDES.map((s, idx) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setSlideIdx(idx)}
                className={`token-thumb-btn ${slideIdx === idx ? 'is-active' : ''}`}
                aria-label={`Slayt ${idx + 1}: ${s.title}`}
              >
                <img src={s.src} alt={s.title} />
              </button>
            ))}
          </div>
        </article>

        {/* Right: Video Player + Download */}
        <article className="bento-card bento-resource-download">
          <div className="bento-card-header">
            <span className="bento-chip">
              <Film size={12} /> Paylaşım Videosu
            </span>
            <span className="bento-keyword-pill">#TOKEN</span>
          </div>

          <div className="bento-resource-player-wrap">
            <video
              src="/video/token.mp4"
              poster="/kapaklar/token.jpg"
              controls
              playsInline
              className="bento-resource-player"
            />
          </div>

          <div className="bento-resource-filebox" style={{ marginTop: 18 }}>
            <div className="bento-resource-filemeta">
              <div>
                <strong>yapay-zeka-101-notlar.md</strong>
                <span>Markdown (.md) · 3 KB</span>
              </div>
            </div>
            <a
              href="/downloads/yapay-zeka-101-notlar.md"
              download="yapay-zeka-101-notlar.md"
              className="bento-btn-primary"
            >
              <Download size={14} /> İndir
            </a>
          </div>

          <div className="bento-resource-social-row" style={{ marginTop: 16 }}>
            <a
              href={SITE_PROFILE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="bento-channel-btn bento-brand-instagram"
            >
              <span className="bento-channel-title">Instagram</span>
              <small>{SITE_PROFILE.instagramHandle}</small>
            </a>
            <a
              href={SITE_PROFILE.tiktokUrl}
              target="_blank"
              rel="noreferrer"
              className="bento-channel-btn bento-brand-tiktok"
            >
              <span className="bento-channel-title">TikTok</span>
              <small>{SITE_PROFILE.tiktokHandle}</small>
            </a>
          </div>
        </article>
      </section>
    </main>
  );
}
