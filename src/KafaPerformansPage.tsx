import React, { useEffect, useRef, useState } from 'react';
import { SITE_PROFILE } from './siteData';
import './kafa-performans.css';

interface KafaPerformansPageProps {
  onBackHome?: () => void;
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

function CodeBox({ label, code }: { label: string; code: string }) {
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
      <pre>
        <code ref={codeRef}>{code}</code>
      </pre>
    </div>
  );
}

export default function KafaPerformansPage(_props: KafaPerformansPageProps) {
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

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="kp-root">
      <main className="kp-container">
        {/* 1. GİRİŞ */}
        <section className="kp-section" aria-labelledby="kp-hero-heading">
          <div className="kp-bento kp-hero-card">
            <span className="kp-pill">Kafa Performans</span>
            <h1 id="kp-hero-heading" className="kp-h1">
              Kafayı sen oynat, yüzü yapay zekâ
            </h1>
            <p className="kp-lead">
              Blender'da 3B kuklayı müziğine göre oynat, Reference to Video modeli aynı mimikleri gerçekçi bir yüze çevirsin.
            </p>
            <div className="kp-actions">
              <button type="button" className="kp-btn kp-btn-primary" onClick={() => scrollToId('kp-indirme')}>
                Hazır rig'i indir (17 MB)
              </button>
              <button type="button" className="kp-btn kp-btn-secondary" onClick={() => scrollToId('kp-promptlar')}>
                Promptlara geç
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
                  preload="auto"
                  poster="/kapaklar/kafa-performans.jpg"
                >
                  <source src="/video/kafa-performans.mp4" type="video/mp4" />
                </video>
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
          </div>
        </section>

        {/* 2. NASIL ÇALIŞIYOR */}
        <section className="kp-section" aria-labelledby="kp-nasil-heading">
          <h2 id="kp-nasil-heading" className="kp-h2">Nasıl çalışıyor?</h2>
          <div className="kp-steps-3">
            <article className="kp-bento kp-step-card">
              <span className="kp-step-num">1</span>
              <h3 className="kp-h3">Blender kafasını oynat</h3>
              <p className="kp-p">Blender kafasını indir, müziğine göre oynat ve videosunu al (720x720, 24 fps, sessiz).</p>
            </article>
            <article className="kp-bento kp-step-card">
              <span className="kp-step-num">2</span>
              <h3 className="kp-h3">Yüz fotoğrafını üret</h3>
              <p className="kp-p">Karakterin yüz fotoğrafını üret. Kurgusal bir yüz olsun.</p>
            </article>
            <article className="kp-bento kp-step-card">
              <span className="kp-step-num">3</span>
              <h3 className="kp-h3">Video modeline gönder</h3>
              <p className="kp-p">Yüz fotoğrafını ve Blender videosunu bir Reference to Video modeline, aşağıdaki promptla gönder.</p>
            </article>
          </div>
          <div className="kp-director">Yönetmen sensin, yapay zekâ oyuncu.</div>
        </section>

        {/* 3. İNDİRME KARTI */}
        <section id="kp-indirme" className="kp-section" aria-labelledby="kp-indirme-heading">
          <h2 id="kp-indirme-heading" className="kp-h2">Hazır Blender rig'i</h2>
          <article className="kp-bento kp-rig-card">
            <div className="kp-rig-preview">
              <img
                src="/images/kafa-performans-rig.png"
                alt="Blender ARKit uyumlu 3B kafa rig önizlemesi"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <span className="kp-rig-meta">kafa.blend · 17 MB</span>
              <h3 className="kp-h3">ARKit uyumlu 3B kafa</h3>
              <p className="kp-p">
                ARKit uyumlu, dişli ve dilli 3B kafa. Blender'da açıp yüz ifadelerini istediğin gibi oynat.
              </p>
              <div className="kp-actions" style={{ marginTop: 16 }}>
                <a
                  className="kp-btn kp-btn-primary"
                  href="/downloads/kafa-performans/kafa.blend"
                  download="kafa.blend"
                >
                  kafa.blend indir (17 MB)
                </a>
              </div>
            </div>
          </article>
        </section>

        {/* 4. PROMPT BÖLÜMÜ */}
        <section id="kp-promptlar" className="kp-section" aria-labelledby="kp-promptlar-heading">
          <h2 id="kp-promptlar-heading" className="kp-h2">Promptlar</h2>

          <article className="kp-bento kp-prompt-card">
            <h3 className="kp-h3">Video modeli promptu</h3>
            <CodeBox label="Reference to Video" code={VIDEO_PROMPT} />
            <p className="kp-prompt-note">
              Model girdileri <code>@Image1</code> ve <code>@Video1</code> diye anmıyorsa bu adları modelin kullandığı adla değiştir (<code>Image 1</code>, <code>Video 1</code> ya da <code>the reference image</code>, <code>the reference video</code>).
            </p>
          </article>

          <article className="kp-bento kp-prompt-card">
            <h3 className="kp-h3">Yüz fotoğrafı promptu</h3>
            <p className="kp-p">Blender videosunun ilk karesini görsel modele verip kullanılır.</p>
            <CodeBox label="Görsel üretim" code={FACE_PROMPT} />
            <p className="kp-prompt-note">
              <code>{'{KİŞİ}'}</code> yerine <code>woman</code>, <code>man</code> gibi; <code>{'{GÖRÜNÜŞ}'}</code> yerine saç, göz, ten ve kıyafet tarifini yaz. Gerçek bir kişinin fotoğrafını kullanma.
            </p>
          </article>
        </section>

        {/* 5. MODEL ÖNERİLERİ */}
        <section id="kp-modeller" className="kp-section" aria-labelledby="kp-modeller-heading">
          <h2 id="kp-modeller-heading" className="kp-h2">Model önerileri</h2>
          <p className="kp-p">
            Hepsi bir yüz fotoğrafı ve bir hareket videosunu birlikte alan Reference to Video modelleri. Ses üretimini kapat, müziği sonra kendin ekle.
          </p>

          <div className="kp-model-list">
            <article className="kp-bento kp-model-card">
              <div className="kp-model-head">
                <h3 className="kp-h3" style={{ margin: 0 }}>Meta Muse Video 2</h3>
                <span className="kp-model-type">Reference to Video</span>
              </div>
              <p className="kp-p">Bu format için denenmiş model. Zamanlamayı ve ifade sırasını iyi koruyor.</p>
              <div className="kp-model-settings">
                <strong>Ayar:</strong> 1:1, 720p, süre Blender videosuyla aynı. Girdi videosu 720x720 ve 24 fps olmalı.
              </div>
            </article>

            <article className="kp-bento kp-model-card">
              <div className="kp-model-head">
                <h3 className="kp-h3" style={{ margin: 0 }}>Seedance 2.5</h3>
                <span className="kp-model-type">Reference to Video</span>
              </div>
              <p className="kp-p">
                ByteDance'in modeli. Tek seferde 30 saniyeye kadar video. Gerçek insan yüzü kabul etmez, yapay zekâ ile üretilmiş yüz kullan. Aynı ailenin daha yeni 2.6 sürümü de var.
              </p>
              <div className="kp-model-settings">
                <strong>Ayar:</strong> 1:1, 720p, generate audio kapalı, süre 4-30 sn.
              </div>
            </article>

            <article className="kp-bento kp-model-card">
              <div className="kp-model-head">
                <h3 className="kp-h3" style={{ margin: 0 }}>MAGI-2</h3>
                <span className="kp-model-type">Reference to Video</span>
              </div>
              <p className="kp-p">
                1080p çıktı veriyor. Promptta <code>@Image1</code> ve <code>@Video1</code> yerine <code>the reference image</code> ve <code>the reference video</code> yaz.
              </p>
              <div className="kp-model-settings">
                <strong>Ayar:</strong> 1:1, generate audio kapalı, süre 4-30 sn.
              </div>
            </article>

            <article className="kp-bento kp-model-card">
              <div className="kp-model-head">
                <h3 className="kp-h3" style={{ margin: 0 }}>Kling O3 Pro</h3>
                <span className="kp-model-type">Video to Video Reference</span>
              </div>
              <p className="kp-p">Hareket videosu en fazla 10 saniye olabiliyor. Kısa denemeler için uygun.</p>
              <div className="kp-model-settings">
                <strong>Ayar:</strong> 1:1, süre 3-15 sn.
              </div>
            </article>

            <article className="kp-bento kp-model-card">
              <div className="kp-model-head">
                <h3 className="kp-h3" style={{ margin: 0 }}>Wan 3.0</h3>
                <span className="kp-model-type">Reference to Video</span>
              </div>
              <p className="kp-p">Referans videosu toplamda en fazla 15 saniye. Promptta <code>Image1</code> ve <code>Video1</code> diye an.</p>
              <div className="kp-model-settings">
                <strong>Ayar:</strong> 1:1, 720P, audio kapalı.
              </div>
            </article>
          </div>

          <div className="kp-cost-note">
            Video modelleri saniye başına ücretli. İlk denemeyi 5-8 saniyelik kısa bir parçayla yap, sonuç hoşuna giderse tam süreyi üret.
          </div>
        </section>

        {/* 6. KURALLAR */}
        <section className="kp-section" aria-labelledby="kp-kurallar-heading">
          <h2 id="kp-kurallar-heading" className="kp-h2">Kurallar</h2>
          <div className="kp-bento kp-rules-box">
            <ul>
              <li><strong>Kurgusal yüz kullan.</strong> Gerçek bir kişinin fotoğrafını kullanma.</li>
              <li><strong>Yapay zekâ etiketini aç.</strong> Instagram'da "Yapay zekâ ile oluşturuldu", TikTok'ta "Yapay zekâ ile üretilen içerik" etiketini aç.</li>
              <li><strong>Müzik telifsiz olsun.</strong> Kendi ürettiğin ya da kullanım izni olan bir parça seç.</li>
            </ul>
          </div>
        </section>

        {/* 7. ALT BİLGİ */}
        <footer className="kp-footer">
          <p className="kp-footer-note">Bu formatın yenileri için takipte kal.</p>
          <a
            className="kp-btn kp-btn-secondary"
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
