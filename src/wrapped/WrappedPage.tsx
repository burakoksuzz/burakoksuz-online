import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowDown,
  BarChart2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  FolderOpen,
  Loader2,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { getDemoStats } from './demoData';
import { WRAPPED_I18N } from './i18n';
import { getSelfRunPrompt } from './prompts';
import {
  buildRippleCssBackground,
  buildSwatchGradient,
  SHARE_PALETTE_IDS,
  SLIDE_PALETTE_MAP,
  SPOTIFY_PALETTES,
} from './palettes';
import { renderShareCardDataUrl } from './ShareCardCanvas';
import { playCountTick, playFoilTear, playRevealPop, playTapChime } from './sound';
import type {
  ClaudeManifestLink,
  ClaudeSourceMode,
  ShareAspect,
  ShareThemeId,
  WorkerRequest,
  WorkerResponse,
  WrappedLang,
  WrappedPlatform,
  WrappedStats,
  YearSelection,
} from './types';
import './wrapped.css';

interface WrappedPageProps {
  onBackHome: () => void;
}

const PLATFORM_LOGOS: Record<WrappedPlatform, string> = {
  chatgpt: '/logos/chatgpt.png',
  claude: '/logos/claude.webp',
};

const DECK_PREVIEW_THEMES: ShareThemeId[] = [
  'lime_ripple',
  'coral_prism',
  'neon_contour',
  'party_glow',
];

function GitHubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function AnimatedNumber({
  value,
  locale,
  prefix = '',
  suffix = '',
  duration = 850,
}: {
  value: number;
  locale: string;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    setDisplay(0);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, duration]);

  return (
    <>
      {prefix}
      {display.toLocaleString(locale)}
      {suffix}
    </>
  );
}

type SlideId =
  | 'cover'
  | 'volume'
  | 'rhythm'
  | 'quiz'
  | 'clock'
  | 'models'
  | 'claude-extras'
  | 'themes'
  | 'receipts'
  | 'archetype'
  | 'share';

export default function WrappedPage({ onBackHome }: WrappedPageProps) {
  const [platform, setPlatform] = useState<WrappedPlatform>('chatgpt');
  const [claudeMode, setClaudeMode] = useState<ClaudeSourceMode>('web-export');
  const [lang, setLang] = useState<WrappedLang>('tr');
  const [stats, setStats] = useState<WrappedStats | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [shareTheme, setShareTheme] = useState<ShareThemeId>('neon_contour');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [consentWarning, setConsentWarning] = useState(false);
  const [kvkkOpen, setKvkkOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [promptCopied, setPromptCopied] = useState(false);
  const [previewDeckIdx, setPreviewDeckIdx] = useState(0);
  const [manifestLinks, setManifestLinks] = useState<ClaudeManifestLink[] | null>(null);
  const [quizGuess, setQuizGuess] = useState<number | null>(null);
  const [quizDisplayHours, setQuizDisplayHours] = useState<number | null>(null);
  const [quizSettled, setQuizSettled] = useState(false);
  const [customName, setCustomName] = useState('');
  const [shareAspect, setShareAspect] = useState<ShareAspect>('story');
  const [loadedLogos, setLoadedLogos] = useState<Partial<Record<WrappedPlatform, HTMLImageElement>>>(
    {},
  );
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [foilTorn, setFoilTorn] = useState(false);
  const [activeThemeIdx, setActiveThemeIdx] = useState(0);
  const [receiptCardIdx, setReceiptCardIdx] = useState(0);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const folderInputRef = useRef<HTMLInputElement | null>(null);
  const workerRef = useRef<Worker | null>(null);
  const reqIdRef = useRef(0);
  const langRef = useRef(lang);
  langRef.current = lang;

  const t = WRAPPED_I18N[lang];
  const numLocale = lang === 'tr' ? 'tr-TR' : 'en-US';

  // Initialize Web Worker once
  useEffect(() => {
    const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    workerRef.current = worker;

    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const msg = event.data;
      if (msg.requestId !== reqIdRef.current) return;
      const curT = WRAPPED_I18N[langRef.current];

      if (msg.type === 'status') {
        const map = {
          extracting: curT.statusExtracting,
          reading: curT.statusReading,
          computing: curT.statusComputing,
          scanning_jsonl: curT.statusScanningJsonl,
        };
        setLoadingStatus(map[msg.messageKey]);
      } else if (msg.type === 'result') {
        setLoadingStatus(null);
        setErrorMsg(null);
        setManifestLinks(null);
        setQuizGuess(null);
        setQuizDisplayHours(null);
        setQuizSettled(false);
        setFoilTorn(false);
        setActiveThemeIdx(0);
        setReceiptCardIdx(0);
        setStats(msg.stats);
        setSlideIdx(0);
        setShareTheme(msg.stats.platform === 'chatgpt' ? 'neon_contour' : 'lime_ripple');
      } else if (msg.type === 'manifest') {
        setLoadingStatus(null);
        setErrorMsg(null);
        setManifestLinks(msg.links);
      } else if (msg.type === 'error') {
        setLoadingStatus(null);
        const errMap = {
          wrong_file: curT.errWrongFile,
          no_conversations: curT.errNoConversations,
          empty_year: curT.errEmptyYear,
          invalid_json: curT.errInvalidJson,
          no_jsonl: curT.errNoJsonl,
        };
        setErrorMsg(errMap[msg.errorKey]);
      }
    };

    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  // Build dynamic slide list (skips slides with no data)
  const slides = useMemo<SlideId[]>(() => {
    if (!stats) return [];
    const list: SlideId[] = ['cover', 'volume', 'rhythm', 'quiz', 'clock'];
    if (stats.topModels.length > 0) list.push('models');
    if (
      stats.platform === 'claude' &&
      ((stats.toolCalls ?? 0) > 0 ||
        (stats.artifactsCount ?? 0) > 0 ||
        (stats.webSearchesCount ?? 0) > 0 ||
        (stats.projectsCount ?? 0) > 0 ||
        (stats.attachmentsCount ?? 0) > 0 ||
        (stats.memoriesCount ?? 0) > 0 ||
        (stats.totalTokens ?? 0) > 0)
    ) {
      list.push('claude-extras');
    }
    list.push('themes', 'receipts', 'archetype', 'share');
    return list;
  }, [stats]);

  const quizOptions = useMemo(() => {
    if (!stats) return [];
    const exact = Math.max(1, stats.estimatedHours);
    const low = Math.max(1, Math.round(exact * 0.55));
    const high = Math.max(exact + 10, Math.round(exact * 1.6));
    return [low, exact, high];
  }, [stats]);

  const currentSlide = slides[slideIdx] ?? 'cover';

  const activePalette = useMemo(() => {
    if (currentSlide === 'share') {
      return SPOTIFY_PALETTES[shareTheme] ?? SPOTIFY_PALETTES.lime_ripple;
    }
    const pid = SLIDE_PALETTE_MAP[currentSlide] ?? 'lime_ripple';
    return SPOTIFY_PALETTES[pid];
  }, [currentSlide, shareTheme]);

  // Close KVKK modal on Escape
  useEffect(() => {
    if (!kvkkOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setKvkkOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [kvkkOpen]);

  // Keyboard navigation when viewing slides
  useEffect(() => {
    if (!stats) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setSlideIdx((prev) => Math.min(slides.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setSlideIdx((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'Escape') {
        setStats(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [stats, slides.length]);

  useEffect(() => {
    (['chatgpt', 'claude'] as WrappedPlatform[]).forEach((p) => {
      const img = new Image();
      img.onload = () => {
        setLoadedLogos((prev) => ({ ...prev, [p]: img }));
      };
      img.src = PLATFORM_LOGOS[p];
    });
  }, []);

  const shareCardUrl = useMemo(() => {
    if (!stats || currentSlide !== 'share') return '';
    return renderShareCardDataUrl(
      stats,
      lang,
      shareTheme,
      customName,
      shareAspect,
      loadedLogos[stats.platform] ?? null,
    );
  }, [stats, lang, shareTheme, customName, shareAspect, loadedLogos, currentSlide]);

  const handlePlatformChange = (next: WrappedPlatform) => {
    setPlatform(next);
    setErrorMsg(null);
    setManifestLinks(null);
    setPromptCopied(false);
    setLoadingStatus(null);
    if (stats?.isDemo) {
      setStats(getDemoStats(next, lang, stats.year));
      setSlideIdx(0);
      setShareTheme(next === 'chatgpt' ? 'neon_contour' : 'lime_ripple');
    } else if (stats && stats.platform !== next) {
      setStats(null);
    }
  };

  const requireConsent = (): boolean => {
    if (privacyAccepted) {
      setConsentWarning(false);
      return true;
    }
    setConsentWarning(true);
    return false;
  };

  const handleFilesSelected = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0 || !workerRef.current) return;
    if (!requireConsent()) return;
    const files = Array.from(fileList);
    setErrorMsg(null);
    setManifestLinks(null);
    setLoadingStatus(t.statusReading);

    const requestId = ++reqIdRef.current;
    const payload: WorkerRequest = {
      type: 'parse',
      requestId,
      platform,
      sourceMode: platform === 'claude' ? claudeMode : 'standard',
      files,
    };
    workerRef.current.postMessage(payload);
  };

  const handleYearChange = (year: YearSelection) => {
    if (!stats) return;
    if (stats.isDemo) {
      setStats(getDemoStats(stats.platform, lang, year));
      return;
    }
    if (!workerRef.current) return;
    const requestId = ++reqIdRef.current;
    workerRef.current.postMessage({
      type: 'recompute',
      requestId,
      targetYear: year,
    } satisfies WorkerRequest);
  };

  // Dramatic count-up for Quiz reveal (0 -> ... -> exact estimatedHours)
  useEffect(() => {
    if (quizGuess === null || !stats) {
      setQuizDisplayHours(null);
      setQuizSettled(false);
      return;
    }
    const target = Math.max(1, stats.estimatedHours);
    const duration = 1250;
    const start = performance.now();
    let lastTickStep = -1;
    let rafId = 0;

    setQuizSettled(false);
    setQuizDisplayHours(0);

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      setQuizDisplayHours(current);

      const tickStep = Math.floor(progress * 10);
      if (tickStep > lastTickStep && progress < 0.98) {
        lastTickStep = tickStep;
        playCountTick(soundEnabled, progress);
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setQuizDisplayHours(target);
        setQuizSettled(true);
        playRevealPop(soundEnabled);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [quizGuess, stats, soundEnabled]);

  const handleLaunchDemo = () => {
    setErrorMsg(null);
    setManifestLinks(null);
    setQuizGuess(null);
    setQuizDisplayHours(null);
    setQuizSettled(false);
    setFoilTorn(false);
    setActiveThemeIdx(0);
    setReceiptCardIdx(0);
    setLoadingStatus(null);
    setStats(getDemoStats(platform, lang, 2026));
    setSlideIdx(0);
    setShareTheme(platform === 'chatgpt' ? 'neon_contour' : 'lime_ripple');
  };

  const handleDownloadCard = () => {
    if (!stats) return;
    const url =
      shareCardUrl ||
      renderShareCardDataUrl(
        stats,
        lang,
        shareTheme,
        customName,
        shareAspect,
        loadedLogos[stats.platform] ?? null,
      );
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = `${stats.platform}-wrapped-${stats.year}-${shareAspect}.png`;
    a.click();
  };

  const activePrompt = useMemo(() => getSelfRunPrompt(platform, lang), [platform, lang]);

  const previewDeckUrls = useMemo(() => {
    if (stats) return [];
    const sample = getDemoStats(platform, lang, 2026);
    const logo = loadedLogos[platform] ?? null;
    return DECK_PREVIEW_THEMES.map((themeId) =>
      renderShareCardDataUrl(sample, lang, themeId, undefined, 'story', logo),
    );
  }, [stats, platform, lang, loadedLogos]);

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(activePrompt);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = activePrompt;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setPromptCopied(true);
    window.setTimeout(() => setPromptCopied(false), 2200);
  };

  const isIOSDevice = useMemo(() => {
    if (typeof navigator === 'undefined') return false;
    const ua = navigator.userAgent || '';
    return /iphone|ipad|ipod/i.test(ua) || (ua.includes('Macintosh') && navigator.maxTouchPoints > 1);
  }, []);

  const handleOpenPlatformApp = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const ua = navigator.userAgent || '';
    const isAndroid = /android/i.test(ua);
    const webUrl = platform === 'claude' ? 'https://claude.ai/new' : 'https://chatgpt.com/';

    if (isAndroid) {
      e.preventDefault();
      const pkg = platform === 'claude' ? 'com.anthropic.claude' : 'com.openai.chatgpt';
      const path = platform === 'claude' ? 'claude.ai/new' : 'chatgpt.com/';
      const fallback = encodeURIComponent(webUrl);
      window.location.href = `intent://${path}#Intent;scheme=https;package=${pkg};S.browser_fallback_url=${fallback};end`;
    }
    // On iOS, native same-tab <a> navigation (no target="_blank" and no JS redirect)
    // reliably triggers Apple Universal Links when the app is installed.
  };

  const guideSteps =
    platform === 'chatgpt'
      ? t.stepsChatGPT
      : claudeMode === 'claude-code'
        ? t.stepsClaudeCode
        : t.stepsClaudeWeb;

  // Prepare last 126 days (18x7) for heatmap
  const heatmapCells = useMemo(() => {
    if (!stats) return [];
    const keys = Object.keys(stats.dailyCounts).sort();
    const endDate = keys.length > 0 ? new Date(`${keys[keys.length - 1]}T00:00:00`) : new Date();
    const cells: Array<{ date: string; count: number }> = [];
    for (let i = 125; i >= 0; i--) {
      const d = new Date(endDate);
      d.setDate(d.getDate() - i);
      const dk = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      cells.push({ date: dk, count: stats.dailyCounts[dk] ?? 0 });
    }
    return cells;
  }, [stats]);

  return (
    <main className="wrapped-shell bento-page-transition" data-platform={platform}>
      {/* Top Bar: Platform Switcher + Language Toggle */}
      <div className="wrapped-topbar">
        <div className="wrapped-platform-switch" role="tablist" aria-label="AI Platform">
          <motion.div
            className="wrapped-platform-pill"
            animate={{ x: platform === 'chatgpt' ? '0%' : '100%' }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          />
          <button
            type="button"
            role="tab"
            aria-selected={platform === 'chatgpt'}
            className={`wrapped-platform-btn ${platform === 'chatgpt' ? 'is-active' : ''}`}
            onClick={() => handlePlatformChange('chatgpt')}
          >
            <img src={PLATFORM_LOGOS.chatgpt} alt="" className="wrapped-tab-logo" />
            <span>{t.platformChatGPT}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={platform === 'claude'}
            className={`wrapped-platform-btn ${platform === 'claude' ? 'is-active' : ''}`}
            onClick={() => handlePlatformChange('claude')}
          >
            <img src={PLATFORM_LOGOS.claude} alt="" className="wrapped-tab-logo" />
            <span>{t.platformClaude}</span>
          </button>
        </div>

        <div className="wrapped-right-controls">
          <div className="wrapped-lang-switch" role="group" aria-label="Language">
            <button
              type="button"
              className={`wrapped-lang-btn ${lang === 'tr' ? 'is-active' : ''}`}
              onClick={() => {
                setLang('tr');
                if (stats?.isDemo) setStats(getDemoStats(stats.platform, 'tr', stats.year));
              }}
            >
              TR
            </button>
            <button
              type="button"
              className={`wrapped-lang-btn ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => {
                setLang('en');
                if (stats?.isDemo) setStats(getDemoStats(stats.platform, 'en', stats.year));
              }}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {!stats ? (
        /* LANDING & UPLOAD VIEW (Scrollable Stack) */
        <div className="wrapped-landing-stack">
          {previewDeckUrls[0] && (
            <div className="wrapped-spin-showcase" aria-hidden="true">
              <div className="wrapped-spin-card-3d">
                <div className="wrapped-spin-face wrapped-spin-face-front">
                  <img src={previewDeckUrls[0]} alt="" />
                  <div className="wrapped-spin-gloss" />
                </div>
                <div className="wrapped-spin-face wrapped-spin-face-back">
                  <div className="wrapped-spin-back-logo">
                    <img src={PLATFORM_LOGOS[platform]} alt="" />
                  </div>
                  <div className="wrapped-spin-back-year">2026</div>
                  <div className="wrapped-spin-gloss" />
                </div>
              </div>
            </div>
          )}

          <section className="wrapped-hero-card">
            <div className="wrapped-privacy-pill">
              <ShieldCheck size={15} />
              <span>{t.privacyBadge}</span>
            </div>

            <div className="wrapped-hero-title-row">
              <span className="wrapped-hero-logo-wrap">
                <img
                  src={PLATFORM_LOGOS[platform]}
                  alt={platform === 'chatgpt' ? 'ChatGPT Logo' : 'Claude Logo'}
                  className="wrapped-hero-logo"
                />
              </span>
              <h1 className="wrapped-h1" style={{ margin: 0 }}>
                {platform === 'claude' ? t.heroTitleClaude : t.heroTitleChatGPT}
              </h1>
            </div>
            <p className="wrapped-lead">{t.pageSubtitle}</p>

            {platform === 'claude' && (
              <div className="wrapped-submode-tabs">
                <button
                  type="button"
                  className={`wrapped-submode-btn ${claudeMode === 'web-export' ? 'is-active' : ''}`}
                  onClick={() => {
                    setClaudeMode('web-export');
                    setErrorMsg(null);
                  }}
                >
                  {t.claudeModeWeb}
                </button>
                <button
                  type="button"
                  className={`wrapped-submode-btn ${claudeMode === 'claude-code' ? 'is-active' : ''}`}
                  onClick={() => {
                    setClaudeMode('claude-code');
                    setErrorMsg(null);
                  }}
                >
                  {t.claudeModeCode}
                </button>
              </div>
            )}

            <label
              className={`wrapped-consent-box ${privacyAccepted ? 'is-checked' : ''} ${
                consentWarning && !privacyAccepted ? 'is-warning' : ''
              }`}
            >
              <input
                type="checkbox"
                checked={privacyAccepted}
                onChange={(e) => {
                  setPrivacyAccepted(e.target.checked);
                  if (e.target.checked) setConsentWarning(false);
                }}
              />
              <span>
                {t.privacyConsentLabel}
                <button
                  type="button"
                  className="wrapped-kvkk-link"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setKvkkOpen(true);
                  }}
                >
                  {t.kvkkLinkText}
                </button>
                {t.kvkkConsentSuffix}
              </span>
            </label>

            {consentWarning && !privacyAccepted && (
              <div className="wrapped-consent-warning" role="alert">
                <AlertCircle size={14} />
                <span>{t.privacyConsentWarning}</span>
              </div>
            )}

            <div
              className={`wrapped-dropzone ${isDragging ? 'is-dragging' : ''}`}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFilesSelected(e.dataTransfer.files);
              }}
              onClick={() => {
                if (!requireConsent()) return;
                if (platform === 'claude' && claudeMode === 'claude-code') {
                  folderInputRef.current?.click();
                } else {
                  fileInputRef.current?.click();
                }
              }}
            >
              <div className="wrapped-dropzone-icon">
                {platform === 'claude' && claudeMode === 'claude-code' ? (
                  <FolderOpen size={22} />
                ) : (
                  <Upload size={22} />
                )}
              </div>

              <h3>
                {platform === 'claude' && claudeMode === 'claude-code'
                  ? t.dropzoneTitleFolder
                  : t.dropzoneTitleZip}
              </h3>
              <p>
                {platform === 'claude' && claudeMode === 'claude-code'
                  ? t.dropzoneHintFolder
                  : t.dropzoneHintZip}
              </p>

              <div className="wrapped-dropzone-actions" onClick={(e) => e.stopPropagation()}>
                {platform === 'claude' && claudeMode === 'claude-code' ? (
                  <>
                    <button
                      type="button"
                      className="wrapped-btn-primary"
                      onClick={() => {
                        if (requireConsent()) folderInputRef.current?.click();
                      }}
                    >
                      <FolderOpen size={16} /> {t.selectFolderBtn}
                    </button>
                    <button
                      type="button"
                      className="wrapped-btn-secondary"
                      onClick={() => {
                        if (requireConsent()) fileInputRef.current?.click();
                      }}
                    >
                      <Upload size={16} /> .jsonl / .zip
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="wrapped-btn-primary"
                    onClick={() => {
                      if (requireConsent()) fileInputRef.current?.click();
                    }}
                  >
                    <Upload size={16} /> {t.selectFileBtn}
                  </button>
                )}

                <button
                  type="button"
                  className="wrapped-btn-secondary"
                  onClick={handleLaunchDemo}
                >
                  <Sparkles size={16} /> {t.tryDemoBtn}
                </button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept={
                  platform === 'claude' && claudeMode === 'claude-code' ? '.jsonl,.zip' : undefined
                }
                multiple={platform === 'claude'}
                hidden
                onChange={(e) => {
                  handleFilesSelected(e.target.files);
                  e.target.value = '';
                }}
              />

              <input
                ref={folderInputRef}
                type="file"
                // @ts-expect-error webkitdirectory is supported in Chromium/WebKit/Firefox
                webkitdirectory=""
                directory=""
                multiple
                hidden
                onChange={(e) => {
                  handleFilesSelected(e.target.files);
                  e.target.value = '';
                }}
              />
            </div>

            {loadingStatus && (
              <div className="wrapped-status-box">
                <Loader2 size={16} className="wrapped-spin" />
                <span>{loadingStatus}</span>
              </div>
            )}

            {errorMsg && (
              <div className="wrapped-error-box" role="alert">
                <AlertCircle size={16} />
                <span>{errorMsg}</span>
              </div>
            )}

            {manifestLinks && manifestLinks.length > 0 && (() => {
              const primaryLinks = manifestLinks.filter((l) => l.category === 'conversations');
              const extraLinks = manifestLinks.filter((l) => l.category !== 'conversations');
              const shownPrimary = primaryLinks.length > 0 ? primaryLinks : manifestLinks;
              return (
                <div className="wrapped-manifest-box" role="region" aria-label={t.manifestTitle}>
                  <div className="wrapped-manifest-head">
                    <strong>{t.manifestTitle}</strong>
                    <button
                      type="button"
                      className="wrapped-manifest-dismiss"
                      onClick={() => setManifestLinks(null)}
                    >
                      {t.manifestDismiss}
                    </button>
                  </div>
                  <p>{t.manifestDesc}</p>
                  <div className="wrapped-manifest-actions">
                    {shownPrimary.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wrapped-btn-primary"
                      >
                        <Download size={16} />
                        <span>
                          {t.manifestDownloadPrefix} ({link.filename})
                        </span>
                        <ExternalLink size={14} />
                      </a>
                    ))}
                  </div>
                  {extraLinks.length > 0 && (
                    <div className="wrapped-manifest-extras">
                      <span>{t.manifestOptionalLabel}</span>
                      <div className="wrapped-manifest-actions">
                        {extraLinks.map((link, idx) => (
                          <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="wrapped-btn-secondary"
                            style={{ padding: '7px 12px', fontSize: 12 }}
                          >
                            <Download size={13} />
                            <span>{link.filename}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                  <small>{t.manifestNote}</small>
                </div>
              );
            })()}

            <div style={{ textAlign: 'center' }}>
              <button
                type="button"
                className="wrapped-scroll-cue"
                onClick={() => {
                  document.getElementById('nasil-yapilir')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>{t.scrollHint}</span>
                <ArrowDown size={14} />
              </button>
            </div>
          </section>

          {/* SELF-RUN PROMPT CARD (No Upload Needed) */}
          <section className="wrapped-prompt-card" aria-label={t.promptSection.badge}>
            {previewDeckUrls.length > 0 && (
              <div className="wrapped-preview-deck-wrap">
                <div
                  className="wrapped-preview-deck"
                  role="button"
                  tabIndex={0}
                  aria-label={lang === 'tr' ? 'Örnek kart destesi' : 'Sample card deck'}
                  onClick={() => setPreviewDeckIdx((prev) => (prev + 1) % previewDeckUrls.length)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setPreviewDeckIdx((prev) => (prev + 1) % previewDeckUrls.length);
                    }
                  }}
                >
                  {previewDeckUrls.map((url, idx) => {
                    const offset =
                      (idx - previewDeckIdx + previewDeckUrls.length) % previewDeckUrls.length;
                    const xShift = offset === 0 ? 0 : offset === 1 ? 48 : offset === 2 ? -48 : 88;
                    const rot = offset === 0 ? 0 : offset === 1 ? 6 : offset === 2 ? -6 : 11;
                    const scale = offset === 0 ? 1 : offset === 3 ? 0.84 : 0.91;
                    const zIndex = previewDeckUrls.length - offset;
                    const opacity = offset === 3 ? 0.72 : 1;
                    return (
                      <motion.img
                        key={DECK_PREVIEW_THEMES[idx]}
                        src={url}
                        alt={`${platform} sample card ${idx + 1}`}
                        className="wrapped-preview-deck-card"
                        animate={{ x: xShift, rotate: rot, scale, opacity }}
                        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                        style={{ zIndex }}
                      />
                    );
                  })}
                </div>
              </div>
            )}

            <div className="wrapped-prompt-header">
              <div>
                <div className="wrapped-privacy-pill" style={{ marginBottom: 10 }}>
                  <Sparkles size={14} />
                  <span>{t.promptSection.badge}</span>
                </div>
                <h2 className="wrapped-guide-title" style={{ marginBottom: 6 }}>
                  {platform === 'claude' ? t.promptSection.titleClaude : t.promptSection.titleChatGPT}
                </h2>
                <p className="wrapped-guide-intro" style={{ margin: 0 }}>
                  {platform === 'claude' ? t.promptSection.descClaude : t.promptSection.descChatGPT}
                </p>
              </div>
              <span className="wrapped-hero-logo-wrap">
                <img
                  src={PLATFORM_LOGOS[platform]}
                  alt={platform === 'chatgpt' ? 'ChatGPT Logo' : 'Claude Logo'}
                  className="wrapped-hero-logo"
                />
              </span>
            </div>

            <div className="wrapped-prompt-chips">
              {(platform === 'claude'
                ? t.promptSection.chipsClaude
                : t.promptSection.chipsChatGPT
              ).map((chip) => (
                <span key={chip} className="wrapped-prompt-chip">
                  {chip}
                </span>
              ))}
            </div>

            <div className="wrapped-prompt-actions">
              <button
                type="button"
                className="wrapped-btn-primary"
                onClick={handleCopyPrompt}
              >
                {promptCopied ? <Check size={16} /> : <Copy size={16} />}
                <span>{promptCopied ? t.promptSection.copiedBtn : t.promptSection.copyBtn}</span>
              </button>

              <a
                href={platform === 'claude' ? 'https://claude.ai/new' : 'https://chatgpt.com/'}
                target={isIOSDevice ? undefined : '_blank'}
                rel={isIOSDevice ? undefined : 'noopener noreferrer'}
                className="wrapped-btn-secondary"
                onClick={handleOpenPlatformApp}
              >
                <span>
                  {platform === 'claude' ? t.promptSection.openClaude : t.promptSection.openChatGPT}
                </span>
                <ExternalLink size={14} />
              </a>
            </div>
          </section>

          {/* HOW IT WORKS (Scrollable section below) */}
          <section id="nasil-yapilir" className="wrapped-guide-card">
            <h2 className="wrapped-guide-title">{t.howToTitle}</h2>
            <p className="wrapped-guide-intro">{t.howToIntro}</p>
            <ol className="wrapped-steps-grid">
              {guideSteps.map((step, i) => (
                <li key={i} className="wrapped-step-item">
                  <span className="wrapped-step-num">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="wrapped-privacy-box">
              <div className="wrapped-privacy-box-title">
                <ShieldCheck size={15} />
                <span>{t.privacyBoxTitle}</span>
              </div>
              <ul>
                {t.privacyBoxPoints.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* FAQ SECTION */}
          <section id="sss" className="wrapped-faq-card">
            <h2 className="wrapped-guide-title">{t.faqTitle}</h2>
            <div className="wrapped-faq-list">
              {t.faqs.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} className={`wrapped-faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="wrapped-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={17} className="wrapped-faq-chevron" />
                    </button>
                    {isOpen && <div className="wrapped-faq-answer">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        /* INTERACTIVE STORY SLIDES VIEW */
        <section>
          <div className="wrapped-story-toolbar">
            <div className="wrapped-year-pills">
              {stats.availableYears.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  className={`wrapped-year-pill ${stats.year === yr ? 'is-active' : ''}`}
                  onClick={() => handleYearChange(yr)}
                >
                  {yr}
                </button>
              ))}
              <button
                type="button"
                className={`wrapped-year-pill ${stats.year === 'all' ? 'is-active' : ''}`}
                onClick={() => handleYearChange('all')}
              >
                {t.allYears}
              </button>
            </div>

            {stats.isDemo && (
              <span className="wrapped-demo-tag">
                <Sparkles size={13} /> {t.demoBadge}
              </span>
            )}
          </div>

          <div className="wrapped-story-stage">
            <div className="wrapped-stage-row">
              <button
                type="button"
                className="wrapped-side-arrow"
                aria-label={t.prevSlide}
                disabled={slideIdx === 0}
                onClick={() => {
                  playTapChime(soundEnabled);
                  setSlideIdx((prev) => Math.max(0, prev - 1));
                }}
              >
                <ChevronLeft size={20} />
              </button>

              <div
                className="wrapped-story-card"
                data-platform={stats.platform}
                style={
                  {
                    background: buildRippleCssBackground(activePalette),
                    '--wr-accent': activePalette.accent,
                  } as React.CSSProperties
                }
              >
              <div className="wrapped-story-grain" aria-hidden="true" />
              {/* Progress bars + Spotify-style Top Chrome (<, Logo, Sound) */}
              <div className="wrapped-progress-row">
                {slides.map((sId, idx) => (
                  <div
                    key={sId}
                    className={`wrapped-progress-seg ${
                      idx < slideIdx ? 'is-done' : idx === slideIdx ? 'is-active' : ''
                    }`}
                    onClick={() => {
                      playTapChime(soundEnabled);
                      setSlideIdx(idx);
                    }}
                  >
                    <div className="wrapped-progress-fill" />
                  </div>
                ))}
              </div>

              <div className="wrapped-spotify-top-chrome">
                <button
                  type="button"
                  className="wrapped-chrome-circle"
                  aria-label={t.prevSlide}
                  onClick={() => {
                    playTapChime(soundEnabled);
                    if (slideIdx === 0) setStats(null);
                    else setSlideIdx((prev) => prev - 1);
                  }}
                >
                  <ChevronLeft size={18} />
                </button>

                <div className="wrapped-chrome-center-logo">
                  <img
                    src={PLATFORM_LOGOS[stats.platform]}
                    alt={stats.platform === 'chatgpt' ? 'ChatGPT Logo' : 'Claude Logo'}
                  />
                </div>

                <button
                  type="button"
                  className="wrapped-chrome-circle"
                  aria-label={t.soundToggle}
                  title={t.soundToggle}
                  onClick={() => setSoundEnabled((s) => !s)}
                >
                  {soundEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
                </button>
              </div>

              {/* Slide Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${currentSlide}-${stats.year}-${stats.platform}`}
                  className="wrapped-slide-body"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                >
                  {currentSlide === 'cover' && (
                    <div className="wrapped-capsule-wrap">
                      <div className="wrapped-neon-capsule">
                        <div className="wrapped-kicker">{t.slides.coverKicker}</div>
                        <h2 className="wrapped-capsule-title">
                          {stats.year === 'all' ? t.allYears : stats.year}
                        </h2>
                        <div className="wrapped-capsule-stat">
                          <AnimatedNumber value={stats.totalConversations} locale={numLocale} />
                        </div>
                        <div className="wrapped-stat-sub">{t.slides.coverConversations}</div>
                      </div>
                      {stats.firstConversationDate && (
                        <div className="wrapped-capsule-since">
                          {t.slides.coverSince}: {stats.firstConversationDate} ·{' '}
                          {stats.daysSinceFirst.toLocaleString(numLocale)} {t.slides.coverDaysAgo}
                        </div>
                      )}
                    </div>
                  )}

                  {currentSlide === 'volume' && (
                    <div className="wrapped-giant-num-slide">
                      <div className="wrapped-kicker">{t.slides.volumeKicker}</div>
                      <div className="wrapped-giant-number">
                        <AnimatedNumber value={stats.totalMessages} locale={numLocale} />
                      </div>
                      <h2 className="wrapped-slide-title" style={{ marginBottom: 8, fontSize: 22 }}>
                        {t.slides.volumeTitle}
                      </h2>
                      <div className="wrapped-stat-sub">
                        {stats.yoyGrowthPct !== null
                          ? `${stats.yoyGrowthPct >= 0 ? '+' : ''}${stats.yoyGrowthPct}% ${
                              stats.yoyGrowthPct >= 0
                                ? t.slides.volumeGrowthUp
                                : t.slides.volumeGrowthDown
                            }`
                          : t.slides.volumeGrowthFlat}
                      </div>

                      <div className="wrapped-stat-grid" style={{ width: '100%' }}>
                        <div className="wrapped-mini-box">
                          <div className="wrapped-mini-val">
                            <AnimatedNumber value={stats.userMessages} locale={numLocale} />
                          </div>
                          <div className="wrapped-mini-lbl">{t.slides.volumeUserMsgs}</div>
                        </div>
                        <div className="wrapped-mini-box">
                          <div className="wrapped-mini-val">
                            <AnimatedNumber value={stats.totalWords} locale={numLocale} />
                          </div>
                          <div className="wrapped-mini-lbl">{t.slides.volumeWords}</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {currentSlide === 'rhythm' && (
                    <div>
                      <div className="wrapped-kicker">{t.slides.rhythmKicker}</div>
                      <h2 className="wrapped-slide-title">{t.slides.rhythmTitle}</h2>

                      <div className="wrapped-stat-grid" style={{ marginTop: 0 }}>
                        <div className="wrapped-mini-box">
                          <div className="wrapped-mini-val">
                            <AnimatedNumber value={stats.activeDays} locale={numLocale} />
                          </div>
                          <div className="wrapped-mini-lbl">{t.slides.rhythmActiveDays}</div>
                        </div>
                        <div className="wrapped-mini-box">
                          <div className="wrapped-mini-val">
                            <AnimatedNumber
                              value={stats.longestStreak}
                              locale={numLocale}
                              suffix={` ${t.shareCard.daysUnit}`}
                            />
                          </div>
                          <div className="wrapped-mini-lbl">{t.slides.rhythmStreak}</div>
                        </div>
                      </div>

                      <div className="wrapped-stat-sub" style={{ marginTop: 18 }}>
                        {t.slides.rhythmHeatmapLabel}
                      </div>
                      <div className="wrapped-heatmap">
                        {heatmapCells.map((cell) => {
                          const alpha =
                            cell.count === 0
                              ? 0.08
                              : Math.min(0.95, 0.25 + Math.log2(cell.count + 1) * 0.16);
                          return (
                            <div
                              key={cell.date}
                              className="wrapped-heat-cell"
                              title={`${cell.date}: ${cell.count}`}
                              style={{
                                background:
                                  cell.count === 0
                                    ? 'rgba(255,255,255,0.08)'
                                    : stats.platform === 'chatgpt'
                                      ? `rgba(16, 163, 127, ${alpha})`
                                      : `rgba(217, 119, 87, ${alpha})`,
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {currentSlide === 'quiz' && (
                    <div>
                      <div className="wrapped-kicker">{t.slides.quizKicker}</div>
                      <h2 className="wrapped-slide-title">{t.slides.quizTitle}</h2>
                      <p className="wrapped-stat-sub" style={{ marginBottom: 18 }}>
                        {t.slides.quizSubtitle}
                      </p>

                      <div className="wrapped-quiz-options">
                        {quizOptions.map((opt) => {
                          const isSelected = quizGuess === opt;
                          const isExact = opt === Math.max(1, stats.estimatedHours);
                          return (
                            <button
                              key={opt}
                              type="button"
                              className={`wrapped-quiz-btn ${
                                quizGuess !== null
                                  ? isExact
                                    ? 'is-correct'
                                    : isSelected
                                      ? 'is-selected'
                                      : ''
                                  : ''
                              }`}
                              onClick={() => setQuizGuess(opt)}
                            >
                              <span>{opt.toLocaleString(numLocale)}h</span>
                            </button>
                          );
                        })}
                      </div>

                      {quizGuess !== null && quizDisplayHours !== null && (
                        <div className="wrapped-quiz-reveal-headline">
                          <div className="wrapped-quiz-reveal-kicker">
                            {t.slides.quizRevealExactPrefix}
                          </div>
                          <div className="wrapped-quiz-reveal-num">
                            {quizDisplayHours.toLocaleString(numLocale)} {t.slides.quizRevealHourUnit}
                          </div>
                          {quizSettled && (
                            <motion.div
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="wrapped-quiz-reveal-verdict"
                            >
                              {quizGuess === Math.max(1, stats.estimatedHours)
                                ? t.slides.quizCorrect
                                : t.slides.quizClose}
                            </motion.div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {currentSlide === 'clock' && (
                    <div>
                      <div className="wrapped-kicker">{t.slides.clockKicker}</div>
                      <h2 className="wrapped-slide-title">{t.slides.clockTitle}</h2>
                      <div className="wrapped-big-stat">
                        <AnimatedNumber value={stats.estimatedHours} locale={numLocale} suffix="h" />
                      </div>
                      <div className="wrapped-stat-sub">{t.slides.clockHours}</div>

                      <div className="wrapped-stat-grid">
                        <div className="wrapped-mini-box">
                          <div className="wrapped-mini-val">
                            {t.weekdaysFull[stats.peakWeekday]}
                          </div>
                          <div className="wrapped-mini-lbl">{t.slides.clockPeakDay}</div>
                        </div>
                        <div className="wrapped-mini-box">
                          <div className="wrapped-mini-val">
                            {String(stats.peakHour).padStart(2, '0')}:00
                          </div>
                          <div className="wrapped-mini-lbl">{t.slides.clockPeakHour}</div>
                        </div>
                      </div>

                      <div className="wrapped-stat-sub" style={{ marginTop: 16 }}>
                        {t.slides.clockHourlyTitle}
                      </div>
                      <div className="wrapped-hourly-chart">
                        {(() => {
                          const maxH = Math.max(1, ...stats.hourlyDistribution);
                          return stats.hourlyDistribution.map((val, hr) => (
                            <div
                              key={hr}
                              className={`wrapped-hour-col ${hr === stats.peakHour ? 'is-peak' : ''}`}
                              style={{ height: `${Math.max(8, Math.round((val / maxH) * 100))}%` }}
                              title={`${String(hr).padStart(2, '0')}:00 — ${val}`}
                            />
                          ));
                        })()}
                      </div>
                    </div>
                  )}

                  {currentSlide === 'models' && (
                    !foilTorn ? (
                      <div className="wrapped-foil-stage">
                        <button
                          type="button"
                          className="wrapped-foil-pack"
                          onClick={() => {
                            playFoilTear(soundEnabled);
                            setFoilTorn(true);
                          }}
                        >
                          <div className="wrapped-foil-stamp">{t.slides.foilPackStamp}</div>
                          <div className="wrapped-foil-title">{t.slides.foilPackTitleModel}</div>
                          <div className="wrapped-foil-footer">
                            <span>{t.slides.foilPackFooter}</span>
                            <span>1-{stats.topModels.length}</span>
                          </div>
                        </button>
                        <div className="wrapped-foil-hint">{t.slides.foilPackHint}</div>
                      </div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.28 }}
                      >
                        <div className="wrapped-kicker">{t.slides.modelsKicker}</div>
                        <h2 className="wrapped-slide-title">{t.slides.modelsTitle}</h2>
                        <div className="wrapped-spotify-rank-list">
                          {stats.topModels.map((m, idx) => (
                            <div key={m.name} className="wrapped-spotify-rank-row">
                              <span className="wrapped-spotify-rank-num">{idx + 1}</span>
                              <div className="wrapped-spotify-rank-meta">
                                <div className="wrapped-spotify-rank-name">{m.name}</div>
                                <div className="wrapped-spotify-rank-sub">
                                  {m.count.toLocaleString(numLocale)} {t.slides.modelsCountUnit}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )
                  )}

                  {currentSlide === 'claude-extras' && (
                    <div>
                      <div className="wrapped-kicker">{t.slides.claudeExtrasKicker}</div>
                      <h2 className="wrapped-slide-title">
                        {(stats.toolCalls ?? 0) > 0
                          ? t.slides.claudeExtrasTitleCode
                          : t.slides.claudeExtrasTitleWeb}
                      </h2>

                      <div className="wrapped-stat-grid" style={{ marginTop: 0 }}>
                        {(stats.toolCalls ?? 0) > 0 && (
                          <div className="wrapped-mini-box">
                            <div className="wrapped-mini-val">
                              {(stats.toolCalls ?? 0).toLocaleString(numLocale)}
                            </div>
                            <div className="wrapped-mini-lbl">{t.slides.claudeToolCalls}</div>
                          </div>
                        )}
                        {(stats.estimatedApiCostUsd ?? 0) > 0 && (
                          <div className="wrapped-mini-box">
                            <div className="wrapped-mini-val">${stats.estimatedApiCostUsd}</div>
                            <div className="wrapped-mini-lbl">{t.slides.claudeApiCost}</div>
                          </div>
                        )}
                        {(stats.artifactsCount ?? 0) > 0 && (
                          <div className="wrapped-mini-box">
                            <div className="wrapped-mini-val">{stats.artifactsCount}</div>
                            <div className="wrapped-mini-lbl">{t.slides.claudeArtifacts}</div>
                          </div>
                        )}
                        {(stats.webSearchesCount ?? 0) > 0 && (
                          <div className="wrapped-mini-box">
                            <div className="wrapped-mini-val">{stats.webSearchesCount}</div>
                            <div className="wrapped-mini-lbl">{t.slides.claudeWebSearches}</div>
                          </div>
                        )}
                        {(stats.projectsCount ?? 0) > 0 && (
                          <div className="wrapped-mini-box">
                            <div className="wrapped-mini-val">{stats.projectsCount}</div>
                            <div className="wrapped-mini-lbl">{t.slides.claudeProjects}</div>
                          </div>
                        )}
                        {(stats.attachmentsCount ?? 0) > 0 && (
                          <div className="wrapped-mini-box">
                            <div className="wrapped-mini-val">{stats.attachmentsCount}</div>
                            <div className="wrapped-mini-lbl">{t.slides.claudeAttachments}</div>
                          </div>
                        )}
                        {(stats.memoriesCount ?? 0) > 0 && (
                          <div className="wrapped-mini-box">
                            <div className="wrapped-mini-val">{stats.memoriesCount}</div>
                            <div className="wrapped-mini-lbl">{t.slides.claudeMemories}</div>
                          </div>
                        )}
                      </div>

                      {stats.topTools && stats.topTools.length > 0 && (
                        <div style={{ marginTop: 18 }}>
                          <div className="wrapped-stat-sub" style={{ marginBottom: 8 }}>
                            {t.slides.claudeTopTools}
                          </div>
                          <div className="wrapped-bar-list">
                            {stats.topTools.slice(0, 4).map((tool) => (
                              <div key={tool.name} className="wrapped-bar-head">
                                <span>{tool.name}</span>
                                <span>{tool.count.toLocaleString(numLocale)}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {stats.topLanguages && stats.topLanguages.length > 0 && (
                        <div style={{ marginTop: 14 }}>
                          <div className="wrapped-stat-sub" style={{ marginBottom: 6 }}>
                            {t.slides.claudeTopLangs}:{' '}
                            <strong style={{ color: '#fff' }}>
                              {stats.topLanguages.map((l) => l.name).join(', ')}
                            </strong>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {currentSlide === 'themes' && (
                    <div>
                      <div className="wrapped-kicker">{t.slides.themesKicker}</div>
                      <h2 className="wrapped-slide-title" style={{ marginBottom: 6 }}>
                        {t.slides.themesTitle}
                      </h2>
                      <div className="wrapped-stat-sub" style={{ marginBottom: 14 }}>
                        {t.slides.themesTapHint}
                      </div>

                      <div className="wrapped-hairline-list">
                        {stats.themes.map((th, idx) => {
                          const isSelected = activeThemeIdx === idx;
                          return (
                            <button
                              key={th.id}
                              type="button"
                              className={`wrapped-hairline-row ${isSelected ? 'is-selected' : ''}`}
                              onClick={() => {
                                playTapChime(soundEnabled);
                                setActiveThemeIdx(idx);
                              }}
                            >
                              <span className="wrapped-hairline-num">{idx + 1}</span>
                              <div className="wrapped-hairline-main">
                                <div className="wrapped-hairline-title">{t.themes[th.id]}</div>
                                {isSelected && (
                                  <div className="wrapped-hairline-sub">
                                    {th.count.toLocaleString(numLocale)} {t.slides.themesPromptCount}{' '}
                                    · %{th.pct}
                                  </div>
                                )}
                              </div>
                              <span className="wrapped-hairline-icon">
                                {isSelected ? <BarChart2 size={16} /> : <Play size={13} />}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="wrapped-mini-box" style={{ marginTop: 14 }}>
                        <div className="wrapped-mini-val">
                          <AnimatedNumber value={stats.politenessScore} locale={numLocale} prefix="%" />
                        </div>
                        <div className="wrapped-mini-lbl">
                          {t.slides.politenessLabel} · {stats.politeCount.toLocaleString(numLocale)}{' '}
                          {t.slides.politeCountLabel}
                        </div>
                      </div>
                    </div>
                  )}

                  {currentSlide === 'receipts' && (() => {
                    const deckCards = [
                      {
                        title: `${stats.receipts.novelsEquivalent.toLocaleString(numLocale)} ${t.slides.receiptsNovelsUnit}`,
                        sub: `${t.slides.receiptsNovelsLabel} · ${t.slides.receiptsLongestPrompt}: ${stats.longestPromptWords} ${t.slides.receiptsWordsUnit}`,
                      },
                      {
                        title: stats.receipts.latestNightTime ?? '22:45',
                        sub: `${t.slides.receiptsLatestNight}${
                          stats.peakDay
                            ? ` · ${t.slides.receiptsPeakDayPrefix} ${stats.peakDay.date} (${stats.peakDay.count} ${t.slides.receiptsPeakDaySuffix})`
                            : ''
                        }`,
                      },
                      {
                        title:
                          stats.receipts.robotUprisingStatus === 'safe'
                            ? t.slides.receiptsRobotSafe
                            : stats.receipts.robotUprisingStatus === 'neutral'
                              ? t.slides.receiptsRobotNeutral
                              : t.slides.receiptsRobotRisky,
                        sub: t.slides.receiptsRobotLabel,
                      },
                    ];
                    const activeCard = deckCards[receiptCardIdx % deckCards.length];
                    return (
                      <div>
                        <div className="wrapped-kicker">{t.slides.receiptsKicker}</div>
                        <h2 className="wrapped-slide-title" style={{ marginBottom: 14 }}>
                          {t.slides.receiptsTitle}
                        </h2>

                        <button
                          type="button"
                          className="wrapped-stacked-deck"
                          onClick={() => {
                            playRevealPop(soundEnabled);
                            setReceiptCardIdx((prev) => (prev + 1) % deckCards.length);
                          }}
                        >
                          <div className="wrapped-deck-shadow-2" />
                          <div className="wrapped-deck-shadow-1" />
                          <div className="wrapped-deck-front">
                            <span className="wrapped-deck-counter">
                              {(receiptCardIdx % deckCards.length) + 1} / {deckCards.length}
                            </span>
                            <div className="wrapped-deck-title">{activeCard.title}</div>
                            <div className="wrapped-deck-sub">{activeCard.sub}</div>
                            <span className="wrapped-deck-hint">{t.slides.receiptsDeckHint}</span>
                          </div>
                        </button>

                        {stats.receipts.habitWords.length > 0 && (
                          <div style={{ marginTop: 18 }}>
                            <div className="wrapped-stat-sub" style={{ marginBottom: 8 }}>
                              {t.slides.receiptsHabitsTitle}
                            </div>
                            <div className="wrapped-habit-chips">
                              {stats.receipts.habitWords.slice(0, 4).map((h) => (
                                <span key={h.id} className="wrapped-habit-chip">
                                  “{t.habits[h.id]}” · <strong>{h.count}×</strong>
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {currentSlide === 'archetype' && (
                    <div>
                      <div className="wrapped-kicker">{t.slides.archetypeKicker}</div>
                      <h2 className="wrapped-slide-title">{t.archetypes[stats.archetype].name}</h2>
                      <p className="wrapped-stat-sub" style={{ fontSize: 15, lineHeight: 1.55 }}>
                        {t.archetypes[stats.archetype].desc}
                      </p>

                      {stats.firstPrompt && (
                        <div className="wrapped-quote-box">
                          <div style={{ fontSize: 11, opacity: 0.65, marginBottom: 4 }}>
                            {t.slides.firstPromptLabel}
                          </div>
                          “{stats.firstPrompt}”
                        </div>
                      )}

                      {stats.longestConversationTitle && (
                        <div className="wrapped-mini-box" style={{ marginTop: 12 }}>
                          <div className="wrapped-mini-lbl" style={{ marginTop: 0, marginBottom: 4 }}>
                            {t.slides.longestChatLabel} ({stats.longestConversationMessages})
                          </div>
                          <div style={{ fontSize: 14, fontWeight: 700 }}>
                            {stats.longestConversationTitle}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {currentSlide === 'share' && (
                    <div className="wrapped-share-preview-wrap">
                      <div style={{ textAlign: 'center' }}>
                        <div className="wrapped-kicker">{t.slides.shareKicker}</div>
                        <h2 className="wrapped-slide-title" style={{ marginBottom: 6, fontSize: 22 }}>
                          {t.slides.shareTitle}
                        </h2>
                      </div>

                      {shareCardUrl && (
                        <img
                          src={shareCardUrl}
                          alt={`${stats.platform === 'chatgpt' ? 'ChatGPT' : 'Claude'} Wrapped Share Card`}
                          className={`wrapped-share-preview-img ${
                            shareAspect === 'square' ? 'is-square' : ''
                          }`}
                        />
                      )}

                      <div className="wrapped-share-controls">
                        <input
                          type="text"
                          value={customName}
                          maxLength={28}
                          onChange={(e) => setCustomName(e.target.value)}
                          placeholder={t.slides.shareNamePlaceholder}
                          className="wrapped-name-input"
                        />

                        <div className="wrapped-aspect-pills">
                          <button
                            type="button"
                            className={`wrapped-aspect-btn ${shareAspect === 'story' ? 'is-active' : ''}`}
                            onClick={() => setShareAspect('story')}
                          >
                            {t.slides.shareFormatStory}
                          </button>
                          <button
                            type="button"
                            className={`wrapped-aspect-btn ${shareAspect === 'square' ? 'is-active' : ''}`}
                            onClick={() => setShareAspect('square')}
                          >
                            {t.slides.shareFormatSquare}
                          </button>
                        </div>
                      </div>

                      <div className="wrapped-theme-swatches" aria-label={t.slides.shareThemeLabel}>
                        {SHARE_PALETTE_IDS.map((id) => {
                          const pal = SPOTIFY_PALETTES[id];
                          return (
                            <button
                              key={id}
                              type="button"
                              className={`wrapped-swatch-btn wrapped-swatch-gradient ${
                                shareTheme === id ? 'is-active' : ''
                              }`}
                              style={{ background: buildSwatchGradient(pal) }}
                              onClick={() => setShareTheme(id)}
                              title={pal.label}
                              aria-label={pal.label}
                            />
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        className="wrapped-btn-primary"
                        onClick={handleDownloadCard}
                      >
                        <Download size={16} />{' '}
                        {shareAspect === 'square'
                          ? t.slides.shareDownloadSquareBtn
                          : t.slides.shareDownloadBtn}
                      </button>

                      <div style={{ fontSize: 11, opacity: 0.65, textAlign: 'center' }}>
                        {t.slides.shareSafeNote}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Spotify-style Bottom Chrome: Prominent Sonraki + Share Pill */}
              <div className="wrapped-spotify-bottom-chrome">
                <button
                  type="button"
                  className="wrapped-next-pill"
                  disabled={slideIdx >= slides.length - 1}
                  onClick={() => {
                    playTapChime(soundEnabled);
                    setSlideIdx((prev) => Math.min(slides.length - 1, prev + 1));
                  }}
                >
                  <span>{t.nextSlide}</span>
                  <ChevronRight size={16} />
                </button>

                {currentSlide !== 'share' ? (
                  <button
                    type="button"
                    className="wrapped-share-pill-btn"
                    onClick={() => {
                      playRevealPop(soundEnabled);
                      setSlideIdx(slides.length - 1);
                    }}
                  >
                    {t.shareStoryPill}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="wrapped-nav-btn"
                    onClick={() => setSlideIdx((prev) => Math.max(0, prev - 1))}
                  >
                    <ChevronLeft size={16} /> {t.prevSlide}
                  </button>
                )}

                <span className="wrapped-slide-counter">
                  {slideIdx + 1} / {slides.length}
                </span>
              </div>
              </div>

              <button
                type="button"
                className="wrapped-side-arrow"
                aria-label={t.nextSlide}
                disabled={slideIdx >= slides.length - 1}
                onClick={() => {
                  playTapChime(soundEnabled);
                  setSlideIdx((prev) => Math.min(slides.length - 1, prev + 1));
                }}
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="wrapped-story-footer-actions">
              <button
                type="button"
                className="wrapped-btn-secondary"
                onClick={() => setSlideIdx(0)}
              >
                <RotateCcw size={15} /> {t.replayBtn}
              </button>
              <button
                type="button"
                className="wrapped-btn-secondary"
                onClick={() => setStats(null)}
              >
                <Upload size={15} /> {t.uploadAnotherBtn}
              </button>
              <button type="button" className="wrapped-btn-secondary" onClick={onBackHome}>
                {t.backHome}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Open-Source GitHub Repo Attribution */}
      <footer className="wrapped-sources-footer">
        <a
          href="https://github.com/sanjeed5/chatgpt-wrapped"
          target="_blank"
          rel="noopener noreferrer"
          className="wrapped-github-pill"
        >
          <GitHubIcon size={15} />
          <span>sanjeed5/chatgpt-wrapped</span>
        </a>
        <a
          href="https://github.com/nateherkai/claude-wrapped"
          target="_blank"
          rel="noopener noreferrer"
          className="wrapped-github-pill"
        >
          <GitHubIcon size={15} />
          <span>nateherkai/claude-wrapped</span>
        </a>
      </footer>

      {kvkkOpen &&
        createPortal(
          <div
            className="wrapped-kvkk-backdrop"
            data-platform={platform}
            style={
              {
                '--wr-accent': platform === 'claude' ? '#d97757' : '#10a37f',
                '--wr-accent-dark': platform === 'claude' ? '#b35537' : '#0a785c',
              } as React.CSSProperties
            }
            role="presentation"
            onClick={() => setKvkkOpen(false)}
          >
            <div
              className="wrapped-kvkk-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="wrapped-kvkk-title"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="wrapped-kvkk-header">
                <div>
                  <h2 id="wrapped-kvkk-title">{t.kvkkModal.title}</h2>
                  <p>{t.kvkkModal.subtitle}</p>
                </div>
                <button
                  type="button"
                  className="wrapped-kvkk-close"
                  aria-label={t.kvkkModal.closeBtn}
                  onClick={() => setKvkkOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="wrapped-kvkk-body">
                <div className="wrapped-kvkk-updated">{t.kvkkModal.lastUpdated}</div>
                {t.kvkkModal.sections.map((sec, idx) => (
                  <div key={idx} className="wrapped-kvkk-section">
                    <h3>{sec.heading}</h3>
                    <p>{sec.body}</p>
                  </div>
                ))}
              </div>

              <div className="wrapped-kvkk-footer">
                <button
                  type="button"
                  className="wrapped-btn-secondary"
                  onClick={() => setKvkkOpen(false)}
                >
                  {t.kvkkModal.closeBtn}
                </button>
                <button
                  type="button"
                  className="wrapped-btn-primary"
                  onClick={() => {
                    setPrivacyAccepted(true);
                    setConsentWarning(false);
                    setKvkkOpen(false);
                  }}
                >
                  <ShieldCheck size={16} />
                  <span>{t.kvkkModal.acceptBtn}</span>
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </main>
  );
}
