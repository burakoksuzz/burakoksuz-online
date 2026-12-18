import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SITE_PROFILE } from './siteData';
import './kafa-performans.css';

interface KafaPerformansPageProps {
  onBackHome?: () => void;
}

interface ChoreoRow {
  t: number;
  ifade: string;
  isik: string;
}

const EXPRESSIONS = [
  { id: 'notr', label: 'Nötr' },
  { id: 'gulumseme', label: 'Gülümseme' },
  { id: 'disli_gulumseme', label: 'Dişli gülümseme' },
  { id: 'kahkaha', label: 'Kahkaha' },
  { id: 'kas_oynat', label: 'Kaş oynat' },
  { id: 'dil_cikar', label: 'Dil çıkar' },
  { id: 'goz_kirp_dil', label: 'Göz kırp ve dil' },
  { id: 'opucuk', label: 'Öpücük' },
  { id: 'saskin', label: 'Şaşkın' },
  { id: 'sinsi', label: 'Sinsi' },
  { id: 'burun_kivir', label: 'Burun kıvır' },
  { id: 'dusunceli', label: 'Düşünceli' },
  { id: 'sarki', label: 'Şarkı' },
  { id: 'kizgin', label: 'Kızgın' },
];

const LIGHTS = [
  { id: 'beyaz', label: 'Beyaz', hex: '#080809', text: '#F5F6F8' },
  { id: 'kobalt', label: 'Kobalt', hex: '#0F1FFF', text: '#FFFFFF' },
  { id: 'mor_cyan', label: 'Mor / Cyan', hex: '#7314FF', text: '#FFFFFF' },
  { id: 'magenta_yesil', label: 'Magenta / Yeşil', hex: '#FF0AB3', text: '#FFFFFF' },
  { id: 'turkuaz_pembe', label: 'Turkuaz / Pembe', hex: '#00A6B3', text: '#0B0B0C' },
  { id: 'kirmizi_mor', label: 'Kırmızı / Mor', hex: '#FF080D', text: '#FFFFFF' },
  { id: 'sari', label: 'Sarı', hex: '#FFC70D', text: '#0B0B0C' },
  { id: 'turuncu_mavi', label: 'Turuncu / Mavi', hex: '#0A8C59', text: '#FFFFFF' },
];

const MOUTH_EXPRESSIONS = new Set(['dil_cikar', 'disli_gulumseme', 'kahkaha', 'kizgin']);

const CHOREO_PROMPT = `Aşağıdaki tarifi, kafa_oynat.py adlı Blender betiğinin okuduğu koreografi JSON'una çevir. Sadece JSON ver, açıklama yazma.

Biçim:
{
  "sure": <toplam saniye>,
  "bpm": <şarkının temposu, bilinmiyorsa bu alanı hiç yazma>,
  "ilk_vurus": <seçilen müzik parçasında ilk vuruşun saniyesi, bilinmiyorsa 0>,
  "bolumler": [
    {"t": <başlangıç saniyesi>, "ifade": "<ifade adı>", "isik": "<ışık adı>"}
  ]
}
bpm varsa "t" yerine "olcu" da kullanılabilir (1'den başlar, 4/4 ölçü). O zaman her ifade müzikte bir ölçü başına oturur.

Hazır ifadeler:
notr, gulumseme, disli_gulumseme, kahkaha, kas_oynat (kaşlar sırayla oynar), dil_cikar (dil sallanır, göz kırpar),
goz_kirp_dil, opucuk, saskin, sinsi, burun_kivir, dusunceli, sarki, kizgin (burun kıvırıp diş gösterir)

Hazır ışıklar:
beyaz, kobalt, mor_cyan, magenta_yesil, turkuaz_pembe, kirmizi_mor, sari, turuncu_mavi

Kurallar:
- İlk bölüm her zaman {"t": 0, "ifade": "notr", "isik": "beyaz"} olsun ve en az 1.5 saniye sürsün. Video modeli ilk kareyi yüz fotoğrafıyla eşleştirir.
- Her ifade en az 1.5 saniye sürsün. 20 saniyelik bir videoya 4-6 ifade yeter.
- Ağız ifadelerini (dil_cikar, disli_gulumseme, kahkaha, kizgin) arka arkaya koyma. Araya ağzı kapalı bir ifade (kas_oynat, sinsi, gulumseme) koy, yoksa video modeli ikisini birbirine karıştırabilir.
- Işığı ifadeyle birlikte değiştir. Aynı ışığı arka arkaya iki bölümde kullanma.
- Listede olmayan bir ifade istenirse "ifadeler" anahtarı altında yenisini tanımla:
  "ifadeler": {"yeni_ad": {"ifade": {"<ARKit adı>": 0-1 arası değer, ...}, "kafa": [eğilme, dönme, yatma derece cinsinden, -15 ile 15 arası]}}
  İstersen "alterne": {...} ekle: bölüm içinde her vuruşta bu değerlerle ana ifade arasında gidip gelir (kaş oynatma, dil sallama gibi).
  Gözler kapalı bir ifadeyse "goz_kapali": true yaz.
  ARKit adları: browDownLeft/Right, browInnerUp, browOuterUpLeft/Right, cheekPuff, cheekSquintLeft/Right,
  eyeBlinkLeft/Right, eyeLookDown/In/Out/Up + Left/Right, eyeSquintLeft/Right, eyeWideLeft/Right, jawForward,
  jawLeft, jawRight, jawOpen, mouthClose, mouthDimpleLeft/Right, mouthFrownLeft/Right, mouthFunnel, mouthLeft,
  mouthRight, mouthLowerDownLeft/Right, mouthPressLeft/Right, mouthPucker, mouthRollLower, mouthRollUpper,
  mouthShrugLower, mouthShrugUpper, mouthSmileLeft/Right, mouthStretchLeft/Right, mouthUpperUpLeft/Right,
  noseSneerLeft/Right, tongueOut
- Yeni bir renk istenirse "paletler" altında tanımla:
  "paletler": {"yeni_renk": {"fon": [r, g, b], "sol": [r, g, b], "sag": [r, g, b], "on": 0-1}}
  fon arka plan, sol ve sag yüzün iki yanındaki renkli ışık, on beyaz ön ışığın gücü. Renkler 0-1 arası.

Tarifim:
20 saniye, tempo 104 BPM. Nötr başlasın, sonra dişlerini göstererek gülsün, sonra kaşlarını sırayla oynatsın,
sonra dilini çıkarsın, en sonda kızsın ve gülümseyerek bitirsin. Renkler canlı olsun.`;

const EXAMPLE_JSON = `{
  "sure": 20,
  "bpm": 104,
  "ilk_vurus": 0,
  "bolumler": [
    {"olcu": 1, "ifade": "notr", "isik": "beyaz"},
    {"olcu": 2, "ifade": "disli_gulumseme", "isik": "kobalt"},
    {"olcu": 4, "ifade": "kas_oynat", "isik": "mor_cyan"},
    {"olcu": 5, "ifade": "dil_cikar", "isik": "turkuaz_pembe"},
    {"olcu": 6, "ifade": "sinsi", "isik": "magenta_yesil"},
    {"olcu": 7, "ifade": "kizgin", "isik": "kirmizi_mor"},
    {"olcu": 8, "ifade": "gulumseme", "isik": "sari"}
  ]
}`;

const RIG_CONFIG_JSON = `"rig": {
  "armatur": "HeadRig",
  "kemik": "Face",
  "kafa_kemigi": "head",
  "kadraj": 2.0,
  "kamera": "otomatik",
  "isik": "renkli",
  "gizle": ["Stage_", "Grid"]
}`;

const BLENDER_WIN_CMD = `& "C:\\Program Files\\Blender Foundation\\Blender 5.3\\blender.exe" -b -Y kafa.blend --python kafa_oynat.py -- koreografi.json cikti`;
const BLENDER_MAC_CMD = `/Applications/Blender.app/Contents/MacOS/Blender -b -Y kafa.blend --python kafa_oynat.py -- koreografi.json cikti`;
const BLENDER_FRAMES_CMD = `& "C:\\Program Files\\Blender Foundation\\Blender 5.3\\blender.exe" -b -Y kafa.blend --python kafa_oynat.py -- koreografi.json cikti --kareler 1,60,150,300,450`;

const FACE_PROMPT = `Use the image only as a composition and pose reference: a 3D head, front-facing, centered, head and upper
shoulders, neutral closed-mouth expression, eyes looking straight into the lens. Replace the 3D head with a
photoreal fictional {KİŞİ} in exactly the same pose, framing, head size, eye line and camera distance.
Look: {GÖRÜNÜŞ}.
Photoreal skin with natural pores and creasing, natural human eyes, 85mm lens look, plain dark backdrop,
soft white light from above. Square 1:1, no text, no watermark, no wireframe, no clay, no 3D render look.`;

const FACE_LOOK_EXAMPLE = `long wavy honey-blonde hair, light blue eyes, soft natural makeup, a few light freckles, small gold stud
earrings, white ribbed tank top`;

const VIDEO_PROMPT = `Use @Image1 as the first frame and as the person's identity and entire look.
Treat @Video1 as a motion capture reference only. Copy every facial expression exactly, frame for frame:
eyebrows, eyelids, blinks, eye direction, cheeks, mouth shape, teeth, tongue, jaw and head rotation,
with the same timing, the same intensity and the same order. Do not add, skip, soften or reorder any expression.
Also copy the lighting from @Video1: the background colour and the coloured light on the face change
at exactly the same moments and to the same colours.
Never copy the 3D head itself: no white or clay skin, no wireframe lines, no control dots, no bald scalp,
no grid floor.
1:1, single continuous take, locked camera, same framing as @Image1. Photoreal skin with natural creasing,
real teeth and tongue, natural human eyes, hair moving naturally with the head. No text, no subtitles,
no other people.`;

function buildFfmpegCmd(ss: number): string {
  return `ffmpeg -i rig.mp4 -i ai.mp4 -ss ${ss} -i muzik.mp3 -filter_complex "[0:v]scale=960:960,setsar=1[ust];[1:v]scale=960:960,setsar=1[alt];[ust][alt]vstack=inputs=2,pad=1080:1920:60:0:black[v]" -map "[v]" -map 2:a -shortest -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k final.mp4`;
}

function getLight(id: string) {
  return LIGHTS.find((l) => l.id === id) ?? LIGHTS[0];
}

function getExprLabel(id: string) {
  return EXPRESSIONS.find((e) => e.id === id)?.label ?? id;
}

function CodeBox({
  label,
  code,
  preClassName,
}: {
  label: string;
  code: string;
  preClassName?: string;
}) {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef<HTMLElement | null>(null);

  const handleCopy = () => {
    const selectFallback = () => {
      if (!codeRef.current) return;
      const range = document.createRange();
      range.selectNodeContents(codeRef.current);
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(range);
      }
    };

    const done = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(code).then(done).catch(selectFallback);
    } else {
      selectFallback();
      try {
        if (document.execCommand('copy')) done();
      } catch {
        // selection left active for manual copy
      }
    }
  };

  return (
    <div className="kp-code-block">
      <div className="kp-code-header">
        <span className="kp-code-label">{label}</span>
        <button
          type="button"
          className={`kp-copy-btn${copied ? ' is-copied' : ''}`}
          onClick={handleCopy}
          aria-label={`${label} kopyala`}
        >
          {copied ? 'Kopyalandı' : 'Kopyala'}
        </button>
      </div>
      <pre className={preClassName}>
        <code ref={codeRef}>{code}</code>
      </pre>
    </div>
  );
}

export default function KafaPerformansPage(_props: KafaPerformansPageProps) {
  const [osTab, setOsTab] = useState<'win' | 'mac'>('win');
  const [soundOn, setSoundOn] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [sure, setSure] = useState<number>(20);
  const [bpmStr, setBpmStr] = useState<string>('');
  const [ilkVurus, setIlkVurus] = useState<number>(0);
  const [rows, setRows] = useState<ChoreoRow[]>([
    { t: 0, ifade: 'notr', isik: 'beyaz' },
    { t: 3, ifade: 'disli_gulumseme', isik: 'kobalt' },
    { t: 7, ifade: 'kas_oynat', isik: 'mor_cyan' },
    { t: 11, ifade: 'dil_cikar', isik: 'turkuaz_pembe' },
    { t: 15, ifade: 'gulumseme', isik: 'sari' },
  ]);

  const [ssSec, setSsSec] = useState<number>(0);
  const [scriptOpen, setScriptOpen] = useState(false);
  const [scriptText, setScriptText] = useState<string>('Yükleniyor...');
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Kafa Performans: Blender kuklasını gerçek yüze çevir';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      if (videoRef.current && videoReady) {
        videoRef.current.muted = !next;
        if (next) videoRef.current.play().catch(() => {});
      }
      return next;
    });
  };

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const safeSure = Math.max(1, Number(sure) || 20);
  const parsedBpm = bpmStr.trim() === '' ? null : Number(bpmStr);
  const validBpm = parsedBpm !== null && !Number.isNaN(parsedBpm) && parsedBpm > 0 ? parsedBpm : null;
  const safeIlkVurus = Math.max(0, Number(ilkVurus) || 0);

  const normalizedRows = useMemo(
    () =>
      rows.map((r, i) => ({
        t: i === 0 ? 0 : Math.max(0, Number(r.t) || 0),
        ifade: i === 0 ? 'notr' : r.ifade,
        isik: i === 0 ? 'beyaz' : r.isik,
      })),
    [rows],
  );

  const warnings = useMemo(() => {
    const list: string[] = [];
    if (safeSure > 20) {
      list.push('Toplam süre 20 saniyeyi geçti. Uzadıkça model ifadeleri kaçırmaya başlayabilir.');
    }
    for (let i = 0; i < normalizedRows.length; i++) {
      const cur = normalizedRows[i];
      const nextT = i + 1 < normalizedRows.length ? normalizedRows[i + 1].t : safeSure;
      const dur = nextT - cur.t;
      if (dur < 1.5) {
        list.push(
          `${i + 1}. bölüm (${getExprLabel(cur.ifade)}) 1.5 saniyeden kısa (${Math.max(0, dur).toFixed(1)} sn).`,
        );
      }
      if (i > 0) {
        const prev = normalizedRows[i - 1];
        if (MOUTH_EXPRESSIONS.has(prev.ifade) && MOUTH_EXPRESSIONS.has(cur.ifade)) {
          list.push(
            `${i}. ve ${i + 1}. bölümde iki ağız ifadesi (${getExprLabel(prev.ifade)} ve ${getExprLabel(cur.ifade)}) arka arkaya geldi. Araya ağzı kapalı bir ifade koy.`,
          );
        }
        if (prev.isik === cur.isik) {
          list.push(
            `${i}. ve ${i + 1}. bölümde aynı ışık (${getLight(cur.isik).label}) arka arkaya kullanıldı.`,
          );
        }
      }
    }
    return list;
  }, [normalizedRows, safeSure]);

  const choreoJson = useMemo(() => {
    const lines = ['{', `  "sure": ${safeSure},`];
    if (validBpm !== null) lines.push(`  "bpm": ${validBpm},`);
    lines.push(`  "ilk_vurus": ${safeIlkVurus},`);
    lines.push('  "bolumler": [');
    normalizedRows.forEach((b, idx) => {
      const comma = idx < normalizedRows.length - 1 ? ',' : '';
      lines.push(`    {"t": ${b.t}, "ifade": "${b.ifade}", "isik": "${b.isik}"}${comma}`);
    });
    lines.push('  ]', '}');
    return lines.join('\n');
  }, [normalizedRows, safeSure, validBpm, safeIlkVurus]);

  const handleAddRow = () => {
    const last = rows[rows.length - 1];
    const nextT = Math.min(Math.max(0, safeSure - 1.5), Number((last.t + 2.5).toFixed(1)));
    const nextLight = LIGHTS.find((l) => l.id !== last.isik && l.id !== 'beyaz') ?? LIGHTS[1];
    const nextExpr = MOUTH_EXPRESSIONS.has(last.ifade) ? 'kas_oynat' : 'gulumseme';
    setRows((prev) => [...prev, { t: nextT, ifade: nextExpr, isik: nextLight.id }]);
  };

  const handlePreset20 = () => {
    setSure(20);
    setBpmStr('104');
    setIlkVurus(0);
    setRows([
      { t: 0, ifade: 'notr', isik: 'beyaz' },
      { t: 2.3, ifade: 'disli_gulumseme', isik: 'kobalt' },
      { t: 6.9, ifade: 'kas_oynat', isik: 'mor_cyan' },
      { t: 9.2, ifade: 'dil_cikar', isik: 'turkuaz_pembe' },
      { t: 11.5, ifade: 'sinsi', isik: 'magenta_yesil' },
      { t: 13.8, ifade: 'kizgin', isik: 'kirmizi_mor' },
      { t: 16.2, ifade: 'gulumseme', isik: 'sari' },
    ]);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([choreoJson], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'koreografi.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleToggleScript = () => {
    const nextOpen = !scriptOpen;
    setScriptOpen(nextOpen);
    if (nextOpen && !scriptLoaded) {
      fetch('/downloads/kafa-performans/kafa_oynat.py')
        .then((r) => r.text())
        .then((txt) => {
          setScriptText(txt);
          setScriptLoaded(true);
        })
        .catch(() => {
          setScriptText('Dosya yüklenemedi. Betiği indir düğmesini kullanabilirsin.');
        });
    }
  };

  const dynamicFfmpegCmd = buildFfmpegCmd(Math.max(0, Number(ssSec) || 0));

  return (
    <div className="kp-root">
      <main className="kp-container">
        {/* 1. GİRİŞ */}
        <section className="kp-section" aria-labelledby="kp-hero-heading">
          <h1 id="kp-hero-heading" className="kp-h1">
            Kafayı sen oynat, yüzü yapay zekâ
          </h1>
          <p className="kp-lead">
            Üstte Blender'da müziğe göre mimik yapan 3B kafa, altta aynı ifadeleri aynı saniyede yapan gerçekçi bir insan yüzü. Blender bilmen gerekmiyor: animasyonu yazıyla tarif ediyorsun, betik arka planda videoyu kendisi çıkarıyor.
          </p>
          <div className="kp-actions">
            <button type="button" className="kp-btn kp-btn-primary" onClick={() => scrollToId('kp-koreografi')}>
              Koreografi oluştur
            </button>
            <button type="button" className="kp-btn kp-btn-secondary" onClick={() => scrollToId('kp-indirme')}>
              Dosyaları indir
            </button>
          </div>

          <div className="kp-video-wrap">
            <div
              className="kp-video-frame"
              role="button"
              tabIndex={0}
              aria-label="Örnek video sesi aç veya kapat"
              onClick={toggleSound}
              onKeyDown={(e) => {
                if (e.key === 'Enter') toggleSound();
                if (e.key === ' ') e.preventDefault();
              }}
              onKeyUp={(e) => {
                if (e.key === ' ') toggleSound();
              }}
            >
              <video
                ref={videoRef}
                autoPlay
                muted={!soundOn}
                loop
                playsInline
                preload="metadata"
                hidden={!videoReady}
                onLoadedData={() => setVideoReady(true)}
              >
                <source src="/video/kafa-performans.mp4" type="video/mp4" />
              </video>
              {!videoReady && (
                <div className="kp-video-placeholder">
                  <div className="kp-video-badge-row">
                    <span className="kp-video-tag">9:16 Örnek Video</span>
                    <span className="kp-video-tag">Otomatik döngü</span>
                  </div>
                  <div className="kp-video-split">
                    <div className="kp-video-half">
                      <span className="kp-video-half-label">Üst kare</span>
                      <span className="kp-video-half-text">Blender 3B kafa rig'i</span>
                    </div>
                    <div className="kp-video-half">
                      <span className="kp-video-half-label">Alt kare</span>
                      <span className="kp-video-half-text">Yapay zekâ gerçekçi yüz</span>
                    </div>
                  </div>
                  <span className="kp-video-tag" style={{ alignSelf: 'flex-start' }}>
                    Dokununca ses açılır
                  </span>
                </div>
              )}
              <button
                type="button"
                className="kp-sound-toggle"
                aria-pressed={soundOn}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSound();
                }}
              >
                {soundOn ? 'Ses açık' : 'Ses kapalı'}
              </button>
            </div>
            <p className="kp-video-caption">Sessiz döngüde oynar. Sesi açmak için videoya dokun.</p>
          </div>
        </section>

        {/* 2. NASIL ÇALIŞIYOR */}
        <section className="kp-section" aria-labelledby="kp-nasil-heading">
          <h2 id="kp-nasil-heading" className="kp-h2">Nasıl çalışıyor?</h2>
          <p className="kp-p">
            Video modeline sadece yazıyla "gülsün, sonra kaşını kaldırsın, sonra dilini çıkarsın" dersen zamanlamayı model seçer. İfadeler müziğe oturmaz, sırası karışır, bazılarını hiç yapmaz. Bu yöntemde sıra şöyle işler:
          </p>
          <div className="kp-steps-3">
            <article className="kp-card">
              <span className="kp-step-num">1</span>
              <h3 className="kp-card-title">Blender'da kuklayı oynat</h3>
              <p className="kp-card-text">Hangi ifade hangi saniyede, ışık ne zaman hangi renge dönecek, hepsini sen belirlersin.</p>
            </article>
            <article className="kp-card">
              <span className="kp-step-num">2</span>
              <h3 className="kp-card-title">Yüz fotoğrafını üret</h3>
              <p className="kp-card-text">Kuklanın ilk karesini poz referansı olarak verip kurgusal karakterin portresini çıkarırsın.</p>
            </article>
            <article className="kp-card">
              <span className="kp-step-num">3</span>
              <h3 className="kp-card-title">Video modeli kuklayı gerçek yüze çevirsin</h3>
              <p className="kp-card-text">Zamanlama, ifadeler ve ışık Blender'dan gelir; modelin işi sadece yüzü gerçekçi yapmak.</p>
            </article>
          </div>
          <div className="kp-director">Yönetmen sensin, yapay zekâ oyuncu.</div>
        </section>

        {/* 3. NELER LAZIM */}
        <section className="kp-section" aria-labelledby="kp-lazim-heading">
          <h2 id="kp-lazim-heading" className="kp-h2">Neler lazım?</h2>
          <ul className="kp-req-list" role="list">
            <li className="kp-req-item">
              <div className="kp-req-head">
                <span className="kp-req-name">Blender</span>
                <span className="kp-req-note">Ücretsiz, blender.org</span>
              </div>
              <span className="kp-req-why">Kuklayı oynatıp videosunu almak için. Arayüzünü açman gerekmiyor. Betik Blender 5.3 ile denendi.</span>
            </li>
            <li className="kp-req-item">
              <div className="kp-req-head">
                <span className="kp-req-name">ARKit uyumlu bir kafa rig'i (.blend)</span>
                <span className="kp-req-note">Oynatılacak kukla</span>
              </div>
              <span className="kp-req-why">Dişli ve dilli hazır kafa dosyası bu sayfada hazır duruyor.</span>
              <button type="button" className="kp-inline-jump" onClick={() => scrollToId('kp-indirme')}>
                Hazır rig'i aşağıdan indir
              </button>
            </li>
            <li className="kp-req-item">
              <div className="kp-req-head">
                <span className="kp-req-name">kafa_oynat.py</span>
                <span className="kp-req-note">Python betiği</span>
              </div>
              <span className="kp-req-why">Blender'ı arka planda çalıştırıp animasyonu kuran betik. Aşağıdaki indirme alanında hazır.</span>
            </li>
            <li className="kp-req-item">
              <div className="kp-req-head">
                <span className="kp-req-name">Bir yapay zekâ sohbet aracı</span>
                <span className="kp-req-note">ChatGPT, Claude, Gemini fark etmez</span>
              </div>
              <span className="kp-req-why">Tarifini koreografi dosyasına çevirmek için. İstersen aşağıdaki araçla doğrudan kendin de kurabilirsin.</span>
            </li>
            <li className="kp-req-item">
              <div className="kp-req-head">
                <span className="kp-req-name">Görsel üretim modeli</span>
                <span className="kp-req-note">Fotoğraf düzenleme destekli</span>
              </div>
              <span className="kp-req-why">Karakterin yüz fotoğrafı için. Fotoğraf düzenleme yapabilen herhangi bir model olur.</span>
            </li>
            <li className="kp-req-item">
              <div className="kp-req-head">
                <span className="kp-req-name">Reference to Video modeli</span>
                <span className="kp-req-note">Meta Muse Video 2 ile denendi</span>
              </div>
              <span className="kp-req-why">Kuklayı gerçek yüze çevirmek için. Hareket referansı alan başka modeller de denenebilir.</span>
            </li>
            <li className="kp-req-item">
              <div className="kp-req-head">
                <span className="kp-req-name">Telifsiz bir müzik</span>
                <span className="kp-req-note">BPM bilmen işi kolaylaştırır</span>
              </div>
              <span className="kp-req-why">Videonun temposu için kendi ürettiğin ya da kullanım izni olan bir parça.</span>
            </li>
            <li className="kp-req-item">
              <div className="kp-req-head">
                <span className="kp-req-name">FFmpeg ya da CapCut</span>
                <span className="kp-req-note">İkisi de ücretsiz</span>
              </div>
              <span className="kp-req-why">İki videoyu üst üste koyup müziği eklemek için.</span>
            </li>
          </ul>
        </section>

        {/* 4. ADIM ADIM REHBER */}
        <section className="kp-section" aria-labelledby="kp-adimlar-heading">
          <h2 id="kp-adimlar-heading" className="kp-h2">Adım adım rehber</h2>
          <div className="kp-accordion">
            <details className="kp-acc-item" open>
              <summary>
                <span className="kp-step-tag">Adım 1</span>
                <span>Koreografiyi yazıyla tarif et</span>
              </summary>
              <div className="kp-acc-body">
                <p className="kp-p">
                  Koreografi, hangi saniyede hangi ifadenin ve hangi ışığın olacağını söyleyen küçük bir JSON dosyası. Elle yazmana gerek yok. Aşağıdaki promptu bir yapay zekâ sohbet aracına yapıştır, en alttaki "Tarifim" kısmını kendi isteğinle değiştir. Çıkan JSON'u <code>koreografi.json</code> adıyla kaydet.
                </p>
                <h3 className="kp-h3">Koreografi promptu</h3>
                <CodeBox label="Prompt" code={CHOREO_PROMPT} />
                <h3 className="kp-h3">Örnek çıktı</h3>
                <CodeBox label="koreografi.json" code={EXAMPLE_JSON} />
                <h3 className="kp-h3">Betiğin kendiliğinden eklediği hareketler</h3>
                <ul>
                  <li>2-4 saniyede bir göz kırpma (gözleri kapalı ifadelerde yapılmaz)</li>
                  <li><code>bpm</code> verdiysen her vuruşta hafif baş sallama</li>
                  <li>İfade geçişlerinde yumuşak geçiş, ışıkta ise vuruşa denk gelen keskin renk değişimi</li>
                  <li><code>alterne</code> tanımlı ifadelerde vuruştan vuruşa gidip gelme (kaş oynatma, dil sallama)</li>
                </ul>
                <h3 className="kp-h3">Rig'e özel ayarlar (gerekirse)</h3>
                <p className="kp-p">Çoğu rig'de gerekmez. Betik rig'i bulamazsa ya da kadraj kötü çıkarsa koreografiye bir <code>rig</code> anahtarı ekle:</p>
                <CodeBox label="rig bloğu" code={RIG_CONFIG_JSON} />
                <div className="kp-table-wrap">
                  <table className="kp-table">
                    <thead>
                      <tr>
                        <th scope="col">Anahtar</th>
                        <th scope="col">Ne işe yarar</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td><code>armatur</code>, <code>kemik</code></td><td>Sahnede birden çok kafa varsa hangisinin oynatılacağı. İfadeler bir kemikteyse o kemiğin adı.</td></tr>
                      <tr><td><code>kafa_kemigi</code></td><td>Kafayı çeviren kemik. Verilmezse adında "head" geçen kemik aranır.</td></tr>
                      <tr><td><code>kadraj</code></td><td>Kafa boyunun kaç katı görünsün. 2.0 baş ve omuz, 1.5 daha yakın.</td></tr>
                      <tr><td><code>kamera</code></td><td><code>otomatik</code> betik önden yakın plan kurar, <code>sahne</code> dosyadaki kendi kameranı kullanır.</td></tr>
                      <tr><td><code>isik</code></td><td><code>renkli</code> betik kendi fonunu ve renkli ışıklarını kurar, <code>sahne</code> dosyadaki ışıklara dokunmaz.</td></tr>
                      <tr><td><code>gizle</code></td><td>Adı bu kelimelerle başlayan nesneler render'da görünmez.</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </details>

            <details className="kp-acc-item">
              <summary>
                <span className="kp-step-tag">Adım 2</span>
                <span>Blender videosunu tek komutla al</span>
              </summary>
              <div className="kp-acc-body">
                <p className="kp-p">
                  <code>kafa.blend</code> (rig dosyan), <code>kafa_oynat.py</code> ve <code>koreografi.json</code> aynı klasörde olsun. O klasörde bir terminal aç.
                </p>
                <div className="kp-tabs-bar" role="tablist" aria-label="İşletim sistemi seçimi">
                  <button
                    type="button"
                    className="kp-tab-btn"
                    role="tab"
                    aria-selected={osTab === 'win'}
                    onClick={() => setOsTab('win')}
                  >
                    Windows (PowerShell)
                  </button>
                  <button
                    type="button"
                    className="kp-tab-btn"
                    role="tab"
                    aria-selected={osTab === 'mac'}
                    onClick={() => setOsTab('mac')}
                  >
                    macOS (Terminal)
                  </button>
                </div>
                {osTab === 'win' ? (
                  <CodeBox label="Windows (PowerShell)" code={BLENDER_WIN_CMD} />
                ) : (
                  <CodeBox label="macOS (Terminal)" code={BLENDER_MAC_CMD} />
                )}
                <p className="kp-p">Blender sürüm numarası sende farklıysa yolu ona göre düzelt.</p>
                <ul>
                  <li><code>-b</code>: Blender pencere açmadan arka planda çalışır.</li>
                  <li><code>-Y</code>: İndirdiğin <code>.blend</code> dosyasının içindeki gömülü betikler çalışmaz, güvenlik için açık tut. Yüz hiç oynamıyorsa rig'in driver'ları betiğe muhtaç olabilir. O zaman ve sadece dosyaya güveniyorsan <code>-Y</code>'yi kaldır.</li>
                </ul>
                <h3 className="kp-h3">Önce birkaç kareye bak</h3>
                <p className="kp-p">Tam render dakikalar sürer. Önce şu komutla 5 kareyi resim olarak al, ifadeler ve kadraj doğru mu kontrol et:</p>
                <CodeBox label="Kontrol kareleri (PowerShell)" code={BLENDER_FRAMES_CMD} />
                <p className="kp-p">Kare numarası = saniye x 24 + 1. Örneğin 6. saniye 145. kare.</p>
                <h3 className="kp-h3">cikti klasöründe oluşan dosyalar</h3>
                <div className="kp-table-wrap">
                  <table className="kp-table">
                    <thead>
                      <tr>
                        <th scope="col">Dosya</th>
                        <th scope="col">Ne için</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td><code>rig_ilk_kare.png</code></td><td>Adım 3'te yüz fotoğrafını üretirken kullanacaksın</td></tr>
                      <tr><td><code>rig.mp4</code></td><td>Adım 4'te video modeline vereceğin hareket videosu. 720x720, 24 fps, sessiz.</td></tr>
                      <tr><td><code>sahne.blend</code></td><td>Oluşan sahne. Merak edersen Blender'da açıp bakabilirsin, şart değil.</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="kp-p">
                  Hızlı bir deneme için komutun sonuna <code>--onizleme</code> ekle: yarı çözünürlükte çabuk çıkar. Video modeline göndereceğin son sürümü <code>--onizleme</code> olmadan al.
                </p>
              </div>
            </details>

            <details className="kp-acc-item">
              <summary>
                <span className="kp-step-tag">Adım 3</span>
                <span>Karakterin yüz fotoğrafını üret</span>
              </summary>
              <div className="kp-acc-body">
                <p className="kp-p">
                  Video modeli iki şey ister: hareket (Blender videosu) ve kimlik (yüz fotoğrafı). Yüz fotoğrafının duruşu kuklanın ilk karesiyle aynı olmalı. Bu yüzden <code>rig_ilk_kare.png</code> dosyasını, fotoğraf düzenleyebilen bir görsel modele ver ve şu promptu kullan:
                </p>
                <CodeBox label="Yüz fotoğrafı promptu" code={FACE_PROMPT} />
                <p className="kp-p">
                  <code>{'{KİŞİ}'}</code> yerine <code>woman</code>, <code>man</code>, <code>elderly man</code> gibi; <code>{'{GÖRÜNÜŞ}'}</code> yerine saç, göz, ten, kıyafet tarifini yaz. Örnek:
                </p>
                <CodeBox label="Örnek görünüş" code={FACE_LOOK_EXAMPLE} />
                <p className="kp-p">
                  İki üç seçenek üret, en doğal olanı seç. <strong>Karakter kurgusal olsun.</strong> Gerçek bir kişinin (ünlü, tanıdık, kendin dahil) fotoğrafını kullanma.
                </p>
              </div>
            </details>

            <details className="kp-acc-item">
              <summary>
                <span className="kp-step-tag">Adım 4</span>
                <span>Video modeline gönder</span>
              </summary>
              <div className="kp-acc-body">
                <p className="kp-p">Reference to Video modeline iki girdi ver:</p>
                <ul>
                  <li><strong>Görsel 1 (<code>@Image1</code>):</strong> Adım 3'teki yüz fotoğrafı</li>
                  <li><strong>Video 1 (<code>@Video1</code>):</strong> Adım 2'deki <code>rig.mp4</code></li>
                </ul>
                <div className="kp-table-wrap">
                  <table className="kp-table">
                    <thead>
                      <tr>
                        <th scope="col">Ayar</th>
                        <th scope="col">Değer</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>En boy oranı</td><td>1:1</td></tr>
                      <tr><td>Çözünürlük</td><td>720p</td></tr>
                      <tr><td>Süre</td><td>Blender videosunun süresiyle aynı</td></tr>
                      <tr><td>Ses</td><td>Kapalı. Müziği son adımda kendin ekleyeceksin.</td></tr>
                    </tbody>
                  </table>
                </div>
                <h3 className="kp-h3">Ana prompt (kopyala, yapıştır)</h3>
                <CodeBox label="Reference to Video promptu" code={VIDEO_PROMPT} />
                <p className="kp-p">
                  Modelin kullandığı adlar farklı olabilir. Bazı modeller <code>@Image1</code> yerine <code>Image 1</code>, <code>@Video1</code> yerine <code>Video 1</code> ya da "reference video" der. Promptu modelin kendi adlandırmasına göre düzelt.
                </p>
                <div className="kp-note-box">
                  <strong>Video modelleri saniye başına ücretlidir ve çoğu, girdi videonun saniyesini de sayar.</strong> İlk denemeyi 5-8 saniyelik kısa bir koreografiyle yap, sonuç hoşuna giderse tam süreyi üret.
                </div>
              </div>
            </details>

            <details className="kp-acc-item">
              <summary>
                <span className="kp-step-tag">Adım 5</span>
                <span>Üst üste koy, müziği ekle</span>
              </summary>
              <div className="kp-acc-body">
                <p className="kp-p">
                  Üstte Blender kafası, altta gerçek yüz, arkada müzik. Dikey (9:16) video için FFmpeg komutu:
                </p>
                <CodeBox label="FFmpeg" code={buildFfmpegCmd(0)} />
                <ul>
                  <li><code>ai.mp4</code>: video modelinden inen dosya.</li>
                  <li><code>-ss 0</code>: müziğin kaçıncı saniyesinden başlayacağı. Koreografiyi şarkının 45. saniyesinden itibaren kurduysan <code>-ss 45</code> yaz.</li>
                </ul>
                <p className="kp-p">
                  FFmpeg kullanmak istemiyorsan CapCut'ta dikey bir proje aç. İki videoyu üst üste yerleştir, müziği ekle, ikisini de 0. saniyeden başlat.
                </p>
              </div>
            </details>
          </div>
        </section>

        {/* 5. KOREOGRAFİ OLUŞTURUCU */}
        <section id="kp-koreografi" className="kp-section" aria-labelledby="kp-koreografi-heading">
          <h2 id="kp-koreografi-heading" className="kp-h2">Koreografi oluşturucu</h2>
          <p className="kp-p">
            Hangi saniyede hangi ifade ve ışık olacağını aşağıdan seç. JSON anında oluşur, tarayıcında çalışır, hesap gerekmez.
          </p>
          <div className="kp-tool-box">
            <div className="kp-tool-top">
              <strong>Zamanlama ayarları</strong>
              <button type="button" className="kp-btn kp-btn-secondary kp-btn-sm" onClick={handlePreset20}>
                Örnek 20 saniye
              </button>
            </div>

            <div className="kp-form-grid">
              <div className="kp-field">
                <label htmlFor="kp-sure">Toplam süre (saniye)</label>
                <input
                  id="kp-sure"
                  type="number"
                  min={2}
                  max={60}
                  step={0.5}
                  value={sure}
                  onChange={(e) => setSure(Number(e.target.value))}
                />
              </div>
              <div className="kp-field">
                <label htmlFor="kp-bpm">BPM (isteğe bağlı)</label>
                <input
                  id="kp-bpm"
                  type="number"
                  min={40}
                  max={240}
                  step={1}
                  placeholder="Örn. 104"
                  value={bpmStr}
                  onChange={(e) => setBpmStr(e.target.value)}
                />
              </div>
              <div className="kp-field">
                <label htmlFor="kp-ilk-vurus">İlk vuruş saniyesi</label>
                <input
                  id="kp-ilk-vurus"
                  type="number"
                  min={0}
                  max={30}
                  step={0.1}
                  value={ilkVurus}
                  onChange={(e) => setIlkVurus(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="kp-rows-list" aria-label="Koreografi bölümleri">
              {rows.map((row, idx) => {
                const isFirst = idx === 0;
                const light = getLight(isFirst ? 'beyaz' : row.isik);
                return (
                  <div key={idx} className="kp-choreo-row">
                    <div className="kp-field">
                      <label htmlFor={`kp-t-${idx}`}>Saniye</label>
                      <input
                        id={`kp-t-${idx}`}
                        type="number"
                        min={0}
                        step={0.1}
                        disabled={isFirst}
                        value={isFirst ? 0 : row.t}
                        onChange={(e) => {
                          const val = Number(e.target.value) || 0;
                          setRows((prev) => prev.map((item, i) => (i === idx ? { ...item, t: val } : item)));
                        }}
                      />
                    </div>
                    <div className="kp-field">
                      <label htmlFor={`kp-expr-${idx}`}>İfade</label>
                      <select
                        id={`kp-expr-${idx}`}
                        disabled={isFirst}
                        value={isFirst ? 'notr' : row.ifade}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRows((prev) => prev.map((item, i) => (i === idx ? { ...item, ifade: val } : item)));
                        }}
                      >
                        {EXPRESSIONS.map((ex) => (
                          <option key={ex.id} value={ex.id}>
                            {ex.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="kp-field">
                      <label htmlFor={`kp-light-${idx}`}>Işık</label>
                      <div className="kp-light-wrap">
                        <span
                          className="kp-swatch"
                          style={{ backgroundColor: light.hex }}
                          aria-hidden="true"
                        />
                        <select
                          id={`kp-light-${idx}`}
                          disabled={isFirst}
                          value={isFirst ? 'beyaz' : row.isik}
                          onChange={(e) => {
                            const val = e.target.value;
                            setRows((prev) => prev.map((item, i) => (i === idx ? { ...item, isik: val } : item)));
                          }}
                        >
                          {LIGHTS.map((lt) => (
                            <option key={lt.id} value={lt.id}>
                              {lt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="kp-del-btn"
                      disabled={isFirst}
                      aria-label={`${idx + 1}. bölümü sil`}
                      onClick={() => {
                        if (isFirst) return;
                        setRows((prev) => prev.filter((_, i) => i !== idx));
                      }}
                    >
                      Sil
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="kp-actions" style={{ marginTop: 14 }}>
              <button type="button" className="kp-btn kp-btn-primary kp-btn-sm" onClick={handleAddRow}>
                Bölüm ekle
              </button>
            </div>

            {warnings.length > 0 && (
              <div className="kp-warnings" role="status" aria-live="polite">
                <p className="kp-warnings-title">Dikkat edilmesi gerekenler</p>
                <ul>
                  {warnings.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="kp-timeline-wrap">
              <div className="kp-timeline-head">
                <span>Saniye çizelgesi</span>
                <span>0 sn / {safeSure} sn</span>
              </div>
              <div className="kp-timeline-bar" aria-label="Işık renkli saniye çizelgesi">
                {normalizedRows.map((item, idx) => {
                  const start = Math.min(safeSure, Math.max(0, item.t));
                  const end =
                    idx + 1 < normalizedRows.length
                      ? Math.min(safeSure, Math.max(start, normalizedRows[idx + 1].t))
                      : safeSure;
                  const dur = Math.max(0.1, end - start);
                  const pct = (dur / safeSure) * 100;
                  const light = getLight(item.isik);
                  return (
                    <div
                      key={idx}
                      className="kp-timeline-seg"
                      style={{ width: `${pct}%`, backgroundColor: light.hex, color: light.text }}
                      title={`${start}sn - ${end}sn: ${getExprLabel(item.ifade)} (${light.label})`}
                    >
                      {pct >= 12 ? getExprLabel(item.ifade) : ''}
                    </div>
                  );
                })}
              </div>
              <div className="kp-timeline-legend">
                {normalizedRows.map((item, idx) => {
                  const light = getLight(item.isik);
                  return (
                    <span key={idx} className="kp-legend-item">
                      <span className="kp-legend-dot" style={{ backgroundColor: light.hex }} />
                      {item.t}sn {getExprLabel(item.ifade)}
                    </span>
                  );
                })}
              </div>
            </div>

            <CodeBox label="koreografi.json" code={choreoJson} />

            <div className="kp-actions" style={{ marginTop: 12 }}>
              <button type="button" className="kp-btn kp-btn-primary" onClick={handleDownloadJson}>
                koreografi.json olarak indir
              </button>
            </div>
          </div>
        </section>

        {/* 6. İNDİRME ALANI */}
        <section id="kp-indirme" className="kp-section" aria-labelledby="kp-indirme-heading">
          <h2 id="kp-indirme-heading" className="kp-h2">Gerekli dosyalar</h2>
          <div className="kp-dl-grid">
            <article className="kp-dl-card">
              <div>
                <span className="kp-dl-meta">17 MB · .blend</span>
                <h3 className="kp-card-title" style={{ marginTop: 0 }}>Hazır Blender rig'i</h3>
                <p className="kp-card-text">
                  ARKit uyumlu, dişli ve dilli 3B kafa. Rehberdeki komutlar bu dosyayla doğrudan çalışır.
                </p>
                <p className="kp-dl-credit">Rig: [YAPIMCI ADI VE LİNKİ]</p>
              </div>
              <div className="kp-dl-actions">
                <a
                  className="kp-btn kp-btn-primary"
                  href="/downloads/kafa-performans/kafa.blend"
                  download="kafa.blend"
                >
                  kafa.blend indir (17 MB)
                </a>
              </div>
            </article>

            <article className="kp-dl-card">
              <div>
                <span className="kp-dl-meta">29 KB · Python (UTF-8)</span>
                <h3 className="kp-card-title" style={{ marginTop: 0 }}>kafa_oynat.py</h3>
                <p className="kp-card-text">
                  Blender'ı arka planda çalıştırıp koreografiye göre animasyonu ve ışıkları kuran betik.
                </p>
              </div>
              <div className="kp-dl-actions">
                <a
                  className="kp-btn kp-btn-primary"
                  href="/downloads/kafa-performans/kafa_oynat.py"
                  download="kafa_oynat.py"
                >
                  Betiği indir
                </a>
                <button
                  type="button"
                  className="kp-btn kp-btn-secondary"
                  aria-expanded={scriptOpen}
                  onClick={handleToggleScript}
                >
                  {scriptOpen ? 'Kodu gizle' : 'Kodu göster'}
                </button>
              </div>
            </article>
          </div>

          {scriptOpen && (
            <div style={{ marginTop: 14 }}>
              <CodeBox label="kafa_oynat.py" code={scriptText} preClassName="kp-script-pre" />
            </div>
          )}
        </section>

        {/* 7. BİRLEŞTİRME KOMUTU OLUŞTURUCU */}
        <section id="kp-birlestirme" className="kp-section" aria-labelledby="kp-birlestirme-heading">
          <h2 id="kp-birlestirme-heading" className="kp-h2">Birleştirme komutu oluşturucu</h2>
          <div className="kp-merge-grid">
            <div className="kp-tool-box">
              <div className="kp-field kp-ss-field">
                <label htmlFor="kp-ss">Müzik kaçıncı saniyeden başlasın?</label>
                <input
                  id="kp-ss"
                  type="number"
                  min={0}
                  step={0.5}
                  value={ssSec}
                  onChange={(e) => setSsSec(Number(e.target.value))}
                />
              </div>
              <CodeBox label="FFmpeg 9:16 birleştirme komutu" code={dynamicFfmpegCmd} />
            </div>
            <div className="kp-card">
              <h3 className="kp-card-title" style={{ marginTop: 0 }}>CapCut alternatifi</h3>
              <p className="kp-card-text">
                Terminal kullanmak istemiyorsan CapCut'ta 9:16 dikey bir proje aç. Üste <code>rig.mp4</code>, alta <code>ai.mp4</code> videosunu yerleştir. Müziği seçtiğin saniyeden kesip ekle ve iki videoyu da 0. saniyeden başlat.
              </p>
            </div>
          </div>
        </section>

        {/* 8. DAHA İYİ SONUÇ VE SORUNLAR */}
        <section className="kp-section" aria-labelledby="kp-ipuclari-heading">
          <h2 id="kp-ipuclari-heading" className="kp-h2">Daha iyi sonuç için</h2>
          <ul className="kp-tips-list" role="list">
            <li><strong>İfadeleri abart.</strong> Kuklada hafif duran bir gülümseme gerçek yüzde neredeyse görünmez. Hazır ifadeler bu yüzden güçlü ayarlı.</li>
            <li><strong>Işığı sade ve doygun tut.</strong> Video modeli renkleri bazen kendi yorumlar. Tek renk fon ve iki yanda net renkler en iyi aktarılır.</li>
            <li><strong>Ağız ifadelerini ayır.</strong> Dil çıkarma hemen ardından dişli kızgınlık gelirse model ikisini tek ifadede birleştirebilir.</li>
            <li><strong>İlk saniyeyi nötr ve beyaz ışıkta tut.</strong> Model ilk kareyi yüz fotoğrafıyla eşleştirir. Kukla da o anda düz bakıyorsa geçiş temiz olur.</li>
            <li><strong>20 saniyeyi geçme.</strong> Uzadıkça model ifadeleri kaçırmaya başlar, maliyet de artar.</li>
            <li><strong>Önce önizleme kareleri, sonra tam render.</strong> Yanlış koreografiyle 20 dakikalık render beklemek yerine 5 kareye bakmak bir dakika sürer.</li>
          </ul>

          <h2 id="kp-sorunlar-heading" className="kp-h2">Sık karşılaşılan sorunlar</h2>
          <div className="kp-accordion">
            <details className="kp-acc-item">
              <summary>"ARKit adlı ifade kanalı bulunamadı"</summary>
              <div className="kp-acc-body">
                <p className="kp-p">Rig'in ifadeleri ARKit adlı değil. Başka bir rig seç ya da sayfadaki hazır <code>kafa.blend</code> dosyasını kullan.</p>
              </div>
            </details>
            <details className="kp-acc-item">
              <summary>Yüz hiç oynamıyor</summary>
              <div className="kp-acc-body">
                <p className="kp-p">Rig'in driver'ları gömülü betiğe ihtiyaç duyuyor olabilir. Dosyaya güveniyorsan komuttan <code>-Y</code>'yi kaldır.</p>
              </div>
            </details>
            <details className="kp-acc-item">
              <summary>Kadrajda yanlış kafa var</summary>
              <div className="kp-acc-body">
                <p className="kp-p">Sahnede birden çok kafa var. <code>rig</code> ayarına <code>armatur</code> yaz.</p>
              </div>
            </details>
            <details className="kp-acc-item">
              <summary>Kafa kadrajda çok küçük ya da kesik</summary>
              <div className="kp-acc-body">
                <p className="kp-p"><code>kadraj</code> değerini değiştir ya da <code>"kamera": "sahne"</code> ile kendi kameranı kullan.</p>
              </div>
            </details>
            <details className="kp-acc-item">
              <summary>Arka planda istemediğin nesneler var</summary>
              <div className="kp-acc-body">
                <p className="kp-p">Adlarını <code>gizle</code> listesine ekle.</p>
              </div>
            </details>
            <details className="kp-acc-item">
              <summary>Gerçek yüz ifadeleri kaçırıyor</summary>
              <div className="kp-acc-body">
                <p className="kp-p">İfadeleri uzat (en az 1.5 sn), değerleri yükselt, ağız ifadelerini ayır.</p>
              </div>
            </details>
            <details className="kp-acc-item">
              <summary>Gerçek yüzde renkler farklı</summary>
              <div className="kp-acc-body">
                <p className="kp-p">Daha doygun, birbirinden çok farklı renkler seç.</p>
              </div>
            </details>
          </div>
        </section>

        {/* 9. KURALLAR */}
        <section className="kp-section" aria-labelledby="kp-kurallar-heading">
          <h2 id="kp-kurallar-heading" className="kp-h2">Kurallar</h2>
          <div className="kp-rules-box">
            <ul>
              <li><strong>Yüz kurgusal olsun.</strong> Gerçek bir kişinin yüzünü izni olmadan kullanmak hem platform kurallarına hem kişilik haklarına aykırı.</li>
              <li><strong>Yapay zekâ etiketini aç.</strong> Instagram'da "Yapay zekâ ile oluşturuldu" etiketini, TikTok'ta "Yapay zekâ ile üretilen içerik" anahtarını aç.</li>
              <li><strong>Rig'in lisansına uy.</strong> Paylaşan kişi kredi istiyorsa açıklamada adını geç.</li>
              <li><strong>Müzik telifsiz olsun.</strong> Ya kendi ürettiğin ya da kullanım izni olan bir parça.</li>
            </ul>
          </div>
        </section>

        {/* 10. ALT BİLGİ */}
        <footer className="kp-footer">
          <p className="kp-footer-note">Bu formatın yenileri için takipte kal.</p>
          <a
            className="kp-btn kp-btn-secondary kp-btn-sm"
            href={SITE_PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram ({SITE_PROFILE.instagramHandle})
          </a>
        </footer>
      </main>
    </div>
  );
}
