import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  BatteryCharging,
  Check,
  Droplets,
  ExternalLink,
  Fuel,
  Gift,
  MapPin,
  Plane,
  Plus,
  RefreshCw,
  RotateCcw,
  Ship,
  Sparkles,
} from 'lucide-react';
import { LiveWidgetShell, type LiveDemoContext } from './LiveWidgetShell';
import { usePressPulse } from './LiveWidgetDemosA';

/* ==================== 19: Son 24 Saat Depremleri ==================== */
const QUAKES = [
  { mag: '4.1', tone: '#ef4444', place: 'Ege Denizi Açıkları', depth: '10.2 km', ago: '2 sa önce' },
  { mag: '3.7', tone: '#f97316', place: 'Malatya / Yeşilyurt', depth: '7.0 km', ago: '5 sa önce' },
  { mag: '3.2', tone: '#eab308', place: 'Marmara Denizi', depth: '11.4 km', ago: '9 sa önce' },
];

function Widget19Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [highlight, setHighlight] = useState(0);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    pulse('refresh');
    setHighlight((h) => (h + 1) % QUAKES.length);
  }, [tick, pulse]);

  return (
    <>
      <div className="lw-row">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 780 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#ef4444',
              boxShadow: '0 0 10px rgba(239,68,68,0.8)',
            }}
          />
          Son 24 Saat Depremleri
        </span>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'refresh' ? 'is-pressing' : ''}`}
          style={{
            padding: '4px 9px',
            minBlockSize: 26,
            fontSize: 10.5,
            borderRadius: 999,
            background: 'rgba(255,255,255,0.08)',
            color: '#cbd5e1',
          }}
          onClick={() => {
            notifyUserInteract();
            pulse('refresh');
            setHighlight((h) => (h + 1) % QUAKES.length);
          }}
        >
          <RefreshCw size={11} aria-hidden="true" /> USGS · M ≥ 3.0
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {QUAKES.map((q, idx) => (
          <div
            key={q.place}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              padding: '7px 9px',
              borderRadius: 11,
              background: highlight === idx ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${highlight === idx ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.07)'}`,
              transition: 'background 0.25s ease, border-color 0.25s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
              <span
                style={{
                  padding: '3px 7px',
                  borderRadius: 8,
                  background: `${q.tone}26`,
                  border: `1px solid ${q.tone}80`,
                  color: q.tone,
                  fontSize: 12,
                  fontWeight: 820,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {q.mag}
              </span>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {q.place}
                </div>
                <div style={{ fontSize: 10.5, opacity: 0.65 }}>Derinlik {q.depth}</div>
              </div>
            </div>
            <span style={{ fontSize: 11, color: '#fda4af', fontWeight: 650, flexShrink: 0 }}>{q.ago}</span>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)' }}>
        Bilgi amaçlıdır, erken uyarı değildir · 15-60 dk gecikebilir
      </div>
    </>
  );
}

/* ==================== 20: Günlük Resmi Döviz Kuru (TCMB) ==================== */
function Widget20Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [unit, setUnit] = useState<'USD' | 'EUR'>('USD');
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    pulse('toggle-fx');
    setUnit((u) => (u === 'USD' ? 'EUR' : 'USD'));
  }, [tick, pulse]);

  return (
    <>
      <div className="lw-row">
        <div>
          <div className="lw-kicker" style={{ color: '#fde047' }}>TCMB GÜNLÜK DÖVİZ KURU</div>
          <div style={{ fontSize: 11, color: 'rgba(226,232,240,0.68)' }}>tcmb.gov.tr/kurlar/today.xml</div>
        </div>
        <span className="lw-pill" style={{ background: 'rgba(250,204,21,0.16)', color: '#fde047' }}>
          15:45 bülteni
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 7 }}>
        {(['USD / TL', 'EUR / TL', 'GBP / TL'] as const).map((code) => {
          const isMatch = code.startsWith(unit);
          return (
            <div
              key={code}
              style={{
                padding: '9px 8px',
                borderRadius: 12,
                background: isMatch ? 'rgba(250,204,21,0.12)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${isMatch ? 'rgba(250,204,21,0.48)' : 'rgba(255,255,255,0.1)'}`,
                transition: 'border-color 0.25s ease, background 0.25s ease',
              }}
            >
              <div style={{ fontSize: 10.5, fontWeight: 780, color: '#fde047' }}>{code}</div>
              <div style={{ fontSize: 14, fontWeight: 800, marginTop: 4 }}>Resmî Kur</div>
              <div style={{ fontSize: 10, opacity: 0.62, marginTop: 1 }}>TCMB satış</div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        className={`lw-btn ${pressedKey === 'toggle-fx' ? 'is-pressing' : ''}`}
        style={{
          width: '100%',
          justifyContent: 'space-between',
          background: 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.14)',
          color: '#fff',
          padding: '8px 12px',
        }}
        onClick={() => {
          notifyUserInteract();
          pulse('toggle-fx');
          setUnit((u) => (u === 'USD' ? 'EUR' : 'USD'));
        }}
      >
        <span key={unit} className="lw-pop" style={{ fontSize: 12 }}>
          Hızlı Çeviri: <strong style={{ color: '#fde047' }}>100 {unit}</strong> → Güncel TL karşılığı
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#93c5fd' }}>
          <ArrowLeftRight size={12} aria-hidden="true" /> Değiştir
        </span>
      </button>
    </>
  );
}

/* ==================== 21: Güncel Akaryakıt Fiyatı ==================== */
function Widget21Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [fuel, setFuel] = useState<'benzin' | 'motorin'>('benzin');
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    pulse('toggle-fuel');
    setFuel((f) => (f === 'benzin' ? 'motorin' : 'benzin'));
  }, [tick, pulse]);

  const products = [
    { key: 'benzin', label: 'BENZİN 95', active: fuel === 'benzin' },
    { key: 'motorin', label: 'MOTORİN', active: fuel === 'motorin' },
    { key: 'lpg', label: 'OTOGAZ LPG', active: false },
  ];

  return (
    <>
      <div className="lw-row">
        <div>
          <div className="lw-kicker" style={{ color: '#fdba74' }}>PLAKA KODU 34 · POMPA</div>
          <div style={{ fontSize: 14.5, fontWeight: 800 }}>İstanbul (34) · Güncel Akaryakıt</div>
        </div>
        <span className="lw-pill" style={{ background: 'rgba(251,146,60,0.18)', color: '#fdba74' }}>
          07:00 günlük
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 7 }}>
        {products.map((p) => (
          <div
            key={p.key}
            style={{
              padding: '9px 8px',
              borderRadius: 12,
              background: p.active ? 'rgba(251,146,60,0.14)' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${p.active ? 'rgba(251,146,60,0.6)' : 'rgba(255,255,255,0.09)'}`,
              transition: 'border-color 0.25s ease, background 0.25s ease',
            }}
          >
            <div style={{ fontSize: 10, fontWeight: 800, color: p.active ? '#fdba74' : '#94a3b8' }}>
              {p.label}
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 800, marginTop: 4 }}>Canlı API</div>
            <div style={{ fontSize: 10, opacity: 0.6 }}>TL / Litre</div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className={`lw-btn ${pressedKey === 'toggle-fuel' ? 'is-pressing' : ''}`}
        style={{
          width: '100%',
          justifyContent: 'space-between',
          background: 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.14)',
          color: '#fff',
          padding: '8px 12px',
        }}
        onClick={() => {
          notifyUserInteract();
          pulse('toggle-fuel');
          setFuel((f) => (f === 'benzin' ? 'motorin' : 'benzin'));
        }}
      >
        <span key={fuel} className="lw-pop" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
          <Fuel size={13} color="#fb923c" aria-hidden="true" />
          50 L Depo Hesabı: <strong style={{ color: '#fdba74' }}>{fuel === 'benzin' ? 'Benzin 95' : 'Motorin'}</strong>
        </span>
        <span style={{ fontSize: 11, color: '#fdba74' }}>Yakıt Seç ⇄</span>
      </button>
    </>
  );
}

/* ==================== 22: Nöbetçi Eczane Kartı ==================== */
function Widget22Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [selected, setSelected] = useState(0);
  const { pressedKey, pulse } = usePressPulse();
  const list = [
    { name: 'Moda Sağlık Eczanesi', area: 'Caferağa Mah. · Kadıköy' },
    { name: 'Bahariye Eczanesi', area: 'Osmanağa Mah. · Kadıköy' },
  ];

  useEffect(() => {
    if (tick === 0) return;
    if (tick % 2 === 1) {
      pulse('official');
    } else {
      setSelected((s) => (s + 1) % list.length);
    }
  }, [tick, pulse, list.length]);

  return (
    <>
      <div className="lw-row">
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <span
            style={{
              width: 32,
              height: 32,
              borderRadius: 10,
              background: 'linear-gradient(180deg, #ef4444 0%, #dc2626 100%)',
              color: '#fff',
              fontSize: 17,
              fontWeight: 900,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(220, 38, 38, 0.35)',
            }}
          >
            E
          </span>
          <div>
            <div style={{ fontSize: 14, fontWeight: 820, color: '#18181b' }}>Kadıköy Nöbetçi Eczaneler</div>
            <div style={{ fontSize: 10.5, color: '#71717a' }}>Her gün 19:00&apos;da yenilenir</div>
          </div>
        </div>
        <span className="lw-pill" style={{ background: '#fee2e2', color: '#dc2626' }}>
          NÖBETTE
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {list.map((ph, idx) => (
          <button
            key={ph.name}
            type="button"
            className="lw-tap-target"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 10px',
              borderRadius: 11,
              background: selected === idx ? '#fef2f2' : '#f8fafc',
              border: `1px solid ${selected === idx ? '#fca5a5' : 'rgba(11,11,12,0.08)'}`,
              textAlign: 'left',
            }}
            onClick={() => {
              notifyUserInteract();
              setSelected(idx);
            }}
          >
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 740, color: '#18181b' }}>{ph.name}</div>
              <div style={{ fontSize: 10.5, color: '#64748b' }}>{ph.area}</div>
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#dc2626' }}>Harita ↗</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className={`lw-btn ${pressedKey === 'official' ? 'is-pressing' : ''}`}
        style={{
          width: '100%',
          background: 'linear-gradient(180deg, #ef4444 0%, #b91c1c 100%)',
          color: '#fff',
          boxShadow: '0 6px 14px rgba(220, 38, 38, 0.3)',
        }}
        onClick={() => {
          notifyUserInteract();
          pulse('official');
        }}
      >
        <span>Resmi Nöbetçi Eczane Listesini Aç</span>
        <ExternalLink size={12} aria-hidden="true" />
      </button>
    </>
  );
}

/* ==================== 23: Süper Lig Fikstür ve Son Skor ==================== */
function Widget23Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [showLast, setShowLast] = useState(false);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    pulse('flip-match');
    setShowLast((v) => !v);
  }, [tick, pulse]);

  return (
    <button
      type="button"
      className={`lw-tap-target ${pressedKey === 'flip-match' ? 'is-pressing' : ''}`}
      style={{ display: 'flex', flexDirection: 'column', gap: 10, width: '100%', textAlign: 'left', color: '#fff', padding: 0 }}
      onClick={() => {
        notifyUserInteract();
        pulse('flip-match');
        setShowLast((v) => !v);
      }}
    >
      <div className="lw-row" style={{ width: '100%' }}>
        <span className="lw-kicker" style={{ color: '#86efac' }}>SÜPER LİG · FİKSTÜR</span>
        <span style={{ fontSize: 10.5, opacity: 0.72 }}>ESPN tur.1 · 09:00 &amp; 23:00</span>
      </div>

      <div
        key={String(showLast)}
        className="lw-pop"
        style={{
          padding: '13px 12px',
          borderRadius: 14,
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(134,239,172,0.22)',
          width: '100%',
        }}
      >
        <div style={{ fontSize: 10, fontWeight: 750, color: '#bef264', marginBottom: 7 }}>
          {showLast ? 'SON MAÇ SONUCU · MS' : 'SIRADAKİ MAÇ · PAZAR 19:00 (IST)'}
        </div>
        <div className="lw-row" style={{ width: '100%' }}>
          <strong style={{ fontSize: 14.5 }}>Ev Sahibi</strong>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: 10,
              background: showLast ? 'rgba(132, 204, 22, 0.22)' : 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(190, 242, 100, 0.4)',
              fontSize: 16,
              fontWeight: 850,
              color: '#bef264',
            }}
          >
            {showLast ? '2 - 1' : 'vs'}
          </span>
          <strong style={{ fontSize: 14.5 }}>Rakip</strong>
        </div>
      </div>

      <div className="lw-row" style={{ width: '100%', fontSize: 11, opacity: 0.75 }}>
        <span>Dakika dakika canlı skor değil, fikstür &amp; sonuç</span>
        <span style={{ color: '#bef264', fontWeight: 700 }}>{showLast ? 'Fikstür ⇄' : 'Son Skor ⇄'}</span>
      </div>
    </button>
  );
}

/* ==================== 24: Tarifeli Vapur / Banliyö + Trafik ==================== */
function Widget24Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [mins, setMins] = useState(6);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    pulse('map');
    setMins((m) => (m > 2 ? m - 1 : 6));
  }, [tick, pulse]);

  const trips = [
    { label: 'SIRADAKİ', time: '18:15', left: `${mins} dk kaldı`, primary: true },
    { label: 'SONRAKİ', time: '18:30', left: `${mins + 15} dk`, primary: false },
    { label: 'SONRAKİ', time: '18:45', left: `${mins + 30} dk`, primary: false },
  ];

  return (
    <>
      <div className="lw-row">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14.5, fontWeight: 800 }}>
          <Ship size={15} color="#7dd3fc" aria-hidden="true" />
          Kadıköy → Karaköy
        </span>
        <span className="lw-pill" style={{ background: 'rgba(125,211,252,0.18)', color: '#bae6fd' }}>
          HAFTA İÇİ
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 7 }}>
        {trips.map((t) => (
          <div
            key={t.time}
            style={{
              padding: '9px 6px',
              borderRadius: 12,
              textAlign: 'center',
              background: t.primary ? 'rgba(56,189,248,0.22)' : 'rgba(255,255,255,0.06)',
              border: `1px solid ${t.primary ? 'rgba(125,211,252,0.65)' : 'rgba(255,255,255,0.1)'}`,
            }}
          >
            <div style={{ fontSize: 9, fontWeight: 750, opacity: 0.72 }}>{t.label}</div>
            <div style={{ fontSize: 17, fontWeight: 840, marginTop: 2 }}>{t.time}</div>
            <div
              key={t.left}
              className={t.primary ? 'lw-pop' : ''}
              style={{ fontSize: 10.5, fontWeight: 750, color: t.primary ? '#fde047' : 'rgba(255,255,255,0.68)', marginTop: 2 }}
            >
              {t.left}
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className={`lw-btn ${pressedKey === 'map' ? 'is-pressing' : ''}`}
        style={{
          width: '100%',
          background: 'linear-gradient(180deg, #0ea5e9 0%, #0284c7 100%)',
          color: '#fff',
        }}
        onClick={() => {
          notifyUserInteract();
          pulse('map');
          setMins((m) => (m > 1 ? m - 1 : 6));
        }}
      >
        <MapPin size={13} aria-hidden="true" /> Canlı Trafik Haritasını Aç
      </button>
    </>
  );
}

/* ==================== 25: Aylık Fatura Son Ödeme Günleri ==================== */
const BILLS = [
  { id: 'kira', name: 'Ev Kirası', due: "ayın 1'i", urgent: false },
  { id: 'elek', name: 'Elektrik Faturası', due: '2 gün kaldı', urgent: true },
  { id: 'su', name: 'Doğalgaz & Su', due: '8 gün kaldı', urgent: false },
];

function Widget25Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [paid, setPaid] = useState<Record<string, boolean>>({ kira: true });
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 3;
    if (step === 1) {
      pulse('bill-elek');
      setPaid({ kira: true, elek: true });
    } else if (step === 2) {
      pulse('bill-su');
      setPaid({ kira: true, elek: true, su: true });
    } else {
      pulse('bill-elek');
      setPaid({ kira: true });
    }
  }, [tick, pulse]);

  const paidCount = Object.values(paid).filter(Boolean).length;

  return (
    <>
      <div className="lw-row">
        <span style={{ fontSize: 14.5, fontWeight: 780 }}>Aralık Faturaları</span>
        <span key={paidCount} className="lw-pill lw-pop" style={{ background: 'rgba(34,197,94,0.16)', color: '#86efac' }}>
          {paidCount} / 3 ödendi ✓
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {BILLS.map((b) => {
          const isPaid = !!paid[b.id];
          return (
            <button
              key={b.id}
              type="button"
              className={`lw-tap-target ${pressedKey === `bill-${b.id}` ? 'is-pressing' : ''}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 10px',
                borderRadius: 11,
                color: '#fff',
                background: isPaid
                  ? 'rgba(34,197,94,0.12)'
                  : b.urgent
                    ? 'rgba(239,68,68,0.14)'
                    : 'rgba(255,255,255,0.05)',
                border: `1px solid ${
                  isPaid
                    ? 'rgba(34,197,94,0.45)'
                    : b.urgent
                      ? 'rgba(239,68,68,0.55)'
                      : 'rgba(255,255,255,0.09)'
                }`,
                fontSize: 12,
              }}
              onClick={() => {
                notifyUserInteract();
                pulse(`bill-${b.id}`);
                setPaid((p) => ({ ...p, [b.id]: !p[b.id] }));
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 680 }}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: isPaid ? '#22c55e' : b.urgent ? '#ef4444' : '#facc15',
                  }}
                />
                {b.name}
              </span>
              <span
                key={`${b.id}-${isPaid}`}
                className="lw-pop"
                style={{ fontSize: 11, fontWeight: 740, color: isPaid ? '#86efac' : b.urgent ? '#fca5a5' : '#fde047' }}
              >
                {isPaid ? 'Ödendi ✓' : b.due}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

/* ==================== 26: Haftalık Ders Programı ve Çanta ==================== */
function Widget26Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [tomorrow, setTomorrow] = useState(true);
  const [bagReady, setBagReady] = useState(false);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 3;
    if (step === 1) {
      pulse('bag');
      setBagReady(true);
    } else if (step === 2) {
      pulse('day');
      setTomorrow(false);
      setBagReady(false);
    } else {
      pulse('day');
      setTomorrow(true);
      setBagReady(false);
    }
  }, [tick, pulse]);

  const lessons = tomorrow
    ? ['Matematik', 'Fen Bil.', 'İngilizce', 'Beden Eğ.']
    : ['Türkçe', 'Matematik', 'Hayat Bil.', 'Müzik'];

  return (
    <>
      <div className="lw-row">
        <div>
          <div className="lw-kicker" style={{ color: '#b45309' }}>
            {tomorrow ? '18:00 SONRASI · OTOMATİK YARIN' : 'BUGÜNÜN DERSLERİ'}
          </div>
          <div style={{ fontSize: 15, fontWeight: 820, color: '#292524' }}>
            {tomorrow ? 'Yarının Dersleri · Salı' : 'Bugün · Pazartesi'}
          </div>
        </div>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'day' ? 'is-pressing' : ''}`}
          style={{
            padding: '4px 9px',
            minBlockSize: 26,
            fontSize: 10.5,
            background: '#f59e0b',
            color: '#fff',
            borderRadius: 999,
          }}
          onClick={() => {
            notifyUserInteract();
            pulse('day');
            setTomorrow((t) => !t);
          }}
        >
          Gün ⇄
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 5 }}>
        {lessons.map((l, idx) => (
          <div
            key={l}
            style={{
              padding: '8px 4px',
              borderRadius: 10,
              textAlign: 'center',
              background: idx === 3 && tomorrow ? '#fef08a' : '#ffffff',
              border: `1px solid ${idx === 3 && tomorrow ? '#eab308' : 'rgba(41,37,36,0.09)'}`,
            }}
          >
            <div style={{ fontSize: 9, color: '#78716c', fontFamily: 'monospace' }}>
              {['08:40', '09:30', '10:20', '11:10'][idx]}
            </div>
            <div style={{ fontSize: 10.5, fontWeight: 760, color: '#1c1917', marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className={`lw-tap-target ${pressedKey === 'bag' ? 'is-pressing' : ''}`}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 10px',
          borderRadius: 11,
          background: bagReady ? '#dcfce7' : '#ffffff',
          border: `1px solid ${bagReady ? '#4ade80' : 'rgba(41,37,36,0.12)'}`,
          fontSize: 11.5,
          fontWeight: 680,
          color: '#1c1917',
        }}
        onClick={() => {
          notifyUserInteract();
          pulse('bag');
          setBagReady((b) => !b);
        }}
      >
        <span>{tomorrow ? 'Çanta: Eşofman + Spor Ayakkabı' : 'Çanta: Müzik Defteri'}</span>
        <span style={{ color: bagReady ? '#15803d' : '#b45309', fontWeight: 780 }}>
          {bagReady ? 'Hazır ✓' : 'İşaretle'}
        </span>
      </button>
    </>
  );
}

/* ==================== 27: Günlük Çay ve Kahve Kafein Sayacı ==================== */
function Widget27Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [tea, setTea] = useState(4);
  const [coffee, setCoffee] = useState(1);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 3;
    if (step === 1) {
      pulse('tea+');
      setTea(5);
    } else if (step === 2) {
      pulse('cof+');
      setCoffee(2);
    } else {
      pulse('tea+');
      setTea(4);
      setCoffee(1);
    }
  }, [tick, pulse]);

  return (
    <>
      <div className="lw-row">
        <span className="lw-kicker" style={{ color: '#fdba74' }}>GÜNLÜK KAFEİN SAYACI</span>
        <span className="lw-pill" style={{ background: 'rgba(251,146,60,0.16)', color: '#fdba74' }}>
          Yerel · Kota Dostu
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
        <div style={{ padding: 9, borderRadius: 13, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(251,146,60,0.22)' }}>
          <div className="lw-row" style={{ marginBottom: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 700 }}>Çay</span>
            <strong key={tea} className="lw-pop" style={{ fontSize: 15, color: '#fb923c' }}>
              {tea} / 6
            </strong>
          </div>
          <div className="lw-progress-track" style={{ marginBottom: 8 }}>
            <div className="lw-progress-fill" style={{ width: `${(tea / 6) * 100}%`, background: '#f97316' }} />
          </div>
          <button
            type="button"
            className={`lw-btn ${pressedKey === 'tea+' ? 'is-pressing' : ''}`}
            style={{ width: '100%', background: 'linear-gradient(180deg, #fb923c 0%, #ea580c 100%)', color: '#1c0c02', fontSize: 11 }}
            onClick={() => {
              notifyUserInteract();
              pulse('tea+');
              setTea((t) => (t >= 6 ? 1 : t + 1));
            }}
          >
            +1 Bardak Çay
          </button>
        </div>

        <div style={{ padding: 9, borderRadius: 13, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(250,204,21,0.2)' }}>
          <div className="lw-row" style={{ marginBottom: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 700 }}>Kahve</span>
            <strong key={coffee} className="lw-pop" style={{ fontSize: 15, color: '#fde047' }}>
              {coffee} / 2
            </strong>
          </div>
          <div className="lw-progress-track" style={{ marginBottom: 8 }}>
            <div className="lw-progress-fill" style={{ width: `${(coffee / 2) * 100}%`, background: '#eab308' }} />
          </div>
          <button
            type="button"
            className={`lw-btn ${pressedKey === 'cof+' ? 'is-pressing' : ''}`}
            style={{ width: '100%', background: 'rgba(250,204,21,0.18)', border: '1px solid rgba(250,204,21,0.45)', color: '#fef08a', fontSize: 11 }}
            onClick={() => {
              notifyUserInteract();
              pulse('cof+');
              setCoffee((c) => (c >= 2 ? 0 : c + 1));
            }}
          >
            +1 Fincan Kahve
          </button>
        </div>
      </div>

      <div style={{ fontSize: 10.5, color: '#fcd34d' }}>
        Saat 17:00 geçti: Sonraki kafein uykunu geciktirebilir
      </div>
    </>
  );
}

/* ==================== 28: Evcil Hayvan Aşı & Bakım ==================== */
function Widget28Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [food, setFood] = useState(true);
  const [brush, setBrush] = useState(false);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 3;
    if (step === 1) {
      pulse('brush');
      setFood(true);
      setBrush(true);
    } else if (step === 2) {
      pulse('food');
      setFood(false);
      setBrush(false);
    } else {
      pulse('food');
      setFood(true);
      setBrush(false);
    }
  }, [tick, pulse]);

  return (
    <>
      <div className="lw-row">
        <div>
          <div style={{ fontSize: 14.5, fontWeight: 820, color: '#292118' }}>Tarçın · Aşı &amp; Bakım</div>
          <div style={{ fontSize: 10.5, color: '#78716c' }}>Veteriner ve günlük bakım takvimi</div>
        </div>
        <span className="lw-pill" style={{ background: '#fef3c7', color: '#b45309', border: '1px solid #fcd34d' }}>
          Parazit: 5 gün
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <div style={{ padding: 9, borderRadius: 12, background: '#fffbeb', border: '1.5px solid #f59e0b' }}>
          <div style={{ fontSize: 9.5, fontWeight: 780, color: '#b45309' }}>İÇ / DIŞ PARAZİT</div>
          <div style={{ fontSize: 20, fontWeight: 850, color: '#292118', marginTop: 2 }}>5 gün</div>
          <div style={{ fontSize: 10, color: '#78716c' }}>26 Aralık</div>
        </div>
        <div style={{ padding: 9, borderRadius: 12, background: '#ffffff', border: '1px solid rgba(41,33,24,0.1)' }}>
          <div style={{ fontSize: 9.5, fontWeight: 780, color: '#57534e' }}>KARMA AŞI</div>
          <div style={{ fontSize: 20, fontWeight: 850, color: '#292118', marginTop: 2 }}>42 gün</div>
          <div style={{ fontSize: 10, color: '#78716c' }}>1 Şubat</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'food' ? 'is-pressing' : ''}`}
          style={{
            background: food ? '#d9f99d' : '#ffffff',
            border: `1px solid ${food ? '#84cc16' : 'rgba(41,33,24,0.14)'}`,
            color: '#365314',
            fontSize: 11.5,
          }}
          onClick={() => {
            notifyUserInteract();
            pulse('food');
            setFood((f) => !f);
          }}
        >
          {food ? '✓ ' : '○ '}Mama &amp; Su Taze
        </button>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'brush' ? 'is-pressing' : ''}`}
          style={{
            background: brush ? '#d9f99d' : '#ffffff',
            border: `1px solid ${brush ? '#84cc16' : 'rgba(41,33,24,0.14)'}`,
            color: '#365314',
            fontSize: 11.5,
          }}
          onClick={() => {
            notifyUserInteract();
            pulse('brush');
            setBrush((b) => !b);
          }}
        >
          {brush ? '✓ ' : '○ '}Tüy Tarama
        </button>
      </div>
    </>
  );
}

/* ==================== 29: Ev Bitkileri Sulama Takibi ==================== */
interface PlantItem {
  id: string;
  name: string;
  maxDays: number;
  daysLeft: number;
}

const INITIAL_PLANTS: PlantItem[] = [
  { id: 'fes', name: 'Fesleğen', maxDays: 2, daysLeft: 0 },
  { id: 'mon', name: 'Deve Tabanı (Monstera)', maxDays: 5, daysLeft: 2 },
  { id: 'ork', name: 'Orkide', maxDays: 7, daysLeft: 5 },
];

function Widget29Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [plants, setPlants] = useState<PlantItem[]>(INITIAL_PLANTS);
  const { pressedKey, pulse } = usePressPulse();

  const waterPlant = useCallback(
    (id: string, fromUser = false) => {
      if (fromUser) notifyUserInteract();
      pulse(`water-${id}`);
      setPlants((prev) =>
        prev
          .map((p) => (p.id === id ? { ...p, daysLeft: p.maxDays } : p))
          .sort((a, b) => a.daysLeft - b.daysLeft),
      );
    },
    [notifyUserInteract, pulse],
  );

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 3;
    if (step === 1) waterPlant('fes', false);
    else if (step === 2) waterPlant('mon', false);
    else setPlants(INITIAL_PLANTS);
  }, [tick, waterPlant]);

  return (
    <>
      <div className="lw-row">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 800 }}>
          <Droplets size={15} color="#38bdf8" aria-hidden="true" /> Ev Bitkileri Sulama
        </span>
        <span className="lw-pill" style={{ background: 'rgba(34,197,94,0.18)', color: '#86efac' }}>
          08:00 kontrol
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {plants.map((p) => {
          const pct = Math.max(12, Math.round((p.daysLeft / p.maxDays) * 100));
          const thirsty = p.daysLeft === 0;
          return (
            <div
              key={p.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '7px 9px',
                borderRadius: 11,
                background: thirsty ? 'rgba(56,189,248,0.12)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${thirsty ? 'rgba(56,189,248,0.45)' : 'rgba(255,255,255,0.09)'}`,
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="lw-row" style={{ marginBottom: 4 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {p.name}
                  </span>
                  <span style={{ fontSize: 10.5, color: thirsty ? '#7dd3fc' : '#86efac', fontWeight: 700 }}>
                    {thirsty ? 'Bugün sula' : `${p.daysLeft} gün`}
                  </span>
                </div>
                <div className="lw-progress-track" style={{ height: 5 }}>
                  <div
                    className="lw-progress-fill"
                    style={{ width: `${pct}%`, background: thirsty ? '#38bdf8' : '#22c55e' }}
                  />
                </div>
              </div>
              <button
                type="button"
                className={`lw-btn ${pressedKey === `water-${p.id}` ? 'is-pressing' : ''}`}
                style={{
                  padding: '5px 9px',
                  minBlockSize: 28,
                  fontSize: 11,
                  background: thirsty ? '#22c55e' : 'rgba(255,255,255,0.1)',
                  color: thirsty ? '#052e16' : '#e2e8f0',
                }}
                onClick={() => waterPlant(p.id, true)}
              >
                Suladım
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}

/* ==================== 30: Aile ve Yakınların Doğum Günleri ==================== */
function Widget30Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [giftDone, setGiftDone] = useState(false);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    pulse('gift');
    setGiftDone((g) => !g);
  }, [tick, pulse]);

  return (
    <>
      <div className="lw-row">
        <span style={{ fontSize: 14.5, fontWeight: 820, color: '#7f1d1d' }}>Yaklaşan Doğum Günleri</span>
        <span className="lw-pill" style={{ background: '#ffe4e6', color: '#be123c' }}>
          ARALIK - OCAK
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '9px 10px',
            borderRadius: 12,
            background: '#ffffff',
            border: '1.5px solid #fb7185',
          }}
        >
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 800, color: '#18181b' }}>Annem · 25 Aralık</div>
            <div style={{ fontSize: 10.5, color: '#be123c', fontWeight: 650 }}>4 gün kaldı · Hediye hatırlatıcısı</div>
          </div>
          <button
            type="button"
            className={`lw-btn ${pressedKey === 'gift' ? 'is-pressing' : ''}`}
            style={{
              padding: '5px 10px',
              minBlockSize: 28,
              fontSize: 11,
              background: giftDone ? '#dcfce7' : '#ffe4e6',
              color: giftDone ? '#15803d' : '#be123c',
            }}
            onClick={() => {
              notifyUserInteract();
              pulse('gift');
              setGiftDone((g) => !g);
            }}
          >
            <Gift size={12} aria-hidden="true" /> {giftDone ? 'Alındı ✓' : 'Hediye Al'}
          </button>
        </div>

        {[
          { name: 'Ece · 9 Ocak', meta: '29 yaşına giriyor', left: '19 gün' },
          { name: 'Kerem · 28 Ocak', meta: '32 yaşına giriyor', left: '38 gün' },
        ].map((p) => (
          <div
            key={p.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '7px 10px',
              borderRadius: 11,
              background: 'rgba(255,255,255,0.72)',
              border: '1px solid rgba(127,29,29,0.08)',
            }}
          >
            <div>
              <div style={{ fontSize: 12, fontWeight: 720, color: '#18181b' }}>{p.name}</div>
              <div style={{ fontSize: 10, color: '#78716c' }}>{p.meta}</div>
            </div>
            <span style={{ fontSize: 11.5, fontWeight: 780, color: '#9f1239' }}>{p.left}</span>
          </div>
        ))}
      </div>
    </>
  );
}

/* ==================== 31: Bu Akşam Ne Pişirsem? ==================== */
const MENUS = [
  [
    { cat: 'ÇORBA', name: 'Ezogelin Çorbası', meta: '25 dk · Sıcak' },
    { cat: 'ANA YEMEK', name: 'Fırın Karnıyarık', meta: '45 dk · Ev usulü' },
    { cat: 'YAN LEZZET', name: 'Şehriyeli Pilav', meta: '15 dk · Klasik' },
  ],
  [
    { cat: 'ÇORBA', name: 'Mercimek Çorbası', meta: '20 dk · Süzme' },
    { cat: 'ANA YEMEK', name: 'Izgara Köfte', meta: '30 dk · Pratik' },
    { cat: 'YAN LEZZET', name: 'Naneli Cacık', meta: '5 dk · Ferah' },
  ],
  [
    { cat: 'ÇORBA', name: 'Yayla Çorbası', meta: '20 dk · Yoğurtlu' },
    { cat: 'ANA YEMEK', name: 'Taze Fasulye', meta: '40 dk · Zeytinyağlı' },
    { cat: 'YAN LEZZET', name: 'Bulgur Pilavı', meta: '20 dk · Domatesli' },
  ],
];

function Widget31Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [menuIdx, setMenuIdx] = useState(0);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    pulse('shuffle');
    setMenuIdx((i) => (i + 1) % MENUS.length);
  }, [tick, pulse]);

  const dishes = MENUS[menuIdx];

  return (
    <>
      <div className="lw-row">
        <div>
          <div className="lw-kicker" style={{ color: '#c2410c' }}>HER GÜN 15:00 · TEK ÖNERİ</div>
          <div style={{ fontSize: 15, fontWeight: 820, color: '#291a10' }}>Bu Akşam Ne Pişirsem?</div>
        </div>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'shuffle' ? 'is-pressing' : ''}`}
          style={{
            padding: '5px 10px',
            minBlockSize: 28,
            fontSize: 11,
            background: 'linear-gradient(180deg, #f97316 0%, #c2410c 100%)',
            color: '#fff',
          }}
          onClick={() => {
            notifyUserInteract();
            pulse('shuffle');
            setMenuIdx((i) => (i + 1) % MENUS.length);
          }}
        >
          Değiştir <RefreshCw size={11} aria-hidden="true" />
        </button>
      </div>

      <div key={menuIdx} className="lw-pop" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
        {dishes.map((d) => (
          <div
            key={d.cat}
            style={{
              padding: '9px 7px',
              borderRadius: 12,
              background: '#ffffff',
              border: '1px solid rgba(194,65,12,0.18)',
            }}
          >
            <div style={{ fontSize: 9, fontWeight: 800, color: '#c2410c' }}>{d.cat}</div>
            <div style={{ fontSize: 11.5, fontWeight: 780, color: '#291a10', marginTop: 3, lineHeight: 1.25 }}>
              {d.name}
            </div>
            <div style={{ fontSize: 9.5, color: '#78716c', marginTop: 4 }}>{d.meta}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 10.5, color: '#9a3412' }}>
        Son 7 günde tekrar etmez · Günde 1 çağrı (kota dostu)
      </div>
    </>
  );
}

/* ==================== 32: Havalimanı Kalkış Panosu ==================== */
const FLIGHT_STATUSES = [
  ['KALKTI', 'BİNİŞTE', 'ZAMANINDA'],
  ['KALKTI', 'KALKTI', 'BİNİŞTE'],
  ['ZAMANINDA', 'ZAMANINDA', 'ZAMANINDA'],
];

function Widget32Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [phase, setPhase] = useState(0);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    pulse('flap');
    setPhase((p) => (p + 1) % FLIGHT_STATUSES.length);
  }, [tick, pulse]);

  const rows = [
    { time: '09:30', label: 'SENARYO & TASLAK', status: FLIGHT_STATUSES[phase][0] },
    { time: '14:00', label: 'SES KAYDI & KURGU', status: FLIGHT_STATUSES[phase][1] },
    { time: '17:30', label: 'WEB YAYIN KONTROL', status: FLIGHT_STATUSES[phase][2] },
  ];

  const badgeColor = (s: string) => {
    if (s === 'BİNİŞTE') return { bg: '#facc15', fg: '#18181b' };
    if (s === 'ZAMANINDA') return { bg: 'rgba(34,197,94,0.22)', fg: '#86efac' };
    return { bg: 'rgba(148,163,184,0.18)', fg: '#94a3b8' };
  };

  return (
    <button
      type="button"
      className={`lw-tap-target ${pressedKey === 'flap' ? 'is-pressing' : ''}`}
      style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%', textAlign: 'left', color: '#fff', padding: 0 }}
      onClick={() => {
        notifyUserInteract();
        pulse('flap');
        setPhase((p) => (p + 1) % FLIGHT_STATUSES.length);
      }}
    >
      <div className="lw-row" style={{ width: '100%' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 800, color: '#facc15', fontFamily: 'monospace' }}>
          <Plane size={13} aria-hidden="true" /> DEPARTURES · BUGÜNÜN PLANI
        </span>
        <span style={{ fontSize: 10.5, fontFamily: 'monospace', opacity: 0.65 }}>IST · 21 ARA</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%' }}>
        {rows.map((r) => {
          const bc = badgeColor(r.status);
          const active = r.status === 'BİNİŞTE';
          return (
            <div
              key={r.time}
              className="lw-flap-row"
              style={{
                borderColor: active ? 'rgba(250,204,21,0.55)' : 'rgba(255,255,255,0.08)',
                background: active ? 'rgba(250,204,21,0.1)' : 'rgba(255,255,255,0.04)',
              }}
            >
              <span style={{ color: active ? '#fde047' : '#cbd5e1', fontWeight: 750 }}>{r.time}</span>
              <span style={{ fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {r.label}
              </span>
              <span
                key={`${r.time}-${r.status}`}
                className="lw-pop"
                style={{
                  padding: '2px 7px',
                  borderRadius: 6,
                  background: bc.bg,
                  color: bc.fg,
                  fontSize: 9.5,
                  fontWeight: 850,
                }}
              >
                {r.status}
              </span>
            </div>
          );
        })}
      </div>
    </button>
  );
}

/* ==================== 33: Sosyal Pil (Social Battery) ==================== */
function Widget33Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [pct, setPct] = useState(75);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 4;
    if (step === 1) {
      pulse('drain');
      setPct(50);
    } else if (step === 2) {
      pulse('drain');
      setPct(25);
    } else if (step === 3) {
      pulse('charge');
      setPct(50);
    } else {
      pulse('charge');
      setPct(100);
    }
  }, [tick, pulse]);

  const caption =
    pct >= 75
      ? 'Enerji tam, sahnedeyim'
      : pct >= 50
        ? '2 toplantı bitti, durum dengeli'
        : pct >= 25
          ? 'Sessiz mod zamanı'
          : 'Şarj kablosu ve sessizlik lazım';

  const fillBg =
    pct >= 75
      ? 'linear-gradient(90deg, #22c55e 0%, #84cc16 100%)'
      : pct >= 50
        ? 'linear-gradient(90deg, #84cc16 0%, #eab308 100%)'
        : pct >= 25
          ? 'linear-gradient(90deg, #f59e0b 0%, #f97316 100%)'
          : '#ef4444';

  return (
    <>
      <div className="lw-row" style={{ alignItems: 'flex-start' }}>
        <div>
          <div className="lw-kicker" style={{ color: '#c4b5fd' }}>SOSYAL PİL GÖSTERGESİ</div>
          <div key={caption} className="lw-pop" style={{ fontSize: 13.5, fontWeight: 780, color: '#fde047', marginTop: 2 }}>
            {caption}
          </div>
        </div>
        <strong key={pct} className="lw-pop" style={{ fontSize: 24, fontWeight: 860, color: '#fde047' }}>
          %{pct}
        </strong>
      </div>

      <div className="lw-battery-shell" aria-hidden="true">
        <div className="lw-battery-body">
          <div className="lw-battery-fill" style={{ width: `${Math.max(4, pct)}%`, background: fillBg }} />
        </div>
        <div className="lw-battery-cap" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'drain' ? 'is-pressing' : ''}`}
          style={{ background: 'linear-gradient(180deg, #8b5cf6 0%, #6d28d9 100%)', color: '#fff', fontSize: 11 }}
          onClick={() => {
            notifyUserInteract();
            pulse('drain');
            setPct((p) => Math.max(0, p - 25));
          }}
        >
          −25% Toplantı Bitti
        </button>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'charge' ? 'is-pressing' : ''}`}
          style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', fontSize: 11 }}
          onClick={() => {
            notifyUserInteract();
            pulse('charge');
            setPct((p) => Math.min(100, p + 25));
          }}
        >
          <BatteryCharging size={12} aria-hidden="true" /> +25% Kahve Molası
        </button>
      </div>
    </>
  );
}

/* ==================== 34: Günlük Tamamlanan İşler Fişi ==================== */
const EXTRA_TASKS = [
  { label: '04. WEB PAKETİ', time: '18:05' },
  { label: '05. YAYIN KONTROL', time: '18:30' },
];

function Widget34Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [extras, setExtras] = useState(0);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    pulse('add-task');
    setExtras((e) => (e + 1) % (EXTRA_TASKS.length + 1));
  }, [tick, pulse]);

  const rows = [
    { label: '01. SENARYO METNİ', time: '09:45' },
    { label: '02. WIDGET TESTLERİ', time: '13:20' },
    { label: '03. VİDEO KURGU', time: '16:10' },
    ...EXTRA_TASKS.slice(0, extras),
  ];

  return (
    <div style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', color: '#18181b', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div className="lw-row" style={{ borderBottom: '1px dashed rgba(24,24,27,0.22)', paddingBottom: 7 }}>
        <div>
          <div style={{ fontSize: 13.5, fontWeight: 850 }}>GÜN FİŞİ #1221</div>
          <div style={{ fontSize: 9.5, color: '#71717a' }}>TAMAMLANAN İŞLER DÖKÜMÜ</div>
        </div>
        <span style={{ fontSize: 10.5, color: '#52525b' }}>21.12.2026</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {rows.map((r, i) => (
          <div
            key={r.label}
            className={`lw-row ${i >= 3 ? 'lw-pop' : ''}`}
            style={{ fontSize: 11, color: i >= 3 ? '#15803d' : '#18181b', fontWeight: i >= 3 ? 750 : 600 }}
          >
            <span>{r.label}</span>
            <span>✓ {r.time}</span>
          </div>
        ))}
      </div>

      <div className="lw-row" style={{ borderTop: '1px dashed rgba(24,24,27,0.22)', paddingTop: 7 }}>
        <strong key={rows.length} className="lw-pop" style={{ fontSize: 11.5, color: '#15803d' }}>
          TOPLAM: {rows.length} İŞ TAMAM
        </strong>
        <button
          type="button"
          className={`lw-btn ${pressedKey === 'add-task' ? 'is-pressing' : ''}`}
          style={{
            padding: '4px 10px',
            minBlockSize: 27,
            fontSize: 11,
            background: '#18181b',
            color: '#fff',
            borderRadius: 8,
          }}
          onClick={() => {
            notifyUserInteract();
            pulse('add-task');
            setExtras((e) => (e + 1) % (EXTRA_TASKS.length + 1));
          }}
        >
          <Plus size={11} aria-hidden="true" /> İş Ekle
        </button>
      </div>
    </div>
  );
}

/* ==================== 35: Main Quest Odak Sprinti ==================== */
function Widget35Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [blocks, setBlocks] = useState([true, true, true, false]);
  const { pressedKey, pulse } = usePressPulse();

  useEffect(() => {
    if (tick === 0) return;
    const step = tick % 3;
    if (step === 1) {
      pulse('blk-3');
      setBlocks([true, true, true, true]);
    } else if (step === 2) {
      pulse('blk-2');
      setBlocks([true, true, false, false]);
    } else {
      pulse('blk-2');
      setBlocks([true, true, true, false]);
    }
  }, [tick, pulse]);

  const doneCount = blocks.filter(Boolean).length;

  return (
    <>
      <div className="lw-row">
        <div>
          <div className="lw-kicker" style={{ color: '#fbbf24' }}>MAIN QUEST · ODAK SPRİNTİ</div>
          <div style={{ fontSize: 15, fontWeight: 820 }}>Widget Rehberi &amp; Web Yayını</div>
        </div>
        <span
          key={doneCount}
          className="lw-pill lw-pop"
          style={{
            background: doneCount === 4 ? 'rgba(34,197,94,0.22)' : 'rgba(251,191,36,0.18)',
            color: doneCount === 4 ? '#86efac' : '#fde047',
          }}
        >
          {doneCount} / 4 {doneCount === 4 ? 'BİTTİ ✓' : 'blok'}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 7 }}>
        {blocks.map((isDone, idx) => (
          <button
            key={idx}
            type="button"
            className={`lw-btn ${pressedKey === `blk-${idx}` ? 'is-pressing' : ''}`}
            style={{
              padding: '10px 4px',
              background: isDone
                ? 'linear-gradient(180deg, #22c55e 0%, #15803d 100%)'
                : 'linear-gradient(180deg, #f59e0b 0%, #d97706 100%)',
              color: isDone ? '#052e16' : '#1c0f02',
              fontSize: 11.5,
              boxShadow: isDone
                ? '0 5px 14px rgba(34,197,94,0.35)'
                : '0 4px 10px rgba(245,158,11,0.28)',
            }}
            onClick={() => {
              notifyUserInteract();
              pulse(`blk-${idx}`);
              setBlocks((prev) => prev.map((v, i) => (i === idx ? !v : v)));
            }}
          >
            25 dk {isDone ? '✓' : ''}
          </button>
        ))}
      </div>

      <div
        className="lw-row"
        style={{
          padding: '7px 10px',
          borderRadius: 10,
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(251,191,36,0.25)',
          fontSize: 11,
        }}
      >
        <span>
          <strong style={{ color: '#fbbf24' }}>Yan Görev Parkı:</strong> Mail kutusu, kapak revizesi
        </span>
        <Sparkles size={12} color="#fbbf24" aria-hidden="true" />
      </div>
    </>
  );
}

/* ==================== 36: Ana Ekranda Oynanan XOX Oyunu ==================== */
const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWin(b: Array<'' | 'X' | 'O'>): { winner: 'X' | 'O' | null; line: number[] } {
  for (const line of WIN_LINES) {
    const [a, c, d] = line;
    if (b[a] && b[a] === b[c] && b[a] === b[d]) {
      return { winner: b[a] as 'X' | 'O', line };
    }
  }
  return { winner: null, line: [] };
}

const DEMO_START_BOARD: Array<'' | 'X' | 'O'> = ['O', '', 'X', 'O', 'X', '', '', '', 'O'];

function Widget36Inner({ tick, notifyUserInteract }: LiveDemoContext) {
  const [board, setBoard] = useState<Array<'' | 'X' | 'O'>>(DEMO_START_BOARD);
  const [score, setScore] = useState({ you: 3, ai: 2 });
  const { pressedKey, pulse } = usePressPulse();

  const { winner, line } = checkWin(board);

  useEffect(() => {
    if (tick === 0) return;
    if (tick % 2 === 1) {
      pulse('cell-6');
      setBoard(['O', '', 'X', 'O', 'X', '', 'X', '', 'O']);
      setScore({ you: 4, ai: 2 });
    } else {
      pulse('reset');
      setBoard(DEMO_START_BOARD);
      setScore({ you: 3, ai: 2 });
    }
  }, [tick, pulse]);

  const handleMove = (idx: number) => {
    notifyUserInteract();
    if (board[idx] || winner) return;
    pulse(`cell-${idx}`);
    const next = [...board];
    next[idx] = 'X';
    const afterX = checkWin(next);
    if (afterX.winner === 'X') {
      setBoard(next);
      setScore((s) => ({ ...s, you: s.you + 1 }));
      return;
    }
    // Simple local AI counter-move (zero API)
    const empties = next.map((v, i) => (v === '' ? i : -1)).filter((i) => i >= 0);
    if (empties.length > 0) {
      const pick = empties.includes(4) ? 4 : empties[0];
      next[pick] = 'O';
      const afterO = checkWin(next);
      if (afterO.winner === 'O') {
        setScore((s) => ({ ...s, ai: s.ai + 1 }));
      }
    }
    setBoard(next);
  };

  const resetGame = () => {
    notifyUserInteract();
    pulse('reset');
    setBoard(Array(9).fill(''));
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <div className="lw-xox-grid" role="grid" aria-label="XOX Oyun Tahtası">
        {board.map((cell, i) => {
          const isWinCell = line.includes(i);
          return (
            <button
              key={i}
              type="button"
              className={`lw-xox-cell lw-tap-target ${isWinCell ? 'lw-xox-cell--win' : ''} ${
                pressedKey === `cell-${i}` ? 'is-pressing' : ''
              }`}
              aria-label={`Kare ${i + 1}${cell ? `: ${cell}` : ''}`}
              style={{
                color: cell === 'X' ? '#fb7185' : '#38bdf8',
                textShadow:
                  cell === 'X'
                    ? '0 0 12px rgba(251, 113, 133, 0.6)'
                    : cell === 'O'
                      ? '0 0 12px rgba(56, 189, 248, 0.6)'
                      : 'none',
              }}
              onClick={() => handleMove(i)}
            >
              {cell && <span className="lw-pop">{cell}</span>}
            </button>
          );
        })}
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
        <div>
          <span className="lw-pill" style={{ background: 'rgba(251,113,133,0.16)', color: '#fda4af', marginBottom: 4 }}>
            SIFIR KOTA · YEREL
          </span>
          <div style={{ fontSize: 15, fontWeight: 820 }}>XOX Oyunu</div>
          <div
            key={winner ?? 'turn'}
            className="lw-pop"
            style={{ fontSize: 11.5, fontWeight: 700, color: winner === 'X' ? '#4ade80' : '#93c5fd', marginTop: 2 }}
          >
            {winner === 'X'
              ? 'Tebrikler, kazandın!'
              : winner === 'O'
                ? 'AI kazandı!'
                : 'Sıra sende (X)'}
          </div>
        </div>

        <div
          style={{
            padding: '7px 9px',
            borderRadius: 11,
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 9, opacity: 0.65, fontWeight: 700 }}>SKOR TABLOSU</div>
          <div
            key={`${score.you}-${score.ai}`}
            className="lw-pop"
            style={{
              fontSize: 'clamp(13.5px, 3.6vw, 17px)',
              fontWeight: 850,
              marginTop: 1,
              whiteSpace: 'nowrap',
            }}
          >
            Sen <span style={{ color: '#4ade80' }}>{score.you}</span> :{' '}
            <span style={{ color: '#38bdf8' }}>{score.ai}</span> AI
          </div>
        </div>

        <button
          type="button"
          className={`lw-btn ${pressedKey === 'reset' ? 'is-pressing' : ''}`}
          style={{
            width: '100%',
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.16)',
            color: '#fff',
            fontSize: 11,
          }}
          onClick={resetGame}
        >
          <RotateCcw size={11} aria-hidden="true" /> Yeni Oyun
        </button>
      </div>
    </div>
  );
}

export function renderLiveWidgetB(id: number, title: string, prefersReducedMotion: boolean): React.ReactNode {
  switch (id) {
    case 19:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #1b1e26 0%, #0e1015 100%)"
          glowColor="rgba(239, 68, 68, 0.34)"
          glowColor2="rgba(249, 115, 22, 0.22)"
          intervalMs={2100}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget19Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 20:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #132138 0%, #09111f 100%)"
          glowColor="rgba(250, 204, 21, 0.3)"
          glowColor2="rgba(59, 130, 246, 0.24)"
          intervalMs={2200}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget20Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 21:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #122232 0%, #09121c 100%)"
          glowColor="rgba(251, 146, 60, 0.34)"
          glowColor2="rgba(14, 165, 233, 0.22)"
          intervalMs={2200}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget21Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 22:
      return (
        <LiveWidgetShell
          title={title}
          tone="light"
          cardBackground="linear-gradient(160deg, #ffffff 0%, #f8fafc 100%)"
          glowColor="rgba(239, 68, 68, 0.24)"
          glowColor2="rgba(220, 38, 38, 0.14)"
          intervalMs={2100}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget22Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 23:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #133b22 0%, #092113 100%)"
          glowColor="rgba(132, 204, 22, 0.34)"
          glowColor2="rgba(34, 197, 94, 0.24)"
          intervalMs={2200}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget23Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 24:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #0d456d 0%, #072740 100%)"
          glowColor="rgba(56, 189, 248, 0.38)"
          glowColor2="rgba(250, 204, 21, 0.22)"
          intervalMs={2100}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget24Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 25:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #1d2029 0%, #101218 100%)"
          glowColor="rgba(34, 197, 94, 0.28)"
          glowColor2="rgba(239, 68, 68, 0.26)"
          intervalMs={2000}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget25Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 26:
      return (
        <LiveWidgetShell
          title={title}
          tone="light"
          cardBackground="linear-gradient(160deg, #fefae8 0%, #f8efd0 100%)"
          glowColor="rgba(245, 158, 11, 0.26)"
          glowColor2="rgba(34, 197, 94, 0.18)"
          intervalMs={2100}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget26Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 27:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #2b1b11 0%, #170e09 100%)"
          glowColor="rgba(249, 115, 22, 0.34)"
          glowColor2="rgba(250, 204, 21, 0.24)"
          intervalMs={1900}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget27Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 28:
      return (
        <LiveWidgetShell
          title={title}
          tone="light"
          cardBackground="linear-gradient(160deg, #f9f3e7 0%, #efe4d0 100%)"
          glowColor="rgba(245, 158, 11, 0.24)"
          glowColor2="rgba(132, 204, 22, 0.22)"
          intervalMs={2000}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget28Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 29:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #133122 0%, #091a12 100%)"
          glowColor="rgba(34, 197, 94, 0.34)"
          glowColor2="rgba(56, 189, 248, 0.26)"
          intervalMs={2000}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget29Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 30:
      return (
        <LiveWidgetShell
          title={title}
          tone="light"
          cardBackground="linear-gradient(160deg, #fff5f5 0%, #fde7e4 100%)"
          glowColor="rgba(244, 63, 94, 0.24)"
          glowColor2="rgba(251, 146, 60, 0.18)"
          intervalMs={2100}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget30Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 31:
      return (
        <LiveWidgetShell
          title={title}
          tone="light"
          cardBackground="linear-gradient(160deg, #fcf4ea 0%, #f6e4cf 100%)"
          glowColor="rgba(249, 115, 22, 0.28)"
          glowColor2="rgba(194, 65, 12, 0.18)"
          intervalMs={2200}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget31Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 32:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #181a1f 0%, #0b0c0f 100%)"
          glowColor="rgba(250, 204, 21, 0.32)"
          glowColor2="rgba(34, 197, 94, 0.2)"
          intervalMs={2100}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget32Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 33:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #201638 0%, #100b1d 100%)"
          glowColor="rgba(139, 92, 246, 0.38)"
          glowColor2="rgba(250, 204, 21, 0.24)"
          intervalMs={1900}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget33Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 34:
      return (
        <LiveWidgetShell
          title={title}
          tone="light"
          cardBackground="linear-gradient(160deg, #ffffff 0%, #f5f5f3 100%)"
          glowColor="rgba(22, 163, 74, 0.2)"
          glowColor2="rgba(11, 11, 12, 0.1)"
          intervalMs={2000}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget34Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 35:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #141f3d 0%, #0a1021 100%)"
          glowColor="rgba(245, 158, 11, 0.34)"
          glowColor2="rgba(34, 197, 94, 0.24)"
          intervalMs={1900}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget35Inner {...ctx} />}
        </LiveWidgetShell>
      );
    case 36:
      return (
        <LiveWidgetShell
          title={title}
          tone="dark"
          dockTone="dark"
          cardBackground="linear-gradient(155deg, #171d2c 0%, #0c101a 100%)"
          glowColor="rgba(251, 113, 133, 0.36)"
          glowColor2="rgba(56, 189, 248, 0.3)"
          intervalMs={2200}
          prefersReducedMotion={prefersReducedMotion}
        >
          {(ctx) => <Widget36Inner {...ctx} />}
        </LiveWidgetShell>
      );
    default:
      return null;
  }
}
