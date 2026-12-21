import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export interface LiveDemoContext {
  /** Increments on each auto-demo beat while visible and unpaused */
  tick: number;
  /** True when the widget is auto-animating */
  autoActive: boolean;
  /** Call whenever user manually clicks inside the widget to pause auto-demo briefly */
  notifyUserInteract: () => void;
}

interface LiveWidgetShellProps {
  title: string;
  tone: 'dark' | 'light';
  dockTone?: 'light' | 'dark';
  cardBackground: string;
  textColor?: string;
  glowColor: string;
  glowColor2?: string;
  intervalMs?: number;
  prefersReducedMotion: boolean;
  children: (ctx: LiveDemoContext) => React.ReactNode;
}

export function LiveWidgetShell({
  title,
  tone,
  dockTone = 'light',
  cardBackground,
  textColor,
  glowColor,
  glowColor2,
  intervalMs = 1750,
  prefersReducedMotion,
  children,
}: LiveWidgetShellProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const holdUntilRef = useRef<number>(0);

  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px', threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const autoActive = inView && !userPaused && !prefersReducedMotion;

  useEffect(() => {
    if (!autoActive) return;
    const id = window.setInterval(() => {
      const now = Date.now();
      if (now < holdUntilRef.current) return;
      if (isHolding) setIsHolding(false);
      setTick((t) => t + 1);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [autoActive, intervalMs, isHolding]);

  const notifyUserInteract = useCallback(() => {
    holdUntilRef.current = Date.now() + 7500;
    setIsHolding(true);
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || event.pointerType !== 'mouse') return;
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const ry = (px - 0.5) * 9;
      const rx = (0.5 - py) * 7;
      card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    },
    [prefersReducedMotion],
  );

  const handlePointerLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
    card.style.setProperty('--mx', '28%');
    card.style.setProperty('--my', '12%');
  }, []);

  const toggleAuto = () => {
    holdUntilRef.current = 0;
    setIsHolding(false);
    setUserPaused((p) => !p);
  };

  const isRunning = !userPaused && !prefersReducedMotion;

  return (
    <div className="cw-media-col">
      <div
        ref={stageRef}
        className={`lw-stage ${dockTone === 'dark' ? 'lw-stage--dark-dock' : ''} ${
          autoActive ? 'is-animated' : ''
        }`}
        style={
          {
            '--lw-glow': glowColor,
            '--lw-glow-2': glowColor2 ?? glowColor,
          } as React.CSSProperties
        }
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div
          ref={cardRef}
          className={`lw-card ${tone === 'light' ? 'lw-card--light' : 'lw-card--dark'}`}
          style={{
            background: cardBackground,
            color: textColor ?? (tone === 'light' ? '#18181b' : '#ffffff'),
          }}
        >
          <div className="lw-body">
            {children({ tick, autoActive, notifyUserInteract })}
          </div>
        </div>
      </div>

      <div className="lw-footer">
        <span className="lw-live-indicator">
          <span
            className={`lw-live-dot ${
              isHolding
                ? 'lw-live-dot--interactive'
                : isRunning
                  ? 'lw-live-dot--active'
                  : 'lw-live-dot--paused'
            }`}
            aria-hidden="true"
          />
          <span>
            {isHolding
              ? 'Etkileşimli mod · Tıklayarak dene'
              : isRunning
                ? 'Canlı animasyon · Tıklayarak dene'
                : 'Animasyon duraklatıldı'}
          </span>
        </span>

        <button
          type="button"
          className="lw-control-btn"
          onClick={toggleAuto}
          aria-label={
            isRunning
              ? `${title} animasyonunu duraklat`
              : `${title} animasyonunu başlat`
          }
        >
          {isRunning ? (
            <>
              <Pause size={12} aria-hidden="true" />
              <span>Duraklat</span>
            </>
          ) : (
            <>
              <Play size={12} aria-hidden="true" />
              <span>Oynat</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
