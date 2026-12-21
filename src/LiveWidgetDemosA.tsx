import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  CloudRain,
  Coffee,
  ExternalLink,
  Heart,
  Moon,
  RefreshCw,
  RotateCcw,
  Shirt,
  Sun,
  Umbrella,
  Utensils,
} from 'lucide-react';
import { LiveWidgetShell, type LiveDemoContext } from './LiveWidgetShell';

export interface LiveDemoProps {
  prefersReducedMotion: boolean;
}

export function usePressPulse() {
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const pulse = useCallback((key: string) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setPressedKey(key);
    timerRef.current = window.setTimeout(() => {
      setPressedKey(null);
    }, 460);
  }, []);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  return { pressedKey, pulse };
}

function fmtTL(val: number): string {
  return `${val.toLocaleString('tr-TR')} TL`;
}

/* ==================== 01: Kahve ve Yemek Harcama Sayacı ==================== */
function Widget01Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [coffee, setCoffee] = useState(12);
  const [meal, setMeal] = useState(21);
  const [history, setHistory] = useState<Array<'c+' | 'c-' | 'm+' | 'm-'>>([]);
  const { pressedKey, pulse } = usePressPulse();

  const addCoffee = useCallback(
    (fromUser = false) => {
      if (fromUser) notifyUserInteract();
      pulse('coffee+');
      setCoffee((c) => c + 1);
      setHistory((h) => [...h, 'c+']);
    },
    [notifyUserInteract, pulse],
  );

  const subCoffee = useCallback(
    (fromUser = false) => {
      if (fromUser) notifyUserInteract();
      pulse('coffee-');
      setCoffee((c) => Math.max(0, c - 1));
      setHistory((h) => [...h, 'c-']);
    },
    [notifyUserInteract, pulse],
  );

  const addMeal = useCallback(
    (fromUser = false) => {
      if (fromUser) notifyUserInteract();
      pulse('meal+');
      setMeal((m) => m + 1);
      setHistory((h) => [...h, 'm+']);
    },
    [notifyUserInteract, pulse],
  );

  const subMeal = useCallback(
    (fromUser = false) => {
      if (fromUser) notifyUserInteract();
      pulse('meal-');
      setMeal((m) => Math.max(0, m - 1));
      setHistory((h) => [...h, 'm-']);
    },
    [notifyUserInteract, pulse],
  );

  const undo = useCallback(
    (fromUser = false) => {
      if (fromUser) notifyUserInteract();
      pulse('undo');
      setHistory((prev) => {
        if (prev.length === 0) return prev;
        const last = prev[prev.length - 1];
        if (last === 'c+') setCoffee((c) => Math.max(0, c - 1));
        if (last === 'c-') setCoffee((c) => c + 1);
        if (last === 'm+') setMeal((m) => Math.max(0, m - 1));
        if (last === 'm-') setMeal((m) => m + 1);
        return prev.slice(0, -1);
      });
    },
    [notifyUserInteract, pulse],
  );

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 4;
    if (step === 1) addCoffee(false);
    else if (step === 2) addMeal(false);
    else if (step === 3) undo(false);
    else {
      pulse('undo');
      setCoffee(12);
      setMeal(21);
      setHistory([]);
    }
  }, [tick, addCoffee, addMeal, undo, pulse]);

  const coffeeTotal = coffee * 250;
  const mealTotal = meal * 500;
  const total = coffeeTotal + mealTotal;

  return (
    <>
      <div className="lw-row">
        <div>
          <span
            key={total}
            className="lw-pop"
            style={{ fontSize: 25, fontWeight: 820, letterSpacing: '-0.03em' }}
          >
            {fmtTL(total)}
          </span>
          <span style={{ marginLeft: 7, fontSize: 13, color: 'rgba(255,240,225,0.68)' }}>
            Aralık
          </span>
        </div>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'undo' ? 'is-pressing' : ''}`}
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.16)',
            color: '#f9ece0',
            padding: '6px 10px',
            minBlockSize: 30,
            fontSize: 11.5,
            borderRadius: 999,
            opacity: history.length === 0 && pressedKey !== 'undo' ? 0.65 : 1,
          }}
          onClick={() => undo(true)}
        >
          <RotateCcw size={12} aria-hidden="true" /> Geri al
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 4 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontWeight: 760, fontSize: 14 }}>
              <Coffee size={14} color="#f5bd6e" aria-hidden="true" />
              <span key={coffeeTotal} className="lw-pop">
                {fmtTL(coffeeTotal)}
              </span>
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,240,225,0.62)' }}>
              {coffee} kahve · 250 TL
            </div>
          </div>
          <div style={{ display: 'flex', gap: 5 }}>
            <button
              type="button"
              className={`lw-btn ${pressedKey === 'coffee+' ? 'is-pressing' : ''}`}
              style={{
                flex: 1,
                background: 'linear-gradient(180deg, #f7cb7d 0%, #e7a955 100%)',
                color: '#22150c',
                boxShadow: '0 4px 12px rgba(245, 189, 110, 0.35)',
              }}
              onClick={() => addCoffee(true)}
            >
              + Kahve
            </button>
            <button
              type="button"
              className={`lw-btn ${pressedKey === 'coffee-' ? 'is-pressing' : ''}`}
              aria-label="Kahve azalt"
              style={{
                width: 34,
                padding: 0,
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.16)',
                color: '#fff',
              }}
              onClick={() => subCoffee(true)}
            >
              −
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontWeight: 760, fontSize: 14 }}>
              <Utensils size={14} color="#fb925c" aria-hidden="true" />
              <span key={mealTotal} className="lw-pop">
                {fmtTL(mealTotal)}
              </span>
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,240,225,0.62)' }}>
              {meal} yemek · 500 TL
            </div>
          </div>
          <div style={{ display: 'flex', gap: 5 }}>
            <button
              type="button"
              className={`lw-btn ${pressedKey === 'meal+' ? 'is-pressing' : ''}`}
              style={{
                flex: 1,
                background: 'linear-gradient(180deg, #ff9d69 0%, #ea7740 100%)',
                color: '#221209',
                boxShadow: '0 4px 12px rgba(251, 146, 92, 0.35)',
              }}
              onClick={() => addMeal(true)}
            >
              + Yemek
            </button>
            <button
              type="button"
              className={`lw-btn ${pressedKey === 'meal-' ? 'is-pressing' : ''}`}
              aria-label="Yemek azalt"
              style={{
                width: 34,
                padding: 0,
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.16)',
                color: '#fff',
              }}
              onClick={() => subMeal(true)}
            >
              −
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ==================== 02: Günlük Su ve Odak Takipçisi ==================== */
function Widget02Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [cups, setCups] = useState(4);
  const [tasks, setTasks] = useState([true, false, false]);
  const { pressedKey, pulse } = usePressPulse();
  const labels = ['Görev 1', 'Görev 2', 'Görev 3'];

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 5;
    if (step === 1) {
      pulse('water+');
      setCups(6);
    } else if (step === 2) {
      pulse('task-1');
      setTasks([true, true, false]);
    } else if (step === 3) {
      pulse('water+');
      setCups(8);
    } else if (step === 4) {
      pulse('task-2');
      setTasks([true, true, true]);
    } else {
      pulse('water-');
      setCups(4);
      setTasks([true, false, false]);
    }
  }, [tick, pulse]);

  const pct = Math.min(100, (cups / 8) * 100);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 1fr', gap: 12, alignItems: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <div className="lw-glass" aria-hidden="true">
            <div className="lw-glass-water" style={{ height: `${pct}%` }} />
          </div>
          <div>
            <div style={{ fontSize: 12, color: cups >= 8 ? '#60c5ff' : 'rgba(255,255,255,0.65)', fontWeight: 650 }}>
              {cups >= 8 ? 'Tamam ✓' : 'Bardak su'}
            </div>
            <div key={cups} className="lw-pop" style={{ fontSize: 27, fontWeight: 820, letterSpacing: '-0.03em' }}>
              {cups} / 8
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 7 }}>
          <button
            type="button"
            className={`lw-btn ${pressedKey === 'water-' ? 'is-pressing' : ''}`}
            aria-label="Su geri al"
            style={{
              width: 36,
              padding: 0,
              borderRadius: 999,
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.16)',
              color: '#fff',
            }}
            onClick={() => {
              notifyUserInteract();
              pulse('water-');
              setCups((c) => Math.max(0, c - 1));
            }}
          >
            <RotateCcw size={13} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={`lw-btn ${pressedKey === 'water+' ? 'is-pressing' : ''}`}
            aria-label="Bir bardak su ekle"
            style={{
              flex: 1,
              borderRadius: 999,
              background: 'linear-gradient(180deg, #59beff 0%, #2f8df8 100%)',
              color: '#07172b',
              fontSize: 18,
              boxShadow: '0 6px 16px rgba(62, 162, 255, 0.42)',
            }}
            onClick={() => {
              notifyUserInteract();
              pulse('water+');
              setCups((c) => Math.min(8, c + 1));
            }}
          >
            +
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {labels.map((lbl, idx) => (
          <button
            key={lbl}
            type="button"
            className={`lw-tap-target ${pressedKey === `task-${idx}` ? 'is-pressing' : ''}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '7px 9px',
              borderRadius: 11,
              background: tasks[idx] ? 'rgba(89,190,255,0.14)' : 'rgba(255,255,255,0.05)',
              border: `1px solid ${tasks[idx] ? 'rgba(89,190,255,0.4)' : 'rgba(255,255,255,0.1)'}`,
              color: '#fff',
              fontSize: 12.5,
              fontWeight: 600,
              textAlign: 'left',
            }}
            onClick={() => {
              notifyUserInteract();
              pulse(`task-${idx}`);
              setTasks((prev) => prev.map((v, i) => (i === idx ? !v : v)));
            }}
          >
            <span
              style={{
                width: 17,
                height: 17,
                borderRadius: '50%',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: tasks[idx] ? '#4db8ff' : 'transparent',
                border: `1.5px solid ${tasks[idx] ? '#4db8ff' : 'rgba(255,255,255,0.42)'}`,
                color: '#07172b',
                flexShrink: 0,
              }}
            >
              {tasks[idx] && <Check size={11} strokeWidth={3} aria-hidden="true" />}
            </span>
            <span style={{ textDecoration: tasks[idx] ? 'line-through' : 'none', opacity: tasks[idx] ? 0.72 : 1 }}>
              {lbl}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ==================== 03: Bugün Ne Giymeliyim? Hava Durumu ==================== */
const WEATHER_STATES = [
  { temp: '18°C', advice: 'Serin, ceket giy', range: '14–19°, yağmur yok', icon: 'jacket' as const },
  { temp: '15°C', advice: 'Akşam yağmur var, şemsiye al', range: '12–16°, sağanak olasılığı', icon: 'umbrella' as const },
  { temp: '8°C', advice: 'Yarın soğuk, mont giy', range: '5–10°, rüzgarlı', icon: 'coat' as const },
];

function Widget03Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [idx, setIdx] = useState(0);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    pulse('refresh');
    setIdx((i) => (i + 1) % WEATHER_STATES.length);
  }, [tick, pulse]);

  const cur = WEATHER_STATES[idx];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="lw-row">
        <span style={{ fontSize: 13.5, fontWeight: 680, color: '#bbf7d0' }}>
          İzmir · {cur.temp}
        </span>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'refresh' ? 'is-pressing' : ''}`}
          aria-label="Hava durumunu yenile"
          style={{
            width: 30,
            minBlockSize: 30,
            padding: 0,
            borderRadius: 999,
            background: 'rgba(134, 239, 172, 0.14)',
            border: '1px solid rgba(134, 239, 172, 0.3)',
            color: '#86efac',
          }}
          onClick={() => {
            notifyUserInteract();
            pulse('refresh');
            setIdx((i) => (i + 1) % WEATHER_STATES.length);
          }}
        >
          <RefreshCw size={13} aria-hidden="true" />
        </button>
      </div>

      <div className="lw-row" style={{ alignItems: 'center', gap: 12 }}>
        <div key={cur.advice} className="lw-pop" style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.2, letterSpacing: '-0.02em' }}>
          {cur.advice}
        </div>
        <div
          key={cur.icon}
          className="lw-pop"
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: 'rgba(134, 239, 172, 0.16)',
            border: '1px solid rgba(134, 239, 172, 0.32)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#6ee79c',
            flexShrink: 0,
            boxShadow: '0 8px 20px rgba(74, 222, 128, 0.25)',
          }}
          aria-hidden="true"
        >
          {cur.icon === 'jacket' ? (
            <Shirt size={30} />
          ) : cur.icon === 'umbrella' ? (
            <Umbrella size={30} />
          ) : (
            <CloudRain size={30} />
          )}
        </div>
      </div>

      <div className="lw-row" style={{ fontSize: 12, color: 'rgba(220, 252, 231, 0.78)' }}>
        <span>{cur.range}</span>
        <span style={{ fontSize: 10.5, opacity: 0.75 }}>open-meteo.com</span>
      </div>
    </div>
  );
}

/* ==================== 04: Yapay Zeka Gündemi Özeti ==================== */
const AI_NEWS = [
  { n: 1, title: 'Yeni Ajan Protokolü Yayında', desc: 'Mobil uygulamalarda yerel araç çalıştırma hızlandı.' },
  { n: 2, title: 'Açık Ağırlıklı Model Güncellemesi', desc: 'Daha düşük bellek ile uzun bağlam desteği eklendi.' },
  { n: 3, title: 'Çoklu Ortam API Yenilikleri', desc: 'Gerçek zamanlı ses ve görüntü akışı tek uç noktada.' },
];

function Widget04Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [active, setActive] = useState(0);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    const next = tick % AI_NEWS.length;
    pulse(`news-${next}`);
    setActive(next);
  }, [tick, pulse]);

  return (
    <>
      <div className="lw-row">
        <span style={{ fontSize: 13.5, fontWeight: 750 }}>Yapay zeka gündemi</span>
        <span className="lw-pill" style={{ background: 'rgba(45, 212, 191, 0.14)', color: '#5eead4' }}>
          TechCrunch AI
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {AI_NEWS.map((item, idx) => {
          const isAct = active === idx;
          return (
            <button
              key={item.n}
              type="button"
              className={`lw-tap-target ${pressedKey === `news-${idx}` ? 'is-pressing' : ''}`}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 9,
                padding: '7px 9px',
                borderRadius: 12,
                textAlign: 'left',
                color: '#fff',
                background: isAct ? 'rgba(45, 212, 191, 0.12)' : 'rgba(255,255,255,0.03)',
                border: `1px solid ${isAct ? 'rgba(45, 212, 191, 0.42)' : 'rgba(255,255,255,0.07)'}`,
              }}
              onClick={() => {
                notifyUserInteract();
                pulse(`news-${idx}`);
                setActive(idx);
              }}
            >
              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 7,
                  background: isAct ? '#2dd4bf' : 'rgba(45, 212, 191, 0.2)',
                  color: isAct ? '#072221' : '#5eead4',
                  fontSize: 11.5,
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {item.n}
              </span>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 720, lineHeight: 1.25 }}>{item.title}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.68)', lineHeight: 1.35, marginTop: 2 }}>
                  {item.desc}
                </div>
              </div>
              {isAct && <ExternalLink size={12} color="#5eead4" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </>
  );
}

/* ==================== 05: Abonelik Takip Radarı ==================== */
const INITIAL_SUBS = [
  { name: 'Netflix', price: '229 TL', days: 2 },
  { name: 'Spotify', price: '99 TL', days: 11 },
  { name: 'YouTube Premium', price: '79 TL', days: 18 },
];

function Widget05Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 3;
    if (step === 1) {
      pulse('sub-Netflix');
      setFlagged({ Netflix: true });
    } else if (step === 2) {
      pulse('sub-Spotify');
      setFlagged({ Netflix: true, Spotify: true });
    } else {
      pulse('sub-Netflix');
      setFlagged({});
    }
  }, [tick, pulse]);

  return (
    <>
      <div className="lw-row">
        <span style={{ fontSize: 14, fontWeight: 760 }}>Abonelik Radarı</span>
        <span
          className="lw-pill"
          style={{
            background: 'rgba(248, 113, 113, 0.16)',
            color: '#fca5a5',
            border: '1px solid rgba(248, 113, 113, 0.3)',
          }}
        >
          456 TL / ay
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {INITIAL_SUBS.map((sub) => {
          const isFlag = !!flagged[sub.name];
          const urgent = sub.days <= 3;
          return (
            <button
              key={sub.name}
              type="button"
              className={`lw-tap-target ${pressedKey === `sub-${sub.name}` ? 'is-pressing' : ''}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                padding: '8px 10px',
                borderRadius: 11,
                color: '#fff',
                background: isFlag
                  ? 'rgba(248, 113, 113, 0.18)'
                  : urgent
                    ? 'rgba(248, 113, 113, 0.09)'
                    : 'rgba(255,255,255,0.05)',
                border: `1px solid ${
                  isFlag
                    ? 'rgba(248, 113, 113, 0.65)'
                    : urgent
                      ? 'rgba(248, 113, 113, 0.3)'
                      : 'rgba(255,255,255,0.09)'
                }`,
                fontSize: 12,
              }}
              onClick={() => {
                notifyUserInteract();
                pulse(`sub-${sub.name}`);
                setFlagged((prev) => ({ ...prev, [sub.name]: !prev[sub.name] }));
              }}
            >
              <span style={{ fontWeight: 680 }}>
                {sub.name} · <span style={{ opacity: 0.72, fontWeight: 500 }}>{sub.price}</span>
              </span>
              <span
                key={`${sub.name}-${isFlag}`}
                className="lw-pop"
                style={{
                  fontSize: 11,
                  fontWeight: 720,
                  color: isFlag || urgent ? '#fda4af' : 'rgba(255,255,255,0.68)',
                }}
              >
                {isFlag ? 'İptal Etmeyi Düşün!' : `${sub.days} gün`}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

/* ==================== 06: Günlük Alışkanlık Zinciri ==================== */
function Widget06Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [done, setDone] = useState(false);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    pulse('habit');
    setDone((d) => !d);
  }, [tick, pulse]);

  const streak = done ? 13 : 12;

  return (
    <>
      <div className="lw-row">
        <span style={{ fontSize: 15.5, fontWeight: 800, color: '#1c1917' }}>20 dk Yürüyüş</span>
        <span
          key={streak}
          className="lw-pill lw-pop"
          style={{
            background: done ? 'rgba(22, 163, 74, 0.16)' : 'rgba(217, 119, 6, 0.14)',
            color: done ? '#15803d' : '#b45309',
          }}
        >
          {streak} gün seri {done ? '✓' : ''}
        </span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 2px' }}>
        {[0, 1, 2, 3, 4, 5, 6].map((d) => {
          const filled = d < 6 || done;
          return (
            <span
              key={`${d}-${filled}`}
              className={d === 6 && done ? 'lw-pop' : ''}
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: filled
                  ? 'linear-gradient(180deg, #34d369 0%, #16a34a 100%)'
                  : 'rgba(120, 113, 108, 0.22)',
                boxShadow: filled ? '0 4px 10px rgba(22, 163, 74, 0.34)' : 'none',
                transition: 'background 0.25s ease, transform 0.25s ease',
              }}
            />
          );
        })}
      </div>

      <button
        type="button"
        className={`lw-btn ${pressedKey === 'habit' ? 'is-pressing' : ''}`}
        style={{
          width: '100%',
          background: done
            ? 'linear-gradient(180deg, #22c55e 0%, #15803d 100%)'
            : 'linear-gradient(180deg, #f59e0b 0%, #d97706 100%)',
          color: '#fff',
          boxShadow: done
            ? '0 6px 16px rgba(22, 163, 74, 0.38)'
            : '0 6px 16px rgba(217, 119, 6, 0.34)',
        }}
        onClick={() => {
          notifyUserInteract();
          pulse('habit');
          setDone((d) => !d);
        }}
      >
        {done ? 'Bugün Tamamlandı ✓' : 'Bugün Yaptım'}
      </button>
    </>
  );
}

/* ==================== 07: Yılı Noktalarla Gösteren Takvim ==================== */
const YEAR_DOTS = Array.from({ length: 72 }, (_, i) => i);

function Widget07Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [showDays, setShowDays] = useState(false);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    pulse('toggle-year');
    setShowDays((s) => !s);
  }, [tick, pulse]);

  return (
    <button
      type="button"
      className={`lw-tap-target ${pressedKey === 'toggle-year' ? 'is-pressing' : ''}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        width: '100%',
        textAlign: 'left',
        color: '#fff',
        padding: 0,
      }}
      onClick={() => {
        notifyUserInteract();
        pulse('toggle-year');
        setShowDays((s) => !s);
      }}
    >
      <div className="lw-row" style={{ width: '100%' }}>
        <div key={String(showDays)} className="lw-pop">
          <strong style={{ fontSize: 21, fontWeight: 820, letterSpacing: '-0.03em' }}>
            {showDays ? '10 gün' : '%97'}
          </strong>
          <span style={{ marginLeft: 6, fontSize: 12.5, color: 'rgba(255,255,255,0.68)' }}>
            {showDays ? 'yıl sonuna kaldı' : 'yıl tamamlandı'}
          </span>
        </div>
        <Moon size={18} color="#fde047" fill="#fde047" aria-hidden="true" />
      </div>

      <div className="lw-dot-grid" aria-hidden="true">
        {YEAR_DOTS.map((i) => (
          <span
            key={i}
            className={`lw-dot ${i < 67 ? 'lw-dot--past' : i === 67 ? 'lw-dot--today' : ''}`}
          />
        ))}
      </div>

      <div className="lw-row" style={{ width: '100%', fontSize: 10.5, color: 'rgba(255,255,255,0.55)' }}>
        <span>2026 · Yıllık Nokta Takvimi · Ay Evresi</span>
        <span>Dokun: değiştir</span>
      </div>
    </button>
  );
}

/* ==================== 08: Kedi Mama Takibi ==================== */
function Widget08Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [morning, setMorning] = useState(true);
  const [evening, setEvening] = useState(false);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 3;
    if (step === 1) {
      pulse('evening');
      setMorning(true);
      setEvening(true);
    } else if (step === 2) {
      pulse('morning');
      setMorning(false);
      setEvening(false);
    } else {
      pulse('morning');
      setMorning(true);
      setEvening(false);
    }
  }, [tick, pulse]);

  const count = (morning ? 1 : 0) + (evening ? 1 : 0);
  const moodText = count === 0 ? 'Uyuyor · zZz' : count === 1 ? 'Uyanık · 08:15' : 'Mutlu · 19:30';

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            position: 'relative',
            width: 52,
            height: 52,
            borderRadius: 16,
            background: 'rgba(194, 134, 88, 0.16)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
          aria-hidden="true"
        >
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M9 17L12 7L18 13H22L28 7L31 17C32 24 28 31 20 31C12 31 8 24 9 17Z" fill="#d49363" />
            {count === 0 ? (
              <>
                <path d="M14 20Q16 22 18 20" stroke="#2c1d13" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M22 20Q24 22 26 20" stroke="#2c1d13" strokeWidth="1.8" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx="15.5" cy="19.5" r="2" fill="#2c1d13" />
                <circle cx="24.5" cy="19.5" r="2" fill="#2c1d13" />
              </>
            )}
            <path
              d={count === 2 ? 'M17 24.5Q20 27.5 23 24.5' : 'M18 24.5Q20 26 22 24.5'}
              stroke="#2c1d13"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
          {count === 2 && (
            <span
              className="lw-heart-pop"
              style={{ position: 'absolute', top: -4, right: -4, color: '#ef4444' }}
            >
              <Heart size={16} fill="#ef4444" />
            </span>
          )}
        </div>
        <div>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#292118' }}>Pamuk</div>
          <div key={`${count}-${moodText}`} className="lw-pop" style={{ fontSize: 12.5, color: '#5c4e3e', fontWeight: 600 }}>
            {count} / 2 öğün · {moodText}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 4 }}>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'morning' ? 'is-pressing' : ''}`}
          style={{
            background: morning ? 'linear-gradient(180deg, #6b9158 0%, #527342 100%)' : 'rgba(110, 130, 95, 0.16)',
            color: morning ? '#fff' : '#3a4a31',
          }}
          onClick={() => {
            notifyUserInteract();
            pulse('morning');
            setMorning((m) => !m);
          }}
        >
          Sabah {morning ? '✓' : ''}
        </button>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'evening' ? 'is-pressing' : ''}`}
          style={{
            background: evening ? 'linear-gradient(180deg, #6b9158 0%, #527342 100%)' : 'rgba(110, 130, 95, 0.16)',
            color: evening ? '#fff' : '#3a4a31',
          }}
          onClick={() => {
            notifyUserInteract();
            pulse('evening');
            setEvening((e) => !e);
          }}
        >
          Akşam {evening ? '✓' : ''}
        </button>
      </div>
    </>
  );
}

/* ==================== 09: Retro Maç ve Oyun Gecesi Skor Tablosu ==================== */
function Widget09Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [home, setHome] = useState(14);
  const [away, setAway] = useState(11);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 4;
    if (step === 1) {
      pulse('home+');
      setHome(15);
    } else if (step === 2) {
      pulse('away+');
      setAway(12);
    } else if (step === 3) {
      pulse('home+');
      setHome(16);
    } else {
      pulse('undo');
      setHome(14);
      setAway(11);
    }
  }, [tick, pulse]);

  return (
    <>
      <div className="lw-row">
        <span className="lw-kicker">Maç &amp; Oyun Gecesi</span>
        <span className="lw-pill" style={{ background: 'rgba(249,115,22,0.16)', color: '#fb923c' }}>
          SERİ 3 - 2
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 8 }}>
        <div
          style={{
            padding: '10px 8px',
            borderRadius: 14,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.58)' }}>BİZİM TAKIM</div>
          <div
            key={home}
            className="lw-pop"
            style={{
              fontSize: 32,
              fontWeight: 900,
              color: '#ff7b24',
              textShadow: '0 0 18px rgba(255, 123, 36, 0.55)',
              lineHeight: 1.15,
            }}
          >
            {home}
          </div>
        </div>
        <span style={{ fontSize: 22, fontWeight: 800, opacity: 0.4 }}>:</span>
        <div
          style={{
            padding: '10px 8px',
            borderRadius: 14,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.58)' }}>RAKİP TAKIM</div>
          <div key={away} className="lw-pop" style={{ fontSize: 32, fontWeight: 900, color: '#f8fafc', lineHeight: 1.15 }}>
            {away}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 6 }}>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'home+' ? 'is-pressing' : ''}`}
          style={{ background: 'linear-gradient(180deg, #ff8633 0%, #ea580c 100%)', color: '#1b0a02' }}
          onClick={() => {
            notifyUserInteract();
            pulse('home+');
            setHome((h) => h + 1);
          }}
        >
          +1 Bizim
        </button>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'undo' ? 'is-pressing' : ''}`}
          style={{ background: 'rgba(255,255,255,0.08)', color: '#d4d4d8', paddingInline: 9 }}
          onClick={() => {
            notifyUserInteract();
            pulse('undo');
            setHome(14);
            setAway(11);
          }}
        >
          Sıfırla
        </button>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'away+' ? 'is-pressing' : ''}`}
          style={{ background: 'rgba(255,255,255,0.12)', color: '#fff' }}
          onClick={() => {
            notifyUserInteract();
            pulse('away+');
            setAway((a) => a + 1);
          }}
        >
          +1 Rakip
        </button>
      </div>
    </>
  );
}

/* ==================== 10: Market ve Pazar Listesi ==================== */
const GROCERIES = [
  { id: 'dom', aisle: 'MANAV', name: 'Domates (1 kg)' },
  { id: 'avo', aisle: 'MANAV', name: 'Avokado (2 adet)' },
  { id: 'yog', aisle: 'SÜT & KAHVALTI', name: 'Süzme Yoğurt' },
  { id: 'zey', aisle: 'SÜT & KAHVALTI', name: 'Zeytinyağı (1 L)' },
];

function Widget10Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [checked, setChecked] = useState<Record<string, boolean>>({ dom: true, yog: true });
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 3;
    if (step === 1) {
      pulse('item-avo');
      setChecked({ dom: true, avo: true, yog: true });
    } else if (step === 2) {
      pulse('item-zey');
      setChecked({ dom: true, avo: true, yog: true, zey: true });
    } else {
      pulse('clear');
      setChecked({ dom: true, yog: false });
    }
  }, [tick, pulse]);

  const doneCount = Object.values(checked).filter(Boolean).length;

  return (
    <>
      <div className="lw-row">
        <div>
          <div style={{ fontSize: 14.5, fontWeight: 800, color: '#18181b' }}>Market &amp; Pazar Listesi</div>
          <div style={{ fontSize: 10.5, color: '#71717a' }}>Reyonlara göre sıralı · Android yazmalı</div>
        </div>
        <span key={doneCount} className="lw-pill lw-pop" style={{ background: '#dcfce7', color: '#15803d' }}>
          {doneCount} / 4 alındı
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
        {GROCERIES.map((g) => {
          const isDone = !!checked[g.id];
          return (
            <button
              key={g.id}
              type="button"
              className={`lw-tap-target ${pressedKey === `item-${g.id}` ? 'is-pressing' : ''}`}
              style={{
                padding: '7px 8px',
                borderRadius: 11,
                background: isDone ? '#ecfdf5' : '#ffffff',
                border: `1px solid ${isDone ? '#86efac' : 'rgba(11,11,12,0.09)'}`,
                textAlign: 'left',
              }}
              onClick={() => {
                notifyUserInteract();
                pulse(`item-${g.id}`);
                setChecked((p) => ({ ...p, [g.id]: !p[g.id] }));
              }}
            >
              <div style={{ fontSize: 9.5, fontWeight: 800, color: g.aisle === 'MANAV' ? '#15803d' : '#b45309' }}>
                {g.aisle}
              </div>
              <div
                style={{
                  fontSize: 11.5,
                  fontWeight: 650,
                  color: '#18181b',
                  textDecoration: isDone ? 'line-through' : 'none',
                  opacity: isDone ? 0.6 : 1,
                  marginTop: 2,
                }}
              >
                {isDone ? '✓ ' : '○ '}
                {g.name}
              </div>
            </button>
          );
        })}
      </div>

      <div className="lw-row">
        <span style={{ fontSize: 11, color: '#71717a' }}>+ Hızlı ürün ekle...</span>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'clear' ? 'is-pressing' : ''}`}
          style={{
            padding: '4px 9px',
            minBlockSize: 26,
            fontSize: 11,
            background: '#fee2e2',
            color: '#b91c1c',
            borderRadius: 8,
          }}
          onClick={() => {
            notifyUserInteract();
            pulse('clear');
            setChecked({});
          }}
        >
          Alınanları Temizle
        </button>
      </div>
    </>
  );
}

/* ==================== 11: Analog Duvar Saati ==================== */
function Widget11Inner({ tick, autoActive, notifyUserInteract }: LiveDemoContext) {
  const [night, setNight] = useState(true);
  const [sec, setSec] = useState(14);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (!autoActive) return;
    const id = window.setInterval(() => setSec((s) => (s + 1) % 60), 1000);
    return () => window.clearInterval(id);
  }, [autoActive]);

  useEffect(() => {
    if (tick === 0) return;
    if (tick % 2 === 0) {
      pulse('theme');
      setNight((n) => !n);
    }
  }, [tick, pulse]);

  const secDeg = sec * 6;

  return (
    <button
      type="button"
      className={`lw-tap-target ${pressedKey === 'theme' ? 'is-pressing' : ''}`}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        width: '100%',
        textAlign: 'left',
        padding: 4,
        borderRadius: 16,
        background: night ? 'transparent' : 'rgba(255, 250, 240, 0.94)',
        color: night ? '#ffffff' : '#18181b',
        transition: 'background 0.35s ease, color 0.35s ease',
      }}
      onClick={() => {
        notifyUserInteract();
        pulse('theme');
        setNight((n) => !n);
      }}
    >
      <svg width="92" height="92" viewBox="0 0 100 100" style={{ flexShrink: 0 }} aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r="46"
          fill={night ? '#f5efe2' : '#181b22'}
          stroke={night ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.12)'}
          strokeWidth="3"
        />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <line
            key={deg}
            x1="50"
            y1="9"
            x2="50"
            y2={deg % 90 === 0 ? '16' : '13'}
            stroke={night ? '#18181b' : '#f5efe2'}
            strokeWidth={deg % 90 === 0 ? '2.6' : '1.4'}
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
        <line x1="50" y1="50" x2="32" y2="39" stroke={night ? '#18181b' : '#ffffff'} strokeWidth="3.6" strokeLinecap="round" />
        <line x1="50" y1="50" x2="72" y2="37" stroke={night ? '#18181b' : '#ffffff'} strokeWidth="2.6" strokeLinecap="round" />
        <line
          x1="50"
          y1="56"
          x2="50"
          y2="16"
          stroke="#ef4444"
          strokeWidth="1.6"
          strokeLinecap="round"
          transform={`rotate(${secDeg} 50 50)`}
        />
        <circle cx="50" cy="50" r="3" fill="#ef4444" />
      </svg>

      <div>
        <span
          className="lw-pill"
          style={{
            background: night ? 'rgba(239,68,68,0.2)' : 'rgba(217,119,6,0.16)',
            color: night ? '#fca5a5' : '#b45309',
            marginBottom: 6,
          }}
        >
          BAUHAUS · YEREL SAAT
        </span>
        <div style={{ fontSize: 15, fontWeight: 800, lineHeight: 1.2 }}>Özel Tasarım Duvar Saati</div>
        <div style={{ fontSize: 20, fontWeight: 820, color: night ? '#fbbf24' : '#2448c8', fontVariantNumeric: 'tabular-nums', marginTop: 3 }}>
          {night ? '22:10' : '10:10'}:{String(sec).padStart(2, '0')}
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, opacity: 0.72, marginTop: 3 }}>
          {night ? <Moon size={12} /> : <Sun size={12} />}
          <span>{night ? 'Gece kadranı · Dokun değiştir' : 'Gündüz kadranı · Dokun değiştir'}</span>
        </div>
      </div>
    </button>
  );
}

/* ==================== 12: Tatil Geri Sayımı ==================== */
function Widget12Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [weekMode, setWeekMode] = useState(false);
  const [prep, setPrep] = useState([true, true, false]);
  const { pressedKey, pulse } = usePressPulse();
  const prepLabels = ['Otel onayı', 'Araç bakımı', 'Valiz hazır'];

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 3;
    if (step === 1) {
      pulse('mode');
      setWeekMode(true);
    } else if (step === 2) {
      pulse('prep-2');
      setPrep([true, true, true]);
    } else {
      pulse('mode');
      setWeekMode(false);
      setPrep([true, true, false]);
    }
  }, [tick, pulse]);

  return (
    <>
      <div className="lw-row">
        <span className="lw-pill" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff' }}>
          KAŞ TATİLİ · 15 TEMMUZ
        </span>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'mode' ? 'is-pressing' : ''}`}
          style={{
            padding: '4px 9px',
            minBlockSize: 26,
            fontSize: 10.5,
            background: 'rgba(255,255,255,0.2)',
            color: '#fff',
            borderRadius: 999,
          }}
          onClick={() => {
            notifyUserInteract();
            pulse('mode');
            setWeekMode((w) => !w);
          }}
        >
          Görünüm ⇄
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 11.5, opacity: 0.85 }}>Tatile kalan</div>
          <div
            key={String(weekMode)}
            className="lw-pop"
            style={{ fontSize: 26, fontWeight: 860, color: '#fef08a', letterSpacing: '-0.03em', lineHeight: 1.15 }}
          >
            {weekMode ? '2 hf 4 gün' : '18 gün'}
          </div>
        </div>

        <div
          style={{
            padding: 8,
            borderRadius: 13,
            background: 'rgba(8, 30, 56, 0.34)',
            border: '1px solid rgba(255,255,255,0.18)',
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
          }}
        >
          {prepLabels.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              className={`lw-tap-target ${pressedKey === `prep-${idx}` ? 'is-pressing' : ''}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 11.5,
                color: '#fff',
                fontWeight: 620,
                padding: '2px 0',
                textAlign: 'left',
              }}
              onClick={() => {
                notifyUserInteract();
                pulse(`prep-${idx}`);
                setPrep((p) => p.map((v, i) => (i === idx ? !v : v)));
              }}
            >
              <span style={{ color: prep[idx] ? '#86efac' : 'rgba(255,255,255,0.5)' }}>
                {prep[idx] ? '✓' : '○'}
              </span>
              <span style={{ opacity: prep[idx] ? 1 : 0.78 }}>{lbl}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

/* ==================== 13: Aylık Kişisel Bütçe Cüzdanı ==================== */
function Widget13Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [balance, setBalance] = useState(3600);
  const [history, setHistory] = useState<number[]>([]);
  const { pressedKey, pulse } = usePressPulse();

  const spend = useCallback(
    (amt: number, fromUser = false) => {
      if (fromUser) notifyUserInteract();
      pulse(`-${amt}`);
      setBalance((b) => Math.max(0, b - amt));
      setHistory((h) => [...h, amt]);
    },
    [notifyUserInteract, pulse],
  );

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 4;
    if (step === 1) spend(250, false);
    else if (step === 2) spend(100, false);
    else if (step === 3) spend(50, false);
    else {
      pulse('undo');
      setBalance(3600);
      setHistory([]);
    }
  }, [tick, spend, pulse]);

  const pct = Math.max(0, Math.min(100, (balance / 6000) * 100));
  const perDay = Math.round(balance / 15);

  return (
    <>
      <div className="lw-row" style={{ alignItems: 'flex-start' }}>
        <div>
          <div className="lw-kicker">AYLIK HARÇLIK CÜZDANI</div>
          <div key={balance} className="lw-pop" style={{ fontSize: 25, fontWeight: 850, color: '#60a5fa', letterSpacing: '-0.03em' }}>
            {fmtTL(balance)}
          </div>
        </div>
        <span className="lw-pill" style={{ background: 'rgba(56,189,248,0.16)', color: '#7dd3fc' }}>
          {perDay} TL / gün
        </span>
      </div>

      <div>
        <div className="lw-row" style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', marginBottom: 5 }}>
          <span>Toplam Bütçe: 6.000 TL</span>
          <span>15 gün kaldı</span>
        </div>
        <div className="lw-progress-track">
          <div
            className="lw-progress-fill"
            style={{ width: `${pct}%`, background: 'linear-gradient(90deg, #22c55e 0%, #38bdf8 100%)' }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: 6 }}>
        {[50, 100, 250].map((amt) => (
          <button
            key={amt}
            type="button"
            className={`lw-btn ${pressedKey === `-${amt}` ? 'is-pressing' : ''}`}
            style={{
              background: amt === 100 ? 'linear-gradient(180deg, #3b82f6 0%, #2563eb 100%)' : 'rgba(255,255,255,0.09)',
              color: '#fff',
              paddingInline: 6,
              fontSize: 11.5,
            }}
            onClick={() => spend(amt, true)}
          >
            −{amt} TL
          </button>
        ))}
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'undo' ? 'is-pressing' : ''}`}
          style={{ background: 'rgba(255,255,255,0.06)', color: '#cbd5e1', paddingInline: 9, fontSize: 11 }}
          onClick={() => {
            notifyUserInteract();
            pulse('undo');
            if (history.length > 0) {
              const last = history[history.length - 1];
              setBalance((b) => Math.min(6000, b + last));
              setHistory((h) => h.slice(0, -1));
            }
          }}
        >
          Geri
        </button>
      </div>
    </>
  );
}

/* ==================== 14: Günlük İlaç ve Vitamin Saati ==================== */
const VITAMINS = [
  { name: 'Omega-3 (Balık Yağı)', time: '08:30' },
  { name: 'D3 + K2 Damla', time: '08:31' },
  { name: 'Magnezyum (Akşam)', time: '21:15' },
];

function Widget14Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [taken, setTaken] = useState([true, true, false]);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 3;
    if (step === 1) {
      pulse('vit-2');
      setTaken([true, true, true]);
    } else if (step === 2) {
      pulse('vit-1');
      setTaken([true, false, false]);
    } else {
      pulse('vit-1');
      setTaken([true, true, false]);
    }
  }, [tick, pulse]);

  const count = taken.filter(Boolean).length;

  return (
    <>
      <div className="lw-row">
        <span style={{ fontSize: 14.5, fontWeight: 800, color: '#064e3b' }}>Günlük Takviye &amp; Vitamin</span>
        <span key={count} className="lw-pill lw-pop" style={{ background: '#059669', color: '#fff' }}>
          {count} / 3 {count === 3 ? 'tamam ✓' : 'alındı'}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {VITAMINS.map((v, idx) => (
          <button
            key={v.name}
            type="button"
            className={`lw-tap-target ${pressedKey === `vit-${idx}` ? 'is-pressing' : ''}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 10px',
              borderRadius: 11,
              background: '#ffffff',
              border: `1px solid ${taken[idx] ? '#6ee7b7' : 'rgba(6,78,59,0.12)'}`,
              color: '#064e3b',
              fontSize: 12,
              fontWeight: 650,
            }}
            onClick={() => {
              notifyUserInteract();
              pulse(`vit-${idx}`);
              setTaken((p) => p.map((val, i) => (i === idx ? !val : val)));
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 6,
                  background: taken[idx] ? '#10b981' : '#e2e8f0',
                  color: '#fff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {taken[idx] && <Check size={12} strokeWidth={3} aria-hidden="true" />}
              </span>
              <span>{v.name}</span>
            </span>
            <span style={{ fontFamily: 'monospace', fontSize: 11, color: taken[idx] ? '#059669' : '#94a3b8' }}>
              {taken[idx] ? v.time : '--:--'}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

/* ==================== 15: Dizi, Film ve Anime İzleme Listesi ==================== */
interface ShowItem {
  name: string;
  season: string;
  ep: number;
  total: number;
}

const INITIAL_SHOWS: ShowItem[] = [
  { name: 'Severance', season: 'S2', ep: 4, total: 10 },
  { name: 'Frieren', season: 'S1', ep: 18, total: 28 },
  { name: 'The Bear', season: 'S3', ep: 6, total: 10 },
];

function Widget15Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [shows, setShows] = useState<ShowItem[]>(INITIAL_SHOWS);
  const [activeIdx, setActiveIdx] = useState(0);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 4;
    if (step === 1) {
      pulse('ep+');
      setShows((s) => s.map((item, i) => (i === 0 ? { ...item, ep: Math.min(item.total, item.ep + 1) } : item)));
    } else if (step === 2) {
      pulse('show-1');
      setActiveIdx(1);
    } else if (step === 3) {
      pulse('ep+');
      setShows((s) => s.map((item, i) => (i === 1 ? { ...item, ep: Math.min(item.total, item.ep + 1) } : item)));
    } else {
      setActiveIdx(0);
      setShows(INITIAL_SHOWS);
    }
  }, [tick, pulse]);

  const active = shows[activeIdx];
  const pct = (active.ep / active.total) * 100;

  return (
    <>
      <div className="lw-row">
        <span className="lw-kicker" style={{ color: '#c4b5fd' }}>İZLEME LİSTESİ</span>
        <span style={{ fontSize: 11, color: 'rgba(196,181,253,0.75)' }}>3 aktif yapım</span>
      </div>

      <div
        style={{
          padding: 12,
          borderRadius: 15,
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(167,139,250,0.28)',
          display: 'flex',
          flexDirection: 'column',
          gap: 9,
        }}
      >
        <div className="lw-row">
          <div>
            <div key={active.name} className="lw-pop" style={{ fontSize: 16, fontWeight: 800 }}>
              {active.name}
            </div>
            <div key={active.ep} className="lw-pop" style={{ fontSize: 12, color: '#a5b4fc' }}>
              {active.season} · Bölüm {active.ep} / {active.total}
            </div>
          </div>
          <button
            type="button"
            className={`lw-btn ${pressedKey === 'ep+' ? 'is-pressing' : ''}`}
            style={{
              background: 'linear-gradient(180deg, #8b5cf6 0%, #6d28d9 100%)',
              color: '#fff',
              boxShadow: '0 6px 14px rgba(139, 92, 246, 0.4)',
            }}
            onClick={() => {
              notifyUserInteract();
              pulse('ep+');
              setShows((prev) =>
                prev.map((item, i) =>
                  i === activeIdx ? { ...item, ep: item.ep >= item.total ? 1 : item.ep + 1 } : item,
                ),
              );
            }}
          >
            +1 Bölüm
          </button>
        </div>
        <div className="lw-progress-track">
          <div
            className="lw-progress-fill"
            style={{ width: `${pct}%`, background: 'linear-gradient(90deg, #818cf8 0%, #c084fc 100%)' }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
        {shows.map((s, i) =>
          i === activeIdx ? null : (
            <button
              key={s.name}
              type="button"
              className={`lw-tap-target ${pressedKey === `show-${i}` ? 'is-pressing' : ''}`}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '7px 9px',
                borderRadius: 10,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: '#e2e8f0',
                fontSize: 11.5,
              }}
              onClick={() => {
                notifyUserInteract();
                pulse(`show-${i}`);
                setActiveIdx(i);
              }}
            >
              <strong style={{ fontWeight: 680 }}>{s.name}</strong>
              <span style={{ opacity: 0.7 }}>
                {s.season} B{s.ep}/{s.total}
              </span>
            </button>
          ),
        )}
      </div>
    </>
  );
}

/* ==================== 16: Sınav Geri Sayımı ve Konu Yükü ==================== */
function Widget16Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [left, setLeft] = useState(20);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 4;
    if (step === 1) {
      pulse('done+');
      setLeft(19);
    } else if (step === 2) {
      pulse('done+');
      setLeft(18);
    } else if (step === 3) {
      pulse('done+');
      setLeft(17);
    } else {
      pulse('undo');
      setLeft(20);
    }
  }, [tick, pulse]);

  const completed = 40 - left;
  const pct = (completed / 40) * 100;

  return (
    <>
      <div className="lw-row">
        <div>
          <div className="lw-kicker" style={{ color: '#0369a1' }}>SINAV GERİ SAYIMI</div>
          <div style={{ fontSize: 15, fontWeight: 820, color: '#0f172a' }}>YKS 2027 · 20 Haziran</div>
        </div>
        <div
          style={{
            padding: '6px 10px',
            borderRadius: 12,
            background: '#0f172a',
            color: '#fff',
            textAlign: 'center',
            lineHeight: 1.1,
          }}
        >
          <div style={{ fontSize: 17, fontWeight: 850 }}>178</div>
          <div style={{ fontSize: 8.5, opacity: 0.72 }}>GÜN KALDI</div>
        </div>
      </div>

      <div style={{ padding: '10px 11px', borderRadius: 12, background: '#f1f5f9' }}>
        <div className="lw-row" style={{ fontSize: 12, marginBottom: 6 }}>
          <strong key={left} className="lw-pop" style={{ color: '#0f172a' }}>
            Kalan Konu: {left} / 40
          </strong>
          <span style={{ fontSize: 11, color: '#0284c7', fontWeight: 680 }}>Günlük hedef: 1 konu</span>
        </div>
        <div className="lw-progress-track">
          <div
            className="lw-progress-fill"
            style={{ width: `${pct}%`, background: 'linear-gradient(90deg, #0284c7 0%, #14b8a6 100%)' }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 7 }}>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'done+' ? 'is-pressing' : ''}`}
          style={{
            flex: 1,
            background: 'linear-gradient(180deg, #0ea5e9 0%, #0284c7 100%)',
            color: '#fff',
            boxShadow: '0 6px 14px rgba(2, 132, 199, 0.32)',
          }}
          onClick={() => {
            notifyUserInteract();
            pulse('done+');
            setLeft((l) => Math.max(0, l - 1));
          }}
        >
          +1 Konu Bitti
        </button>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'undo' ? 'is-pressing' : ''}`}
          style={{ background: '#e2e8f0', color: '#334155' }}
          onClick={() => {
            notifyUserInteract();
            pulse('undo');
            setLeft((l) => Math.min(40, l + 1));
          }}
        >
          Geri Al
        </button>
      </div>
    </>
  );
}

/* ==================== 17: Günlük Kitap Okuma ve Sayfa Takibi ==================== */
function Widget17Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [page, setPage] = useState(185);
  const [weekly, setWeekly] = useState(85);
  const { pressedKey, pulse } = usePressPulse();

  const addPages = useCallback(
    (delta: number, key: string, fromUser = false) => {
      if (fromUser) notifyUserInteract();
      pulse(key);
      setPage((p) => Math.max(0, Math.min(382, p + delta)));
      setWeekly((w) => Math.max(0, w + delta));
    },
    [notifyUserInteract, pulse],
  );

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 3;
    if (step === 1) addPages(25, '+25', false);
    else if (step === 2) addPages(10, '+10', false);
    else {
      pulse('-5');
      setPage(185);
      setWeekly(85);
    }
  }, [tick, addPages, pulse]);

  const pct = Math.round((page / 382) * 100);

  return (
    <>
      <div className="lw-row" style={{ alignItems: 'flex-start' }}>
        <div>
          <div className="lw-kicker" style={{ color: '#78350f' }}>GÜNLÜK KİTAP TAKİBİ</div>
          <div style={{ fontSize: 14.5, fontWeight: 800, color: '#291a10' }}>Saatleri Ayarlama Enstitüsü</div>
        </div>
        <span key={weekly} className="lw-pill lw-pop" style={{ background: '#fce7e9', color: '#9f1239' }}>
          Hafta: {weekly} syf
        </span>
      </div>

      <div>
        <div className="lw-row" style={{ marginBottom: 6 }}>
          <div>
            <strong key={page} className="lw-pop" style={{ fontSize: 22, fontWeight: 850, color: '#9f1239' }}>
              {page}
            </strong>
            <span style={{ fontSize: 13, color: '#78716c' }}> / 382</span>
          </div>
          <span key={pct} className="lw-pop" style={{ fontSize: 14, fontWeight: 800, color: '#9f1239' }}>
            %{pct}
          </span>
        </div>
        <div className="lw-progress-track">
          <div className="lw-progress-fill" style={{ width: `${pct}%`, background: '#9f1239' }} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 6 }}>
        <button
          type="button"
          className={`lw-btn ${pressedKey === '+10' ? 'is-pressing' : ''}`}
          style={{ background: '#fff', border: '1px solid rgba(41,26,16,0.14)', color: '#291a10' }}
          onClick={() => addPages(10, '+10', true)}
        >
          +10 Sayfa
        </button>
        <button
          type="button"
          className={`lw-btn ${pressedKey === '+25' ? 'is-pressing' : ''}`}
          style={{ background: 'linear-gradient(180deg, #b91c3c 0%, #881337 100%)', color: '#fff' }}
          onClick={() => addPages(25, '+25', true)}
        >
          +25 Sayfa
        </button>
        <button
          type="button"
          className={`lw-btn ${pressedKey === '-5' ? 'is-pressing' : ''}`}
          style={{ background: 'rgba(41,26,16,0.08)', color: '#57534e', paddingInline: 10 }}
          onClick={() => addPages(-5, '-5', true)}
        >
          −5
        </button>
      </div>
    </>
  );
}

/* ==================== 18: Namaz Vakitleri (Diyanet) ==================== */
const PRAYER_TIMES = [
  { name: 'İMSAK', time: '06:48' },
  { name: 'GÜNEŞ', time: '08:23' },
  { name: 'ÖĞLE', time: '13:09' },
  { name: 'İKİNDİ', time: '15:24' },
  { name: 'AKŞAM', time: '17:44' },
  { name: 'YATSI', time: '19:12' },
];

function Widget18Inner({ autoActive, notifyUserInteract }: LiveDemoContext) {
  const [secsLeft, setSecsLeft] = useState(4468);
  const [activeIdx, setActiveIdx] = useState(3);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (!autoActive) return;
    const id = window.setInterval(() => {
      setSecsLeft((s) => (s > 1 ? s - 1 : 4468));
    }, 1000);
    return () => window.clearInterval(id);
  }, [autoActive]);

  const h = String(Math.floor(secsLeft / 3600)).padStart(2, '0');
  const m = String(Math.floor((secsLeft % 3600) / 60)).padStart(2, '0');
  const s = String(secsLeft % 60).padStart(2, '0');

  return (
    <>
      <div className="lw-row">
        <div>
          <div className="lw-kicker" style={{ color: '#a7f3d0' }}>İSTANBUL · DİYANET VAKİTLERİ</div>
          <div style={{ fontSize: 13.5, fontWeight: 720 }}>
            {PRAYER_TIMES[activeIdx].name} Vaktine Kalan
          </div>
        </div>
        <span className="lw-pill" style={{ background: 'rgba(250,204,21,0.16)', color: '#fde047' }}>
          method=13
        </span>
      </div>

      <div className="lw-row">
        <div
          style={{
            fontSize: 29,
            fontWeight: 850,
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            color: '#fde047',
            letterSpacing: '0.02em',
            textShadow: '0 0 18px rgba(250, 204, 21, 0.35)',
          }}
        >
          {h}:{m}:{s}
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 10.5, color: 'rgba(209,250,229,0.72)' }}>Sıradaki Vakit</div>
          <div style={{ fontSize: 13.5, fontWeight: 760 }}>
            {PRAYER_TIMES[activeIdx].name} · {PRAYER_TIMES[activeIdx].time}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', gap: 4 }}>
        {PRAYER_TIMES.map((pt, idx) => {
          const isAct = idx === activeIdx;
          return (
            <button
              key={pt.name}
              type="button"
              className={`lw-tap-target ${pressedKey === `pt-${idx}` ? 'is-pressing' : ''}`}
              style={{
                padding: '6px 2px',
                borderRadius: 9,
                textAlign: 'center',
                background: isAct ? 'rgba(250,204,21,0.22)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${isAct ? '#facc15' : 'rgba(255,255,255,0.08)'}`,
                color: isAct ? '#fef08a' : '#ecfdf5',
              }}
              onClick={() => {
                notifyUserInteract();
                pulse(`pt-${idx}`);
                setActiveIdx(idx);
              }}
            >
              <div style={{ fontSize: 8, fontWeight: 700, opacity: 0.78 }}>{pt.name}</div>
              <div style={{ fontSize: 10, fontWeight: 780, fontVariantNumeric: 'tabular-nums', marginTop: 2 }}>
                {pt.time}
              </div>
            </button>
          );
        })}
      </div>
    </>
  );
}

export function renderLiveWidgetA(id: number, title: string, prefersReducedMotion: boolean): React.ReactNode {
  switch (id) {
    case 1:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          cardBackground="linear-gradient(155deg, #271b14 0%, #160f0b 100%)"
          glowColor="rgba(245, 189, 110, 0.34)"
          glowColor2="rgba(251, 146, 92, 0.24)"
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget01Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 2:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #1b2231 0%, #0f141e 100%)"
          glowColor="rgba(56, 189, 248, 0.36)"
          glowColor2="rgba(59, 130, 246, 0.24)"
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget02Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 3:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #194524 0%, #0d2714 100%)"
          glowColor="rgba(74, 222, 128, 0.34)"
          glowColor2="rgba(22, 163, 74, 0.22)"
          intervalMs={2200}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget03Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 4:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #171e22 0%, #0c1013 100%)"
          glowColor="rgba(45, 212, 191, 0.32)"
          glowColor2="rgba(14, 165, 233, 0.2)"
          intervalMs={2100}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget04Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 5:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          cardBackground="linear-gradient(155deg, #212531 0%, #12151d 100%)"
          glowColor="rgba(248, 113, 113, 0.28)"
          glowColor2="rgba(129, 140, 248, 0.18)"
          intervalMs={2000}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget05Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 6:
      return (
        <LiveWidgetShell
          title={title}
          tone="light"
          cardBackground="linear-gradient(160deg, #faf5ea 0%, #f1e8d6 100%)"
          glowColor="rgba(34, 197, 94, 0.26)"
          glowColor2="rgba(245, 158, 11, 0.18)"
          intervalMs={2100}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget06Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 7:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          cardBackground="linear-gradient(155deg, #1e2128 0%, #101217 100%)"
          glowColor="rgba(255, 122, 26, 0.3)"
          glowColor2="rgba(253, 224, 71, 0.18)"
          intervalMs={2300}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget07Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 8:
      return (
        <LiveWidgetShell
          title={title}
          tone="light"
          cardBackground="linear-gradient(160deg, #faf2e4 0%, #f2e4cc 100%)"
          glowColor="rgba(239, 68, 68, 0.18)"
          glowColor2="rgba(107, 145, 88, 0.24)"
          intervalMs={2000}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget08Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 9:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #181a22 0%, #0b0d12 100%)"
          glowColor="rgba(249, 115, 22, 0.38)"
          glowColor2="rgba(234, 88, 12, 0.2)"
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget09Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 10:
      return (
        <LiveWidgetShell
          title={title}
          tone="light"
          cardBackground="linear-gradient(160deg, #fcfaf3 0%, #f4efe2 100%)"
          glowColor="rgba(34, 197, 94, 0.22)"
          glowColor2="rgba(245, 158, 11, 0.16)"
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget10Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 11:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #1e2128 0%, #101218 100%)"
          glowColor="rgba(251, 191, 36, 0.28)"
          glowColor2="rgba(239, 68, 68, 0.22)"
          intervalMs={2400}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget11Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 12:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(135deg, #0a589c 0%, #148bb5 60%, #dfa244 100%)"
          glowColor="rgba(56, 189, 248, 0.42)"
          glowColor2="rgba(250, 204, 21, 0.32)"
          intervalMs={2100}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget12Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 13:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #162445 0%, #0b1326 100%)"
          glowColor="rgba(59, 130, 246, 0.38)"
          glowColor2="rgba(34, 197, 94, 0.24)"
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget13Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 14:
      return (
        <LiveWidgetShell
          title={title}
          tone="light"
          cardBackground="linear-gradient(160deg, #ecfdf5 0%, #d9f9eb 100%)"
          glowColor="rgba(16, 185, 129, 0.28)"
          glowColor2="rgba(52, 211, 153, 0.2)"
          intervalMs={1900}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget14Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 15:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #241842 0%, #120c24 100%)"
          glowColor="rgba(139, 92, 246, 0.4)"
          glowColor2="rgba(192, 132, 252, 0.24)"
          intervalMs={1900}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget15Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 16:
      return (
        <LiveWidgetShell
          title={title}
          tone="light"
          cardBackground="linear-gradient(160deg, #ffffff 0%, #f1f5f9 100%)"
          glowColor="rgba(14, 165, 233, 0.26)"
          glowColor2="rgba(20, 184, 166, 0.2)"
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget16Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 17:
      return (
        <LiveWidgetShell
          title={title}
          tone="light"
          cardBackground="linear-gradient(160deg, #fbf5e8 0%, #f2e6cf 100%)"
          glowColor="rgba(159, 18, 57, 0.22)"
          glowColor2="rgba(217, 119, 6, 0.16)"
          intervalMs={1900}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget17Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 18:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #0d3b2b 0%, #072018 100%)"
          glowColor="rgba(16, 185, 129, 0.34)"
          glowColor2="rgba(250, 204, 21, 0.24)"
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget18Inner {...ctx} />}
        </LiveWidgetShell>
      );
    default:
      return null;
  }
}
