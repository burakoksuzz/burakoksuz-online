import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Box, Check, Copy, Download, Volume2, VolumeX } from 'lucide-react';
import { SITE_PROFILE } from './siteData';
import './kafa-performans.css';

interface KafaPerformansPageProps {
  onBackHome: () => void;
}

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

const FACE_PROMPT = `Use the image only as a composition and pose reference: a 3D head, front-facing, centered, head and upper
shoulders, neutral closed-mouth expression, eyes looking straight into the lens. Replace the 3D head with a
photoreal fictional {KİŞİ} in exactly the same pose, framing, head size, eye line and camera distance.
Look: {GÖRÜNÜŞ}.
Photoreal skin with natural pores and creasing, natural human eyes, 85mm lens look, plain dark backdrop,
soft white light from above. Square 1:1, no text, no watermark, no wireframe, no clay, no 3D render look.`;

function CodeBlock({ label, code }: { label: string; code: string }) {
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
        // selection stays active
      }
    }
  };

  return (
    <div className="kp-codebox">
      <div className="kp-codebox-bar">
        <span className="kp-codebox-lang">{label}</span>
        <button
          type="button"
          className={`kp-copy-btn${copied ? ' is-copied' : ''}`}
          onClick={handleCopy}
          aria-label={`${label} kopyala`}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? 'Kopyalandı' : 'Kopyala'}</span>
        </button>
      </div>
      <pre>
        <code ref={codeRef}>{code}</code>
      </pre>
    </div>
  );
}

export default function KafaPerformansPage({ onBackHome }: KafaPerformansPageProps) {
  const [soundOn, setSoundOn] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Kafa Performans: Blender kuklasını gerçek yüze çevir';
    const el = videoRef.current;
    if (el) {
      el.muted = true;
      el.play().catch(() => {});
    }
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const toggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      if (videoRef.current) {
        videoRef.current.muted = !next;
        videoRef.current.play().catch(() => {});
      }
      return next;
    });
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main key="kafa-page" className="bento-shell bento-page-transition kp-page">
      {/* Breadcrumb */}
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} /> Ana sayfaya dön
        </button>
        <span>/</span>
        <span className="bento-keyword-pill">#KAFA</span>
      </div>

      {/* 1. HERO + NASIL ÇALIŞIYOR + ÖRNEK VİDEO */}
      <section className="bento-card kp-hero" aria-labelledby="kp-hero-title">
        <div className="kp-hero-grid">
          <div>
            <span className="kp-badge">
              <Box size={13} /> Kafa Performans · Hazır Rig + Promptlar
            </span>
            <h1 id="kp-hero-title" className="kp-hero-title">
              Kafayı sen oynat, yüzü yapay zekâ
            </h1>
            <p className="kp-hero-sub">
              Blender'da 3B kuklayı müziğine göre oynat, Reference to Video modeli aynı mimikleri gerçekçi bir yüze çevirsin.
            </p>
            <div className="kp-cta-row">
              <a
                className="bento-btn-primary kp-cta-btn"
                href="/downloads/kafa-performans/kafa.blend"
                download="kafa.blend"
              >
                <Download size={15} /> kafa.blend İndir (17 MB)
              </a>
              <button
                type="button"
                className="kp-cta-btn kp-btn-outline"
                onClick={() => scrollTo('kp-promptlar')}
              >
                Promptlara geç
              </button>
            </div>

            <div className="kp-mini-steps">
              <div className="kp-mini-step">
                <span className="kp-mini-num">1</span>
                <span>Blender kafasını indir, müziğine göre oynat ve videosunu al (720x720, 24 fps, sessiz).</span>
              </div>
              <div className="kp-mini-step">
                <span className="kp-mini-num">2</span>
                <span>Karakterin yüz fotoğrafını üret. Kurgusal bir yüz olsun.</span>
              </div>
              <div className="kp-mini-step">
                <span className="kp-mini-num">3</span>
                <span>Yüz fotoğrafını ve Blender videosunu bir Reference to Video modeline aşağıdaki promptla gönder.</span>
              </div>
            </div>
            <p className="kp-director-line">Yönetmen sensin, yapay zekâ oyuncu.</p>
          </div>

          <div className="kp-video-col">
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
                preload="auto"
                poster="/kapaklar/kafa-performans.jpg"
              >
                <source src="/video/kafa-performans.mp4" type="video/mp4" />
              </video>
              <button
                type="button"
                className="kp-sound-pill"
                aria-pressed={soundOn}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleSound();
                }}
              >
                {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
                <span>{soundOn ? 'Ses açık' : 'Ses kapalı'}</span>
              </button>
            </div>
            <p className="kp-video-hint">Sessiz döngüde oynar. Sesi açmak için dokun.</p>
          </div>
        </div>
      </section>

      {/* 2. HAZIR BLENDER RİG'İ + ÖNİZLEME */}
      <section id="kp-indirme" className="kp-section" aria-labelledby="kp-rig-heading">
        <h2 id="kp-rig-heading" className="kp-section-title">Hazır Blender rig'i</h2>
        <article className="bento-card kp-rig-card">
          <div className="kp-rig-thumb">
            <img
              src="/images/kafa-performans-rig.png"
              alt="ARKit uyumlu 3B kafa rig önizlemesi"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <span className="kp-rig-meta">kafa.blend · 17 MB</span>
            <h3 className="kp-rig-title">ARKit uyumlu, dişli ve dilli 3B kafa</h3>
            <p className="kp-rig-desc">
              Blender'da açıp yüz ifadelerini istediğin gibi oynat. Sayfa açılırken yüklenmez, sadece düğmeye basınca iner.
            </p>
            <a
              className="bento-btn-primary kp-cta-btn"
              href="/downloads/kafa-performans/kafa.blend"
              download="kafa.blend"
            >
              <Download size={15} /> kafa.blend İndir (17 MB)
            </a>
          </div>
        </article>
      </section>

      {/* 3. PROMPTLAR */}
      <section id="kp-promptlar" className="kp-section" aria-labelledby="kp-promptlar-heading">
        <h2 id="kp-promptlar-heading" className="kp-section-title">Promptlar</h2>
        <div className="kp-prompts-grid">
          <article className="bento-card kp-prompt-card">
            <h3 className="kp-prompt-title">Video modeli promptu</h3>
            <p className="kp-prompt-sub">Reference to Video modeline yüz fotoğrafı ve Blender videosuyla ver.</p>
            <CodeBlock label="Reference to Video" code={VIDEO_PROMPT} />
            <p className="kp-note">
              Model girdileri <code>@Image1</code> ve <code>@Video1</code> diye anmıyorsa bu adları modelin kullandığı adla değiştir (<code>Image 1</code>, <code>Video 1</code> ya da <code>the reference image</code>, <code>the reference video</code>).
            </p>
          </article>

          <article className="bento-card kp-prompt-card">
            <h3 className="kp-prompt-title">Yüz fotoğrafı promptu</h3>
            <p className="kp-prompt-sub">Blender videosunun ilk karesini görsel modele verip kullanılır.</p>
            <CodeBlock label="Görsel üretim" code={FACE_PROMPT} />
            <p className="kp-note">
              <code>{'{KİŞİ}'}</code> yerine <code>woman</code>, <code>man</code> gibi; <code>{'{GÖRÜNÜŞ}'}</code> yerine saç, göz, ten ve kıyafet tarifini yaz. Gerçek bir kişinin fotoğrafını kullanma.
            </p>
          </article>
        </div>
      </section>

      {/* 4. MODEL ÖNERİLERİ */}
      <section id="kp-modeller" className="kp-section" aria-labelledby="kp-modeller-heading">
        <h2 id="kp-modeller-heading" className="kp-section-title">Model önerileri</h2>
        <p className="kp-section-desc">
          Hepsi bir yüz fotoğrafı ve bir hareket videosunu birlikte alan Reference to Video modelleri. Ses üretimini kapat, müziği sonra kendin ekle.
        </p>

        <div className="kp-models-grid">
          <article className="bento-card kp-model-card">
            <div>
              <div className="kp-model-head">
                <h3 className="kp-model-name">Meta Muse Video 2</h3>
                <span className="kp-model-pill">Reference to Video</span>
              </div>
              <p className="kp-model-desc">Bu format için denenmiş model. Zamanlamayı ve ifade sırasını iyi koruyor.</p>
            </div>
            <p className="kp-model-set">
              <strong>Ayar:</strong> 1:1, 720p, süre Blender videosuyla aynı. Girdi videosu 720x720 ve 24 fps olmalı.
            </p>
          </article>

          <article className="bento-card kp-model-card">
            <div>
              <div className="kp-model-head">
                <h3 className="kp-model-name">Seedance 2.5</h3>
                <span className="kp-model-pill">Reference to Video</span>
              </div>
              <p className="kp-model-desc">
                ByteDance'in modeli. Tek seferde 30 saniyeye kadar video. Gerçek insan yüzü kabul etmez, yapay zekâ ile üretilmiş yüz kullan. Aynı ailenin daha yeni 2.6 sürümü de var.
              </p>
            </div>
            <p className="kp-model-set">
              <strong>Ayar:</strong> 1:1, 720p, generate audio kapalı, süre 4-30 sn.
            </p>
          </article>

          <article className="bento-card kp-model-card">
            <div>
              <div className="kp-model-head">
                <h3 className="kp-model-name">MAGI-2</h3>
                <span className="kp-model-pill">Reference to Video</span>
              </div>
              <p className="kp-model-desc">
                1080p çıktı veriyor. Promptta <code>@Image1</code> ve <code>@Video1</code> yerine <code>the reference image</code> ve <code>the reference video</code> yaz.
              </p>
            </div>
            <p className="kp-model-set">
              <strong>Ayar:</strong> 1:1, generate audio kapalı, süre 4-30 sn.
            </p>
          </article>

          <article className="bento-card kp-model-card">
            <div>
              <div className="kp-model-head">
                <h3 className="kp-model-name">Kling O3 Pro</h3>
                <span className="kp-model-pill">Video to Video Reference</span>
              </div>
              <p className="kp-model-desc">Hareket videosu en fazla 10 saniye olabiliyor. Kısa denemeler için uygun.</p>
            </div>
            <p className="kp-model-set">
              <strong>Ayar:</strong> 1:1, süre 3-15 sn.
            </p>
          </article>

          <article className="bento-card kp-model-card">
            <div>
              <div className="kp-model-head">
                <h3 className="kp-model-name">Wan 3.0</h3>
                <span className="kp-model-pill">Reference to Video</span>
              </div>
              <p className="kp-model-desc">
                Referans videosu toplamda en fazla 15 saniye. Promptta <code>Image1</code> ve <code>Video1</code> diye an.
              </p>
            </div>
            <p className="kp-model-set">
              <strong>Ayar:</strong> 1:1, 720P, audio kapalı.
            </p>
          </article>
        </div>

        <div className="kp-tip-bar">
          Video modelleri saniye başına ücretli. İlk denemeyi 5-8 saniyelik kısa bir parçayla yap, sonuç hoşuna giderse tam süreyi üret.
        </div>
      </section>

      {/* 5. KURALLAR + ALT BİLGİ */}
      <section className="kp-section" aria-labelledby="kp-kurallar-heading">
        <div className="bento-card kp-bottom-card">
          <div>
            <h2 id="kp-kurallar-heading" className="kp-section-title" style={{ marginBottom: 8 }}>
              Kurallar
            </h2>
            <ul className="kp-rules-inline">
              <li>Kurgusal yüz kullan. Gerçek bir kişinin fotoğrafını kullanma.</li>
              <li>Instagram'da "Yapay zekâ ile oluşturuldu", TikTok'ta "Yapay zekâ ile üretilen içerik" etiketini aç.</li>
              <li>Müzik telifsiz olsun.</li>
            </ul>
          </div>
          <div className="kp-footer-row">
            <span>Bu formatın yenileri için takipte kal.</span>
            <a
              className="kp-cta-btn kp-btn-outline"
              href={SITE_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram ({SITE_PROFILE.instagramHandle})
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
