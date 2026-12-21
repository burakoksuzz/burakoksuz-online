import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  ExternalLink,
  FileText,
  Film,
  Layers,
  Mail,
  MapPin,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import AnimationsPage from './AnimationsPage';
import BilgePage from './BilgePage';
import CavemanPage from './CavemanPage';
import ClaudeWidgetsPage from './ClaudeWidgetsPage';
import CodeFinder from './CodeFinder';
import ColibriPage from './ColibriPage';
import FastPage from './FastPage';
import IgYtSkillPage from './IgYtSkillPage';
import KafaPerformansPage from './KafaPerformansPage';
import OpenReplyFlowPage from './OpenReplyFlowPage';
import OpenReplyPage from './OpenReplyPage';
import ScultaPage from './ScultaPage';
import ShannonPage from './ShannonPage';
import SinemaPage from './SinemaPage';
import SiteKurulumPage from './SiteKurulumPage';
import TbbRehberPage from './TbbRehberPage';
import TokenDirectivesPage from './TokenDirectivesPage';
import TokenPage from './TokenPage';
import Wef2027Page from './Wef2027Page';
import WrappedPage from './wrapped/WrappedPage';
import { SHARE_PALETTE_IDS, SPOTIFY_PALETTES } from './wrapped/palettes';
import { aliasesFor, parseRoute } from './routes';
import { matchesSearch } from './turkishText';
import {
  ABOUT_INFO,
  DOWNLOADS,
  SITE_PROFILE,
  VIDEOS,
  WORK_STEPS,
  type DownloadResource,
  type VideoItem,
} from './siteData';

const WAVEFORM_BARS = Array.from({ length: 64 }, (_, i) => {
  const burst1 = Math.exp(-Math.pow((i - 18) / 5.5, 2)) * 0.65;
  const burst2 = Math.exp(-Math.pow((i - 44) / 6.5, 2)) * 0.72;
  const seed = Math.abs(Math.sin(i * 1.73 + 0.4)) * 0.42;
  return Math.min(1, Math.max(0.18, 0.22 + seed + burst1 + burst2));
});

function InstagramLogo({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="6" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function TikTokLogo({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.26 8.26 0 0 0 4.76 1.5V6.86a4.84 4.84 0 0 1-1-.17z" />
    </svg>
  );
}

function LinkedInLogo({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function formatTime(totalSeconds: number) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function parseResourceHash(): string | null {
  return parseRoute(window.location.pathname, window.location.hash);
}

/** Mobilde ilk görünen kart sayısı; bento.css içindeki .is-collapsed kurallarıyla aynı olmalı. */
const MOBILE_VIDEO_LIMIT = 3;
const MOBILE_DOWNLOAD_LIMIT = 5;

const HOME_TITLE = 'Burak Öksüz — Yapay Zekâ (AI), Teknoloji & İçerik Merkezi';

/** Kendi sekme başlığını ayarlamayan sayfalar için başlık. */
function titleForResource(id: string): string | undefined {
  if (id === 'ai-wrapped') return 'ChatGPT & Claude Wrapped';
  const baseId = id.startsWith('colibri-') ? 'colibri' : id;
  return (
    DOWNLOADS.find((d) => d.id === baseId)?.title ?? VIDEOS.find((v) => v.downloadId === baseId)?.title
  );
}

export default function App() {
  const [resourceId, setResourceId] = useState<string | null>(() => parseResourceHash());

  // Voice note pill state (always playing ambient visual, silent, non-clickable)
  const [voiceTime, setVoiceTime] = useState(0);
  const voiceDuration = 28;

  // Featured video player in bento card (default to context-window)
  const defaultPreviewIdx = Math.max(
    0,
    VIDEOS.findIndex((v) => v.id === 'context-window'),
  );
  const [activeVideoIdx, setActiveVideoIdx] = useState(defaultPreviewIdx);
  const [cardVideoPlaying, setCardVideoPlaying] = useState(false);
  const [cardVideoTime, setCardVideoTime] = useState(0);
  const [cardVideoProgress, setCardVideoProgress] = useState(0);
  const cardVideoRef = useRef<HTMLVideoElement | null>(null);

  // How it works segmented step
  const [activeStep, setActiveStep] = useState(0);
  const [stepHoldUntil, setStepHoldUntil] = useState(0);

  // Modals & filters
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [videoFilter, setVideoFilter] = useState<'Tümü' | 'Instagram' | 'TikTok'>('Tümü');
  // Mobilde uzun listeler kısaltılmış başlar; masaüstünde hepsi görünür (bkz. .is-collapsed)
  const [showAllVideos, setShowAllVideos] = useState(false);
  const [showAllDownloads, setShowAllDownloads] = useState(false);
  const [downloadQuery, setDownloadQuery] = useState('');
  const [downloadCategory, setDownloadCategory] = useState<string>('Tümü');
  const [wrappedHoverIdx, setWrappedHoverIdx] = useState<number>(() =>
    Math.floor(Math.random() * SHARE_PALETTE_IDS.length),
  );

  const pickNextWrappedPalette = () => {
    setWrappedHoverIdx((prev) => {
      if (SHARE_PALETTE_IDS.length <= 1) return 0;
      let next = Math.floor(Math.random() * SHARE_PALETTE_IDS.length);
      if (next === prev) next = (prev + 1) % SHARE_PALETTE_IDS.length;
      return next;
    });
  };

  const wrappedHoverGradient = useMemo(() => {
    const pal = SPOTIFY_PALETTES[SHARE_PALETTE_IDS[wrappedHoverIdx] ?? 'lime_ripple'];
    return `linear-gradient(120deg, ${pal.stops[1]}, ${pal.stops[2]}, ${pal.stops[4]}, ${pal.stops[5]})`;
  }, [wrappedHoverIdx]);

  const activeVideo = VIDEOS[activeVideoIdx];

  useEffect(() => {
    const onRouteChange = () => {
      setResourceId(parseResourceHash());
      const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
      if (typeof gtag === 'function') {
        gtag('config', 'G-Z4C701S0ND', {
          page_path: window.location.pathname + window.location.hash,
        });
      }
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  // Sekme başlığı: başlığını kendi ayarlayan sayfalara dokunma, ana sayfaya dönünce sıfırla
  useEffect(() => {
    if (!resourceId) {
      document.title = HOME_TITLE;
      return;
    }
    const title = titleForResource(resourceId);
    if (title && document.title === HOME_TITLE) document.title = `${title} | ${SITE_PROFILE.name}`;
    return () => {
      document.title = HOME_TITLE;
    };
  }, [resourceId]);

  useEffect(() => {
    if (!selectedVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedVideo]);

  // Bölümler React ile sonradan çizildiği için tarayıcı #videolar, #dosyalar gibi linklere ilk açılışta inemez
  useEffect(() => {
    const { hash } = window.location;
    if (resourceId || hash.length < 2 || hash.startsWith('#/')) return;
    document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, [resourceId]);

  const navigateToResource = (id: string) => {
    setSelectedVideo(null);
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', `/#/kaynak/${encodeURIComponent(id)}`);
      setResourceId(parseResourceHash());
    } else {
      window.location.hash = `#/kaynak/${encodeURIComponent(id)}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = (sectionHash?: string) => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', sectionHash ? `/${sectionHash}` : '/');
      setResourceId(parseResourceHash());
    } else {
      window.location.hash = sectionHash ? sectionHash : '';
    }
    if (!sectionHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      setVoiceTime((prev) => (prev >= voiceDuration ? 0 : prev + 0.2));
    }, 200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (Date.now() < stepHoldUntil) return;
      setActiveStep((prev) => (prev + 1) % WORK_STEPS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [stepHoldUntil]);

  useEffect(() => {
    const el = cardVideoRef.current;
    if (!el) return;
    if (cardVideoPlaying) {
      el.play().catch(() => setCardVideoPlaying(false));
    } else {
      el.pause();
    }
  }, [cardVideoPlaying, activeVideoIdx]);

  useEffect(() => {
    setCardVideoTime(0);
    setCardVideoProgress(0);
  }, [activeVideoIdx]);

  const handleStepClick = (idx: number) => {
    setActiveStep(idx);
    setStepHoldUntil(Date.now() + 7000);
  };

  const filteredVideos = useMemo(() => {
    if (videoFilter === 'Tümü') return VIDEOS;
    return VIDEOS.filter((v) => v.platform.includes(videoFilter));
  }, [videoFilter]);

  const downloadCategories = useMemo(
    () => ['Tümü', ...Array.from(new Set(DOWNLOADS.map((d) => d.category)))],
    [],
  );

  const filteredDownloads = useMemo(() => {
    return DOWNLOADS.filter(
      (item) =>
        (downloadCategory === 'Tümü' || item.category === downloadCategory) &&
        matchesSearch(downloadQuery, [
          item.keyword,
          item.title,
          item.desc,
          ...aliasesFor(item.id),
        ]),
    );
  }, [downloadQuery, downloadCategory]);

  const videosCollapsed = !showAllVideos && filteredVideos.length > MOBILE_VIDEO_LIMIT;
  const downloadsCollapsed =
    !showAllDownloads && !downloadQuery.trim() && filteredDownloads.length > MOBILE_DOWNLOAD_LIMIT;

  const linkedPageIdFor = (video: VideoItem): string | undefined => video.downloadId;

  const activeResource = useMemo(
    () => (resourceId ? DOWNLOADS.find((d) => d.id === resourceId) ?? null : null),
    [resourceId],
  );

  const resourceVideo = useMemo(
    () => (activeResource ? VIDEOS.find((v) => v.downloadId === activeResource.id) ?? null : null),
    [activeResource],
  );

  const voiceProgress = voiceTime / voiceDuration;

  return (
    <div className="bento-page">
      {/* Top minimal navigation */}
      <header className="bento-topbar">
        <a
          href="#"
          className="bento-brand"
          onClick={(e) => {
            if (activeResource || resourceId) {
              e.preventDefault();
              navigateHome();
            }
          }}
        >
          <span className="bento-brand-dot" />
          <span>{SITE_PROFILE.name}</span>
        </a>

        {activeResource ||
        resourceId === 'claude-widget-promptlari' ||
        resourceId === 'wef-2027' ||
        resourceId === 'token' ||
        resourceId === 'ai-wrapped' ||
        resourceId === 'sculta' ||
        resourceId === 'shannon' ||
        resourceId === 'site' ||
        resourceId === 'tbb-rehber' ||
        resourceId === 'ig-yt-skill' ||
        resourceId === 'kafa-performans' ||
        resourceId === 'colibri' ||
        resourceId === 'colibri-tablo' ||
        resourceId === 'colibri-kurulum' ? (
          <button
            type="button"
            className="bento-back-btn"
            onClick={() => navigateHome()}
          >
            <ArrowLeft size={15} /> Ana sayfaya dön
          </button>
        ) : (
          <nav className="bento-nav" aria-label="Ana menü">
            <a href="#videolar">Videolar</a>
            <a href="#dosyalar">Dosyalar</a>
            <a href="#/wrapped">Wrapped</a>
            <a href="#hakkinda">Hakkında</a>
          </nav>
        )}

        <div className="bento-topbar-actions">
          <a
            href={SITE_PROFILE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="bento-social-link bento-brand-instagram"
          >
            <InstagramLogo size={14} /> Instagram <ArrowUpRight size={14} />
          </a>
          <a
            href={SITE_PROFILE.tiktokUrl}
            target="_blank"
            rel="noreferrer"
            className="bento-social-link bento-brand-tiktok"
          >
            <TikTokLogo size={14} /> TikTok <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      {/* ROUTE 1: Dedicated Pages */}
      {resourceId === 'claude-widget-promptlari' ? (
        <ClaudeWidgetsPage onBackHome={() => navigateHome()} />
      ) : resourceId === 'wef-2027' ? (
        <Wef2027Page onBackHome={() => navigateHome()} />
      ) : resourceId === 'tbb-rehber' ? (
        <TbbRehberPage onBackHome={() => navigateHome()} />
      ) : resourceId === 'site' ? (
        <SiteKurulumPage onBackHome={() => navigateHome()} />
      ) : resourceId === 'shannon' ? (
        <ShannonPage onBackHome={() => navigateHome()} />
      ) : resourceId === 'ig-yt-skill' ? (
        <IgYtSkillPage onBackHome={() => navigateHome()} />
      ) : resourceId === 'kafa-performans' ? (
        <KafaPerformansPage onBackHome={() => navigateHome()} />
      ) : resourceId === 'sculta' ? (
        <ScultaPage onBackHome={() => navigateHome()} />
      ) : resourceId === 'sinema' ? (
        <SinemaPage onBackHome={() => navigateHome()} onNavigate={navigateToResource} />
      ) : resourceId === 'colibri' ? (
        <ColibriPage onBackHome={() => navigateHome()} initialView="overview" />
      ) : resourceId === 'colibri-tablo' ? (
        <ColibriPage onBackHome={() => navigateHome()} initialView="table" />
      ) : resourceId === 'colibri-kurulum' ? (
        <ColibriPage onBackHome={() => navigateHome()} initialView="setup" />
      ) : resourceId === 'bilge' ? (
        <BilgePage onBackHome={() => navigateHome()} onNavigate={navigateToResource} />
      ) : resourceId === 'fast' ? (
        <FastPage onBackHome={() => navigateHome()} onNavigate={navigateToResource} />
      ) : resourceId === 'openreply' ? (
        <OpenReplyPage onBackHome={() => navigateHome()} onNavigate={navigateToResource} />
      ) : resourceId === 'openreply-akis' ? (
        <OpenReplyFlowPage onBackHome={() => navigateHome()} onNavigate={navigateToResource} />
      ) : resourceId === '50-claude-animasyonu' ? (
        <AnimationsPage onBackHome={() => navigateHome()} />
      ) : resourceId === 'caveman-testi' ? (
        <CavemanPage onBackHome={() => navigateHome()} onNavigate={navigateToResource} />
      ) : resourceId === 'claude-token-direktifleri' ? (
        <TokenDirectivesPage onBackHome={() => navigateHome()} onNavigate={navigateToResource} />
      ) : resourceId === 'token' ? (
        <TokenPage onBackHome={() => navigateHome()} />
      ) : resourceId === 'ai-wrapped' ? (
        <WrappedPage onBackHome={() => navigateHome()} />
      ) : activeResource ? (
        /* ROUTE 2: Other Dedicated Resource Pages */
        <main key={activeResource.id} className="bento-shell bento-page-transition">
          <div className="bento-resource-breadcrumb">
            <button type="button" className="bento-back-link" onClick={() => navigateHome()}>
              <ArrowLeft size={14} /> Ana sayfaya dön
            </button>
            <span>/</span>
            <span className="bento-keyword-pill">#{activeResource.keyword}</span>
          </div>

          <section className="bento-resource-layout">
            <article className="bento-card bento-resource-media">
              <div className="bento-card-header">
                <span className="bento-chip">
                  <Film size={12} /> İlgili Video
                </span>
                {resourceVideo && (
                  <span className="bento-platform-tag">{resourceVideo.platform}</span>
                )}
              </div>

              <div className="bento-resource-player-wrap">
                {resourceVideo?.videoUrl ? (
                  <video
                    src={resourceVideo.videoUrl}
                    poster={resourceVideo.cover}
                    controls
                    playsInline
                    className="bento-resource-player"
                  />
                ) : (
                  <img
                    src={resourceVideo?.cover ?? activeResource.cover}
                    alt={activeResource.title}
                    className="bento-resource-player"
                  />
                )}
              </div>

              {resourceVideo && (
                <div className="bento-resource-video-info">
                  <h2>{resourceVideo.title}</h2>
                  <p>{resourceVideo.desc}</p>
                </div>
              )}
            </article>

            <article className="bento-card bento-resource-download">
              <div className="bento-card-header">
                <span className="bento-chip">
                  <Download size={12} /> Yorum Kaynağı
                </span>
                <span className="bento-keyword-pill">#{activeResource.keyword}</span>
              </div>

              <h1 className="bento-resource-title">{activeResource.title}</h1>
              <p className="bento-resource-desc">{activeResource.desc}</p>

              <div className="bento-resource-filebox">
                <div className="bento-resource-filemeta">
                  <FileText size={18} />
                  <div>
                    <strong>{activeResource.fileName}</strong>
                    <span>
                      {activeResource.format} · {activeResource.size}
                    </span>
                  </div>
                </div>

                <a
                  href={activeResource.fileUrl}
                  download={activeResource.fileName}
                  className="bento-btn-primary bento-btn-large"
                >
                  <Download size={16} /> Dosyayı İndir
                </a>
              </div>

              <div className="bento-resource-social-row">
                <a
                  href={SITE_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bento-channel-btn bento-brand-instagram"
                >
                  <span className="bento-channel-title">
                    <InstagramLogo size={15} /> Instagram’da İzle
                  </span>
                  <small>{SITE_PROFILE.instagramHandle}</small>
                </a>
                <a
                  href={SITE_PROFILE.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bento-channel-btn bento-brand-tiktok"
                >
                  <span className="bento-channel-title">
                    <TikTokLogo size={15} /> TikTok’ta İzle
                  </span>
                  <small>{SITE_PROFILE.tiktokHandle}</small>
                </a>
              </div>
            </article>
          </section>

          <section className="bento-section" style={{ marginTop: 42 }}>
            <div className="bento-section-head">
              <div>
                <span className="bento-section-eyebrow">DİĞER YORUM KAYNAKLARI</span>
                <h2 className="bento-section-title">Diğer Dosya Sayfaları</h2>
              </div>
            </div>
            <div className="bento-download-grid">
              {DOWNLOADS.filter((d) => d.id !== activeResource.id).map((item) => (
                <article
                  key={item.id}
                  className="bento-card bento-download-card bento-clickable-card"
                  onClick={() => navigateToResource(item.id)}
                >
                  <div className="bento-download-top">
                    <span className="bento-keyword-pill">#{item.keyword}</span>
                    <span className="bento-file-format">
                      <FileText size={13} /> {item.format}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <div className="bento-download-footer">
                    <span className="bento-cat-label">{item.category}</span>
                    <span className="bento-btn-secondary">
                      Sayfaya Git <ArrowUpRight size={14} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      ) : (
        /* ROUTE 3: MAIN BENTO HOMEPAGE (Electric Cobalt) */
        <main key="home" className="bento-shell bento-page-transition">
          {/* HERO / INTRO */}
          <section className="bento-hero bento-reveal" style={{ animationDelay: '0ms' }}>
            <div className="bento-avatar-wrap">
              <img
                src={SITE_PROFILE.avatar}
                alt={SITE_PROFILE.avatarAlt}
                className="bento-avatar"
              />
            </div>

            <div className="bento-intro">
              <h1 className="bento-headline">
                Merhaba, ben {SITE_PROFILE.name} — {SITE_PROFILE.role}.{' '}
                <span className="bento-headline-muted">{SITE_PROFILE.prevNote}</span>
              </h1>

              <p className="bento-bio">{SITE_PROFILE.bio}</p>

              <CodeFinder onOpen={navigateToResource} />

              <div className="bento-pills-row">
                <div className="bento-voice-pill" aria-hidden="true">
                  <span className="bento-voice-btn bento-voice-btn--static">
                    <Volume2 size={14} />
                  </span>

                  <div className="bento-waveform">
                    {WAVEFORM_BARS.map((height, idx) => {
                      const barRatio = idx / WAVEFORM_BARS.length;
                      const passed = barRatio <= voiceProgress;
                      const nearHead = Math.abs(barRatio - voiceProgress) < 0.06;
                      return (
                        <span
                          key={idx}
                          className={`bento-wave-bar ${passed ? 'is-active' : ''} ${nearHead ? 'is-bounce' : ''}`}
                          style={{ height: `${Math.round(height * 24)}px` }}
                        />
                      );
                    })}
                  </div>

                  <span className="bento-voice-time">{formatTime(voiceTime)}</span>
                </div>

                <a href="#dosyalar" className="bento-status-pill">
                  <span className="bento-green-dot-wrap" aria-hidden="true">
                    <span className="bento-green-halo" />
                    <span className="bento-green-dot" />
                  </span>
                  <span>{SITE_PROFILE.availabilityText}</span>
                </a>

                <a href={`mailto:${SITE_PROFILE.email}`} className="bento-status-pill bento-status-pill--mail">
                  <Mail size={15} />
                  <span>{SITE_PROFILE.email}</span>
                </a>

                <a
                  href="#/wrapped"
                  className="bento-status-pill bento-wrapped-pill"
                  onMouseEnter={pickNextWrappedPalette}
                  onFocus={pickNextWrappedPalette}
                  style={{ '--wrapped-hover-grad': wrappedHoverGradient } as React.CSSProperties}
                >
                  <Sparkles size={15} />
                  <span>ChatGPT &amp; Claude Wrapped</span>
                </a>
              </div>
            </div>
          </section>

          {/* BENTO GRID */}
          <section className="bento-grid" aria-label="Öne çıkan kartlar">
            {/* Card 1: Yorum Dosyaları */}
            <article className="bento-card bento-card--downloads bento-reveal" style={{ animationDelay: '80ms' }}>
              <div className="bento-card-header">
                <span className="bento-chip">
                  <Download size={12} /> Yorum Dosyaları
                </span>
                <a href="#dosyalar" className="bento-mini-link">
                  Tümü <ArrowUpRight size={12} />
                </a>
              </div>

              <div className="bento-timeline-mask">
                <div className="bento-timeline-list">
                  {DOWNLOADS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateToResource(item.id)}
                      className="bento-timeline-item"
                    >
                      <span className="bento-timeline-dot" />
                      <div className="bento-timeline-content">
                        <div className="bento-timeline-title">{item.title}</div>
                        <div className="bento-timeline-meta">
                          Kod: <strong>#{item.keyword}</strong> · {item.format}
                        </div>
                      </div>
                      <span className="bento-dl-badge">Aç →</span>
                    </button>
                  ))}
                </div>
              </div>
            </article>

            {/* Card 2: Video Önizleme */}
            <article className="bento-card bento-card--video bento-reveal" style={{ animationDelay: '160ms' }}>
              <div className="bento-card-header">
                <span className="bento-chip">
                  <Film size={12} /> Video Önizleme
                </span>
                <span className="bento-platform-tag">{activeVideo.platform}</span>
              </div>

              <div className="bento-media-body">
                <div className="bento-media-thumb-wrap" onClick={() => setSelectedVideo(activeVideo)}>
                  <video
                    ref={cardVideoRef}
                    src={activeVideo.videoUrl}
                    poster={activeVideo.cover}
                    muted
                    loop
                    playsInline
                    onTimeUpdate={(e) => {
                      const { currentTime, duration } = e.currentTarget;
                      setCardVideoTime(currentTime);
                      setCardVideoProgress(duration > 0 ? currentTime / duration : 0);
                    }}
                    className="bento-media-thumb"
                  />
                  <span className="bento-media-expand">İzle</span>
                </div>

                <div className="bento-media-info">
                  <div>
                    <h2 className="bento-media-title">{activeVideo.title}</h2>
                    <p className="bento-media-sub">
                      {activeVideo.category} · Kod: #{activeVideo.code}
                    </p>
                  </div>

                  <div className="bento-progress-row">
                    <div className="bento-progress-track">
                      <div
                        className="bento-progress-fill"
                        style={{ width: `${cardVideoProgress * 100}%` }}
                      />
                    </div>
                    <span className="bento-progress-time">
                      {cardVideoTime > 0
                        ? `${formatTime(cardVideoTime)} / ${activeVideo.duration}`
                        : activeVideo.duration}
                    </span>
                  </div>

                  <div className="bento-media-controls">
                    <button
                      type="button"
                      aria-label="Önceki video"
                      onClick={() =>
                        setActiveVideoIdx((i) => (i - 1 + VIDEOS.length) % VIDEOS.length)
                      }
                    >
                      <SkipBack size={16} />
                    </button>
                    <button
                      type="button"
                      className="bento-media-play"
                      aria-label={cardVideoPlaying ? 'Videoyu duraklat' : 'Videoyu oynat'}
                      onClick={() => setCardVideoPlaying((p) => !p)}
                    >
                      {cardVideoPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
                    </button>
                    <button
                      type="button"
                      aria-label="Sonraki video"
                      onClick={() => setActiveVideoIdx((i) => (i + 1) % VIDEOS.length)}
                    >
                      <SkipForward size={16} />
                    </button>
                    <button
                      type="button"
                      className="bento-media-vol"
                      aria-label="Tam önizlemeyi aç"
                      onClick={() => setSelectedVideo(activeVideo)}
                    >
                      <Volume2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 4: Kanallar */}
            <article className="bento-card bento-card--social bento-reveal" style={{ animationDelay: '320ms' }}>
              <div className="bento-card-header">
                <span className="bento-chip">
                  <MapPin size={12} /> Kanallar
                </span>
              </div>

              <div className="bento-social-box">
                <div className="bento-social-city">{SITE_PROFILE.location}</div>
                <p className="bento-social-desc">
                  Yeni videolar ve canlı yayın duyuruları için takip et.
                </p>
                <div className="bento-social-buttons">
                  <a
                    href={SITE_PROFILE.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bento-channel-btn bento-brand-instagram"
                  >
                    <span className="bento-channel-title">
                      <InstagramLogo size={15} /> Instagram
                    </span>
                    <small>{SITE_PROFILE.instagramHandle}</small>
                  </a>
                  <a
                    href={SITE_PROFILE.tiktokUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bento-channel-btn bento-brand-tiktok"
                  >
                    <span className="bento-channel-title">
                      <TikTokLogo size={15} /> TikTok
                    </span>
                    <small>{SITE_PROFILE.tiktokHandle}</small>
                  </a>
                  <a
                    href={SITE_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bento-channel-btn"
                  >
                    <span className="bento-channel-title">
                      <LinkedInLogo size={15} /> LinkedIn
                    </span>
                    <small>{SITE_PROFILE.linkedinHandle}</small>
                  </a>
                  <a
                    href={`mailto:${SITE_PROFILE.email}`}
                    className="bento-channel-btn"
                  >
                    <span className="bento-channel-title">
                      <Mail size={15} /> E-posta
                    </span>
                    <small>{SITE_PROFILE.email}</small>
                  </a>
                </div>
              </div>
            </article>

            {/* Card 5: Yorum yapanlara özel dosyalar */}
            <article className="bento-card bento-card--comment-list bento-reveal" style={{ animationDelay: '400ms' }}>
              <div className="bento-card-header">
                <span className="bento-chip">
                  <Sparkles size={12} /> Yorum Yapanlara Özel
                </span>
                <a href="#dosyalar" className="bento-mini-link">
                  Merkez <ArrowUpRight size={12} />
                </a>
              </div>

              <div className="bento-comment-files">
                {DOWNLOADS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateToResource(item.id)}
                    className="bento-comment-file-row"
                  >
                    <span className="bento-keyword-pill">#{item.keyword}</span>
                    <span className="bento-comment-file-name">{item.title}</span>
                    <ArrowUpRight size={14} className="bento-comment-dl-icon" />
                  </button>
                ))}
              </div>
            </article>

            {/* Card 6: Nasıl Çalışır */}
            <article className="bento-card bento-card--steps bento-reveal" style={{ animationDelay: '480ms' }}>
              <div className="bento-card-header">
                <span className="bento-chip">
                  <Layers size={12} /> Nasıl Çalışır
                </span>
              </div>

              <div className="bento-step-body">
                <div key={activeStep} className="bento-step-animate">
                  <h2 className="bento-step-title">{WORK_STEPS[activeStep].title}</h2>
                  <p className="bento-step-desc">{WORK_STEPS[activeStep].description}</p>
                </div>

                <div className="bento-segmented" role="tablist" aria-label="Kullanım adımları">
                  <div
                    className="bento-segmented-pill"
                    style={{ transform: `translateX(${activeStep * 100}%)` }}
                  />
                  {WORK_STEPS.map((s, idx) => (
                    <button
                      key={s.step}
                      type="button"
                      role="tab"
                      aria-selected={activeStep === idx}
                      className={`bento-segmented-btn ${activeStep === idx ? 'is-selected' : ''}`}
                      onClick={() => handleStepClick(idx)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </article>
          </section>

          {/* SECTION 1: VIDEO PREVIEWS */}
          <section id="videolar" className="bento-section">
            <div className="bento-section-head">
              <div>
                <span className="bento-section-eyebrow">INSTAGRAM &amp; TIKTOK</span>
                <h2 className="bento-section-title">Video Önizlemeleri</h2>
              </div>

              <div className="bento-filter-group">
                {(['Tümü', 'Instagram', 'TikTok'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={`bento-filter-btn ${videoFilter === tab ? 'is-active' : ''}`}
                    onClick={() => setVideoFilter(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className={`bento-video-grid ${videosCollapsed ? 'is-collapsed' : ''}`}>
              {filteredVideos.map((video) => {
                const pageId = linkedPageIdFor(video);
                return (
                  <article key={video.id} className="bento-card bento-video-card">
                    <div
                      className="bento-video-cover-wrap"
                      onClick={() => setSelectedVideo(video)}
                    >
                      <img src={video.cover} alt={video.title} className="bento-video-cover" loading="lazy" />
                      <span className={`bento-video-badge ${video.featured ? 'bento-video-badge--featured' : ''}`}>
                        {video.featured ? 'Ana Video' : video.platform}
                      </span>
                      <span className="bento-video-play-icon">
                        <Play size={16} fill="currentColor" />
                      </span>
                    </div>

                    <div className="bento-video-card-body">
                      <div className="bento-video-meta">
                        <span>{video.category}</span>
                        <span>Kod: #{video.code}</span>
                      </div>
                      <h3>{video.title}</h3>
                      <p>{video.desc}</p>

                      <div className="bento-video-actions">
                        <button
                          type="button"
                          className="bento-btn-secondary"
                          onClick={() => setSelectedVideo(video)}
                        >
                          Önizle
                        </button>
                        {pageId && (
                          <button
                            type="button"
                            className="bento-btn-primary"
                            onClick={() => navigateToResource(pageId)}
                          >
                            Sayfaya Git <ArrowUpRight size={14} />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {videosCollapsed && (
              <button
                type="button"
                className="bento-show-more"
                onClick={() => setShowAllVideos(true)}
              >
                Tüm videoları göster ({filteredVideos.length})
              </button>
            )}
          </section>

          {/* SECTION 2: RESOURCE PAGES DIRECTORY */}
          <section id="dosyalar" className="bento-section">
            <div className="bento-section-head">
              <div>
                <span className="bento-section-eyebrow">YORUMCULARA ÖZEL SAYFALAR</span>
                <h2 className="bento-section-title">Kaynak &amp; Dosya Sayfaları</h2>
              </div>

              <label className="bento-search-box">
                <Search size={15} />
                <input
                  type="search"
                  value={downloadQuery}
                  onChange={(e) => setDownloadQuery(e.target.value)}
                  placeholder="Hashtag veya başlık ara (örn: HARAKET, ANIMASYON)"
                  aria-label="Dosyalarda ara"
                />
              </label>
            </div>

            <div className="bento-filter-group bento-filter-group--left">
              {downloadCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`bento-filter-btn ${downloadCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setDownloadCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filteredDownloads.length === 0 && (
              <div className="bento-card bento-search-empty" role="status">
                <h3>Aramana uygun dosya bulunamadı</h3>
                <p>Videoda geçen kodu tek kelimeyle yazmayı dene ya da tüm dosyalara göz at.</p>
                <button
                  type="button"
                  className="bento-btn-primary"
                  onClick={() => {
                    setDownloadQuery('');
                    setDownloadCategory('Tümü');
                  }}
                >
                  Tüm dosyaları göster
                </button>
              </div>
            )}

            <div className={`bento-download-grid ${downloadsCollapsed ? 'is-collapsed' : ''}`}>
              {filteredDownloads.map((item) => (
                <article
                  key={item.id}
                  className="bento-card bento-download-card bento-clickable-card"
                  onClick={() => navigateToResource(item.id)}
                >
                  <div className="bento-download-top">
                    <span className="bento-keyword-pill">#{item.keyword}</span>
                    <span className="bento-file-format">
                      <FileText size={13} /> {item.format} · {item.size}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <div className="bento-download-footer">
                    <span className="bento-cat-label">{item.category}</span>
                    <button
                      type="button"
                      className="bento-btn-primary"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigateToResource(item.id);
                      }}
                    >
                      Sayfaya Git <ArrowUpRight size={14} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {downloadsCollapsed && (
              <button
                type="button"
                className="bento-show-more"
                onClick={() => setShowAllDownloads(true)}
              >
                Tüm dosyaları göster ({filteredDownloads.length})
              </button>
            )}
          </section>

          {/* SECTION 3: HAKKINDA */}
          <section id="hakkinda" className="bento-section">
            <div className="bento-section-head">
              <div>
                <span className="bento-section-eyebrow">PROFİL &amp; DENEYİM</span>
                <h2 className="bento-section-title">{ABOUT_INFO.title}</h2>
              </div>
              <a
                href={SITE_PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="bento-btn-primary"
              >
                <LinkedInLogo size={15} /> LinkedIn Profili <ArrowUpRight size={14} />
              </a>
            </div>

            <article className="bento-card bento-about-main">
              <p className="bento-about-text">{ABOUT_INFO.summary}</p>
              <div className="bento-about-links">
                <a
                  href={SITE_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bento-btn-secondary"
                >
                  <LinkedInLogo size={14} /> {SITE_PROFILE.linkedinHandle}
                </a>
                <a
                  href={SITE_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bento-btn-secondary bento-brand-instagram"
                >
                  <InstagramLogo size={14} /> {SITE_PROFILE.instagramHandle}
                </a>
                <a
                  href={SITE_PROFILE.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bento-btn-secondary bento-brand-tiktok"
                >
                  <TikTokLogo size={14} /> {SITE_PROFILE.tiktokHandle}
                </a>
                <a
                  href={`mailto:${SITE_PROFILE.email}`}
                  className="bento-btn-secondary"
                >
                  <Mail size={14} /> {SITE_PROFILE.email}
                </a>
              </div>
            </article>
          </section>
        </main>
      )}

      <footer className="bento-footer">
        <span>© {new Date().getFullYear()} {SITE_PROFILE.name}</span>
        <div className="bento-footer-links">
          <a href={`mailto:${SITE_PROFILE.email}`}>
            {SITE_PROFILE.email}
          </a>
          <a href={SITE_PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={SITE_PROFILE.instagramUrl} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={SITE_PROFILE.tiktokUrl} target="_blank" rel="noreferrer">
            TikTok
          </a>
          <a href="#">Başa dön ↑</a>
        </div>
      </footer>

      {/* Video Preview Modal */}
      {selectedVideo && (
        <div className="bento-modal-backdrop" onClick={() => setSelectedVideo(null)}>
          <div
            className="bento-modal"
            role="dialog"
            aria-modal="true"
            aria-label={selectedVideo.title}
            onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="bento-modal-close"
              aria-label="Kapat"
              onClick={() => setSelectedVideo(null)}
            >
              <X size={18} />
            </button>
            <div className="bento-modal-video-wrap">
              {selectedVideo.videoUrl ? (
                <video
                  src={selectedVideo.videoUrl}
                  poster={selectedVideo.cover}
                  controls
                  autoPlay
                  playsInline
                  className="bento-modal-video"
                />
              ) : (
                <img
                  src={selectedVideo.cover}
                  alt={selectedVideo.title}
                  className="bento-modal-video"
                />
              )}
            </div>
            <div className="bento-modal-body">
              <div className="bento-video-meta">
                <span>{selectedVideo.platform}</span>
                <span>Kod: #{selectedVideo.code}</span>
              </div>
              <h3>{selectedVideo.title}</h3>
              <p>{selectedVideo.desc}</p>
              <div className="bento-modal-actions">
                <a
                  href={selectedVideo.socialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bento-btn-secondary"
                >
                  Platformda Aç <ExternalLink size={14} />
                </a>
                {linkedPageIdFor(selectedVideo) && (
                  <button
                    type="button"
                    className="bento-btn-primary"
                    onClick={() => navigateToResource(linkedPageIdFor(selectedVideo)!)}
                  >
                    Sayfasına Git <ArrowUpRight size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
