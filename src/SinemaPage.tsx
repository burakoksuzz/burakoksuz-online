import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Film,
  Layers,
  Play,
  Sparkles,
  Star,
  Terminal,
  Trash2,
} from 'lucide-react';
import './sinema.css';

interface SinemaPageProps {
  onBackHome: () => void;
  onNavigate: (id: string) => void;
}

type LayerFilter = 'all' | 'layer1' | 'layer2' | 'layer3';
type AgentTab = 'claude' | 'codex';

interface RepoItem {
  num: string;
  layer: 'layer1' | 'layer2' | 'layer3';
  name: string;
  stars: string;
  url: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  desc: string;
  when: string;
  featured?: boolean;
}

const INSTAGRAM_REELS_URL = 'https://www.instagram.com/p/DhBMqx7Bqvn/';

const REPOS: RepoItem[] = [
  // Katman 1
  {
    num: '01',
    layer: 'layer1',
    name: 'sarpstar/cinecode',
    stars: '3.489',
    url: 'https://github.com/sarpstar/cinecode',
    desc: "Türk geliştirici Sarp Yıldız'ın sıfır npm/pip paketli motoru. HTML5 Canvas + Three.js + Web Audio + FFmpeg ile görüntü ve sesi tek seferde üretir; 58 hazır stil ve Türkçe desteği vardır.",
    when: 'Hızlı başlangıç, bağımlılıkla uğraşmadan tek dosyada görüntü + ses üretmek istediğinde.',
    featured: true,
  },
  {
    num: '02',
    layer: 'layer1',
    name: 'kiselas/every-frame-is-code',
    stars: '132',
    url: 'https://github.com/kiselas/every-frame-is-code',
    desc: "Kare-kare deterministik HTML/JS, GLSL shader ve Three.js sahne üretim skill'i.",
    when: 'Özel GLSL efektleri veya oyun/motion sahneleri yazdırırken.',
  },
  // Katman 2
  {
    num: '03',
    layer: 'layer2',
    name: 'Vincentwei1021/video-shotcraft',
    stars: '27.223',
    url: 'https://github.com/Vincentwei1021/video-shotcraft',
    desc: "Remotion tabanlı sinematik reklam skill'i: 124 hazır çekim reçetesi, 150 motion önizleme, 39 SFX, 5 BGM, beat-sync ve CapCut dışa aktarma.",
    when: 'Profesyonel SaaS veya ürün reklamı çekerken (ekosistemin en büyük kütüphanesi).',
    featured: true,
  },
  {
    num: '04',
    layer: 'layer2',
    name: 'sub-level/marketing-videos',
    stars: '93',
    url: 'https://github.com/sub-level/marketing-videos',
    desc: 'Remotion + AI klip hattını birleştiren SaaS lansman filmi altyapısı.',
    when: 'Gerçek arayüz görüntüleriyle lansman filmi kurgularken.',
  },
  {
    num: '05',
    layer: 'layer2',
    name: 'mylxsw/cinematic-video-skill',
    stars: '52',
    url: 'https://github.com/mylxsw/cinematic-video-skill',
    desc: 'Tek satırlık özetten doğrulamalı motion film ve özgün müzik.',
    when: 'Bilgi/anlatım ve motion grafik ağırlıklı videolarda.',
  },
  {
    num: '06',
    layer: 'layer2',
    name: 'berlinify/motion-lab',
    stars: '42',
    url: 'https://github.com/berlinify/motion-lab',
    desc: "3 kodla render hattı + gerçek kamera kaydı kurgu skill'leri.",
    when: 'Gerçek çekimle kod animasyonunu aynı projede birleştirmek istediğinde.',
  },
  // Katman 3
  {
    num: '07',
    layer: 'layer3',
    name: 'Leonxlnx/escapement',
    stars: '271',
    url: 'https://github.com/Leonxlnx/escapement',
    desc: "Kodlama ajanının Python yazarak Blender'ı arka planda yönetip ürettiği 36 saniyelik 3D kısa film mimarisi.",
    when: "Tarayıcı WebGL kalitesini aşıp gerçek 3D ışık/gölge/fizik sinema render'ı almak istediğinde.",
    featured: true,
  },
  {
    num: '08',
    layer: 'layer3',
    name: 'vibegameengine/web-starter-kit & mesh-2-hair',
    stars: '153 / 119',
    url: 'https://github.com/vibegameengine/web-starter-kit',
    secondaryUrl: 'https://github.com/vibegameengine/mesh-2-hair',
    secondaryLabel: 'mesh-2-hair',
    desc: '3D web sahneleri, karakter ve saç/mesh başlangıç kiti.',
    when: '3D sahnelere detaylı obje ve karakter öğeleri eklerken.',
  },
];

const CLAUDE_INSTALL = `git clone https://github.com/sarpstar/cinecode.git ~/.claude/skills/cinecode
git clone https://github.com/Vincentwei1021/video-shotcraft.git ~/.claude/skills/video-shotcraft`;

const CODEX_INSTALL = `git clone https://github.com/sarpstar/cinecode.git ~/.agents/skills/cinecode
git clone https://github.com/Vincentwei1021/video-shotcraft.git ~/.agents/skills/video-shotcraft`;

const BLENDER_INSTALL = `git clone https://github.com/Leonxlnx/escapement.git`;

const DIRECTOR_PROMPT =
  '10 saniyelik, 24 fps, sinemaskop bir lüks teknoloji ürün reklamı üret. Karanlık stüdyoda fırçalanmış titanyum ve safir cam yüzeyli bir AI donanım cihazı olsun; üstünden 3 stüdyo softbox ışığı aksın. 3 keskin kamera açısı kullan: (1) makro kenar geçişi, (2) alçak açı orbit, (3) simetrik hero kapanış. Her kesmeye tok bir sub-bass darbe ve metalik geçiş sesi ekle. Finali 1080p MP4 olarak render al ve 3 sahneden kare kontrolü yap.';

const SAAS_PROMPT =
  "video-shotcraft skill'indeki hazır çekim reçetelerini kullanarak 15 saniyelik, 1080x1920 (9:16 Reels) bir SaaS uygulama tanıtım videosu kurgula. İlk 2 saniyede hızlı kinetik başlık, 2-10 sn arasında 3 özellik kartı ve akıcı kamera geçişi, 10-15 sn arasında net kapanış ekranı olsun. Ritim senkronlu (beat-sync) geçiş sesleri ekle, MP4 render al ve 3 kareyi kontrol et.";

function CodeBlock({
  id,
  label,
  code,
  copiedId,
  onCopy,
}: {
  id: string;
  label: string;
  code: string;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  const isCopied = copiedId === id;
  return (
    <div className="sinema-codebox">
      <div className="sinema-codebox-bar">
        <span className="sinema-codebox-lang">{label}</span>
        <button
          type="button"
          className={`sinema-copy-btn ${isCopied ? 'is-copied' : ''}`}
          onClick={() => onCopy(id, code)}
          aria-label="Komutu kopyala"
        >
          {isCopied ? <Check size={13} /> : <Copy size={13} />}
          <span>{isCopied ? 'Kopyalandı' : 'Kopyala'}</span>
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

function PromptBlock({
  id,
  label,
  prompt,
  copiedId,
  onCopy,
}: {
  id: string;
  label: string;
  prompt: string;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  const isCopied = copiedId === id;
  return (
    <div className="sinema-prompt-box">
      <div className="sinema-codebox-bar">
        <span className="sinema-codebox-lang">{label}</span>
        <button
          type="button"
          className={`sinema-copy-btn ${isCopied ? 'is-copied' : ''}`}
          onClick={() => onCopy(id, prompt)}
          aria-label="Promptu kopyala"
        >
          {isCopied ? <Check size={13} /> : <Copy size={13} />}
          <span>{isCopied ? 'Kopyalandı' : 'Kopyala'}</span>
        </button>
      </div>
      <div className="sinema-prompt-body">&ldquo;{prompt}&rdquo;</div>
    </div>
  );
}

export default function SinemaPage({ onBackHome, onNavigate }: SinemaPageProps) {
  const [layerFilter, setLayerFilter] = useState<LayerFilter>('all');
  const [agentTab, setAgentTab] = useState<AgentTab>('claude');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        ta.remove();
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === id ? null : cur));
      }, 1700);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const showLayer1 = layerFilter === 'all' || layerFilter === 'layer1';
  const showLayer2 = layerFilter === 'all' || layerFilter === 'layer2';
  const showLayer3 = layerFilter === 'all' || layerFilter === 'layer3';

  return (
    <main key="sinema-page" className="ec-shell ec-page-transition">
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} /> Ana sayfaya dön
        </button>
        <span>/</span>
        <span className="bento-keyword-pill">#SİNEMA</span>
      </div>

      {/* BÖLÜM 1: HERO */}
      <section className="ec-hero">
        <div className="sinema-hero-grid">
          <div className="sinema-hero-left">
            <div className="ec-avatar-row">
              <img src="/avatar/profil.webp" alt="Burak Öksüz" className="ec-avatar" />
              <div className="ec-eyebrow-pill">
                <span className="ec-cobalt-dot" />
                <span>Açık Kaynak · 3 Katman · 8 GitHub Reposu · Sıfır Video Kredisi</span>
              </div>
            </div>

            <h1 className="ec-title">
              Video Kredisi Yakmadan{' '}
              <span className="ec-title-accent">Kodla Sinematik Video Üretme Rehberi</span>
            </h1>

            <p className="ec-subtitle">
              Runway, Kling veya Veo kredisi harcamadan HTML5 Canvas, Three.js, Remotion ve headless Blender
              koduyla ürün reklamı, 3D animasyon ve motion grafik üretmenin 3 katmanlı açık kaynak haritası.
            </p>

            <div className="sinema-badges">
              <span className="sinema-badge sinema-badge--accent">ETİKET: SİNEMA</span>
              <span className="sinema-badge">3 KATMAN · 8 REPO</span>
              <span className="sinema-badge">YEREL WINDOWS TESTİ</span>
              <span className="sinema-badge">EVRENSEL AI (.MD)</span>
            </div>

            <div className="ec-hero-cta-row">
              <button
                type="button"
                className="ec-btn-cobalt"
                onClick={() => scrollToSection('sinema-katmanlar')}
              >
                <Layers size={15} /> 8 Repoyu İncele
              </button>
              <button
                type="button"
                className="ec-btn-ghost"
                onClick={() => scrollToSection('sinema-escapement')}
              >
                <Play size={14} /> Örnek Video İzle
              </button>
              <button
                type="button"
                className="ec-btn-ghost"
                onClick={() => scrollToSection('sinema-kurulum')}
              >
                <Terminal size={14} /> Kurulum ve İlk Prompt
              </button>
              <a
                href="/downloads/kodla-sinematik-video-kurulum-rehberi.md"
                download="kodla-sinematik-video-kurulum-rehberi.md"
                className="ec-btn-ghost"
              >
                <Download size={14} /> AI Rehberi (.md) İndir
              </a>
            </div>

            <button
              type="button"
              className="sinema-hero-teaser"
              onClick={() => scrollToSection('sinema-escapement')}
              aria-label="Escapement ana sinematik örnek videosuna git"
            >
              <span className="sinema-hero-teaser-thumb">
                <video
                  className="sinema-hero-teaser-video"
                  autoPlay
                  muted
                  playsInline
                  preload="metadata"
                  poster="/video/sinema/escapement-poster.jpg"
                  src="/video/sinema/escapement.mp4"
                  onLoadedMetadata={(e) => {
                    e.currentTarget.currentTime = 10;
                  }}
                  onTimeUpdate={(e) => {
                    if (e.currentTarget.currentTime >= 15 || e.currentTarget.currentTime < 10) {
                      e.currentTarget.currentTime = 10;
                    }
                  }}
                />
                <span className="sinema-hero-teaser-play" aria-hidden="true">
                  <Play size={14} fill="currentColor" />
                </span>
              </span>
              <span className="sinema-hero-teaser-info">
                <span className="sinema-hero-teaser-eyebrow">ANA ÖRNEK ÇIKTI · KATMAN 3</span>
                <strong>Escapement — 36 sn 3D Kısa Film (Headless Blender)</strong>
                <span className="sinema-hero-teaser-cta">
                  Tamamını aşağıda izle <ArrowRight size={13} />
                </span>
              </span>
            </button>
          </div>

          <aside className="bento-card sinema-video-card" aria-label="Kodla sinematik video önizlemesi">
            <a
              href={INSTAGRAM_REELS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sinema-video-wrap sinema-video-link"
              aria-label="Videonun tamamını Instagram'da izle"
            >
              <video
                className="sinema-video-player"
                autoPlay
                muted
                playsInline
                preload="metadata"
                poster="/kapaklar/sinema.jpg"
                src="/video/sinema.mp4"
                onTimeUpdate={(e) => {
                  if (e.currentTarget.currentTime >= 5) {
                    e.currentTarget.currentTime = 0;
                  }
                }}
              />
              <span className="sinema-video-overlay">
                <span className="sinema-play-circle">
                  <Play size={20} fill="currentColor" />
                </span>
                <span className="sinema-play-pill">
                  Instagram&apos;da İzle <ExternalLink size={12} />
                </span>
              </span>
            </a>
          </aside>
        </div>
      </section>

      {/* HIZLI BİLGİ KARTLARI (4 KART) */}
      <section className="sinema-kpi-grid" aria-label="Hızlı özet kartları">
        <article className="bento-card sinema-kpi-card sinema-kpi-card--cobalt">
          <span className="sinema-kpi-label">Video API Kredisi</span>
          <span className="sinema-kpi-val sinema-kpi-val--cobalt">Sıfır Kredi</span>
          <span className="sinema-kpi-sub">Yerel deterministik render</span>
        </article>
        <article className="bento-card sinema-kpi-card">
          <span className="sinema-kpi-label">Açık Kaynak Harita</span>
          <span className="sinema-kpi-val">8 Doğrulanmış Repo</span>
          <span className="sinema-kpi-sub">3 katmanlı üretim sistemi</span>
        </article>
        <article className="bento-card sinema-kpi-card">
          <span className="sinema-kpi-label">Gerçek Windows Testi</span>
          <span className="sinema-kpi-val sinema-kpi-val--green">Intel UHD 620</span>
          <span className="sinema-kpi-sub">Harici GPU olmadan bile denendi</span>
        </article>
        <article className="bento-card sinema-kpi-card">
          <span className="sinema-kpi-label">Evrensel AI Uyumu</span>
          <span className="sinema-kpi-val">4 Kodlama Ajanı</span>
          <span className="sinema-kpi-sub">Claude Code, Codex, Antigravity, Cursor</span>
        </article>
      </section>

      {/* BÖLÜM 2: DÜRÜST SINIRLAR (HYPE YOK KUTUSU) */}
      <section className="bento-card sinema-section">
        <div className="sinema-section-head">
          <div>
            <span className="bento-section-eyebrow">1 · DÜRÜST SINIRLAR · HYPE YOK</span>
            <h2>Başlamadan Önce Bilmen Gereken 2 Gerçek</h2>
          </div>
        </div>

        <div className="sinema-truth-grid">
          <div className="sinema-truth-card sinema-truth-card--good" role="note">
            <CheckCircle2 size={20} className="sinema-truth-icon" />
            <div className="sinema-truth-body">
              <strong>Ne için mükemmel?</strong>
              <span>
                Ürün reklamları, SaaS lansman videoları, 3D stüdyo çekimleri, stilize kısa filmler, kinetik
                tipografi ve yüzsüz anlatım videoları.
              </span>
            </div>
          </div>

          <div className="sinema-truth-card sinema-truth-card--warn" role="note">
            <AlertTriangle size={20} className="sinema-truth-icon" />
            <div className="sinema-truth-body">
              <strong>Ne için uygun değil?</strong>
              <span>
                Gerçek insan yüzü ve canlı kamera çekimi. Ayrıca video üretim kredisi sıfır olsa da 30-60
                saniyelik kapsamlı bir film 100-250 kodlama ajanı adımı kadar LLM token&apos;ı tüketebilir.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* BÖLÜM 3: 3 KATMANLI ÜRETİM HARİTASI (8 REPO) */}
      <section id="sinema-katmanlar" className="bento-card sinema-section">
        <div className="sinema-section-head">
          <div>
            <span className="bento-section-eyebrow">2 · 3 KATMANLI ÜRETİM HARİTASI</span>
            <h2>8 Açık Kaynak GitHub Reposu</h2>
          </div>

          <div className="sinema-tabs" role="tablist" aria-label="Katman filtresi">
            <button
              type="button"
              role="tab"
              aria-selected={layerFilter === 'all'}
              className={`sinema-tab ${layerFilter === 'all' ? 'is-active' : ''}`}
              onClick={() => setLayerFilter('all')}
            >
              Tümü (8)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={layerFilter === 'layer1'}
              className={`sinema-tab ${layerFilter === 'layer1' ? 'is-active' : ''}`}
              onClick={() => setLayerFilter('layer1')}
            >
              Katman 1: Hızlı Motor
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={layerFilter === 'layer2'}
              className={`sinema-tab ${layerFilter === 'layer2' ? 'is-active' : ''}`}
              onClick={() => setLayerFilter('layer2')}
            >
              Katman 2: Reklam &amp; Motion
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={layerFilter === 'layer3'}
              className={`sinema-tab ${layerFilter === 'layer3' ? 'is-active' : ''}`}
              onClick={() => setLayerFilter('layer3')}
            >
              Katman 3: 3D Sinema
            </button>
          </div>
        </div>

        <p className="sinema-section-desc">
          Tek bir araçla her şeyi zorlamak yerine, çekmek istediğin sahne tipine göre doğru katmanı seçmek en
          temiz sonucu verir. Yıldız sayıları ve bağlantılar GitHub üzerinden doğrulanmıştır.
        </p>

        {/* Katman 1 */}
        {showLayer1 && (
          <div className="sinema-layer-block">
            <div className="sinema-layer-header">
              <span className="sinema-layer-pill">Katman 1 · Temel Motor (Sıfır Kurulumla Başlangıç)</span>
              <span className="sinema-layer-note">HTML5 Canvas · Three.js · Web Audio · FFmpeg</span>
            </div>
            <div className="sinema-repo-grid">
              {REPOS.filter((r) => r.layer === 'layer1').map((repo) => (
                <article
                  key={repo.name}
                  className={`sinema-repo-card ${repo.featured ? 'sinema-repo-card--featured' : ''}`}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div className="sinema-repo-top">
                      <div className="sinema-repo-title-wrap">
                        <span className="sinema-repo-num">{repo.num}</span>
                        <span className="sinema-repo-name">{repo.name}</span>
                      </div>
                      <span className="sinema-star-pill" aria-label={`${repo.stars} GitHub yıldızı`}>
                        <Star size={12} /> {repo.stars}
                      </span>
                    </div>
                    <p className="sinema-repo-desc">{repo.desc}</p>
                    <p className="sinema-repo-when">
                      <strong>Ne zaman seçmeli?</strong> {repo.when}
                    </p>
                  </div>
                  <div className="sinema-repo-foot">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sinema-repo-link"
                    >
                      GitHub Deposunu Aç <ExternalLink size={13} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Katman 2 */}
        {showLayer2 && (
          <div className="sinema-layer-block">
            <div className="sinema-layer-header">
              <span className="sinema-layer-pill">
                Katman 2 · Reklam, Ürün Lansmanı ve Hazır Çekim Kütüphaneleri
              </span>
              <span className="sinema-layer-note">Remotion · Hazır Reçeteler · Beat-Sync · Kurgu</span>
            </div>
            <div className="sinema-repo-grid">
              {REPOS.filter((r) => r.layer === 'layer2').map((repo) => (
                <article
                  key={repo.name}
                  className={`sinema-repo-card ${repo.featured ? 'sinema-repo-card--featured' : ''}`}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div className="sinema-repo-top">
                      <div className="sinema-repo-title-wrap">
                        <span className="sinema-repo-num">{repo.num}</span>
                        <span className="sinema-repo-name">{repo.name}</span>
                      </div>
                      <span className="sinema-star-pill" aria-label={`${repo.stars} GitHub yıldızı`}>
                        <Star size={12} /> {repo.stars}
                      </span>
                    </div>
                    <p className="sinema-repo-desc">{repo.desc}</p>
                    <p className="sinema-repo-when">
                      <strong>Ne zaman seçmeli?</strong> {repo.when}
                    </p>
                  </div>
                  <div className="sinema-repo-foot">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sinema-repo-link"
                    >
                      GitHub Deposunu Aç <ExternalLink size={13} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="sinema-bonus-strip">
              <div>
                <strong>Bonus Stil Arşivi:</strong>{' '}
                <code className="sinema-inline-code">Vincentwei1021/mg-styles-15</code> (4.904 ★) — 15 farklı
                motion stilinin açık kaynak kodu ve prompt&apos;ları.
              </div>
              <a
                href="https://github.com/Vincentwei1021/mg-styles-15"
                target="_blank"
                rel="noopener noreferrer"
                className="sinema-repo-link"
              >
                mg-styles-15 <ExternalLink size={13} />
              </a>
            </div>
          </div>
        )}

        {/* Katman 3 */}
        {showLayer3 && (
          <div className="sinema-layer-block">
            <div className="sinema-layer-header">
              <span className="sinema-layer-pill">Katman 3 · Gerçek 3D Sinema Kalitesi</span>
              <span className="sinema-layer-note">Headless Blender · Python · 3D Karakter &amp; Mesh</span>
            </div>
            <div className="sinema-repo-grid">
              {REPOS.filter((r) => r.layer === 'layer3').map((repo) => (
                <article
                  key={repo.name}
                  className={`sinema-repo-card ${repo.featured ? 'sinema-repo-card--featured' : ''}`}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div className="sinema-repo-top">
                      <div className="sinema-repo-title-wrap">
                        <span className="sinema-repo-num">{repo.num}</span>
                        <span className="sinema-repo-name">{repo.name}</span>
                      </div>
                      <span className="sinema-star-pill" aria-label={`${repo.stars} GitHub yıldızı`}>
                        <Star size={12} /> {repo.stars}
                      </span>
                    </div>
                    <p className="sinema-repo-desc">{repo.desc}</p>
                    <p className="sinema-repo-when">
                      <strong>Ne zaman seçmeli?</strong> {repo.when}
                    </p>
                  </div>
                  <div className="sinema-repo-foot">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sinema-repo-link"
                    >
                      GitHub Deposunu Aç <ExternalLink size={13} />
                    </a>
                    {repo.secondaryUrl && (
                      <a
                        href={repo.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="sinema-repo-link"
                      >
                        {repo.secondaryLabel} <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Hızlı Karar Özeti */}
        <h3 className="sinema-subheading">
          <Sparkles size={16} /> Hangisini kullanmalıyım? (Hızlı karar)
        </h3>
        <div className="sinema-decision-grid">
          <div className="sinema-decision-item">
            <span>&ldquo;Tek komutla, paket kurmadan ilk sinematik 3D/motion videomu alayım&rdquo;</span>
            <strong>→ sarpstar/cinecode</strong>
          </div>
          <div className="sinema-decision-item">
            <span>&ldquo;Apple / SaaS tarzı profesyonel ürün reklamı yapayım&rdquo;</span>
            <strong>→ Vincentwei1021/video-shotcraft + sub-level/marketing-videos</strong>
          </div>
          <div className="sinema-decision-item">
            <span>&ldquo;Gerçek 3D sinema kalitesinde kısa film deneyeyim&rdquo;</span>
            <strong>→ Leonxlnx/escapement (Blender Python hattı)</strong>
          </div>
          <div className="sinema-decision-item">
            <span>&ldquo;Kendi çektiğim videoların üstüne kodla motion kurgu yapayım&rdquo;</span>
            <strong>→ berlinify/motion-lab</strong>
          </div>
        </div>
      </section>

      {/* BÖLÜM 4: KENDİ BİLGİSAYARIMIZDAKİ CANLI TEST SONUÇLARI */}
      <section className="bento-card sinema-section">
        <div className="sinema-section-head">
          <div>
            <span className="bento-section-eyebrow">3 · CANLI TEST SONUÇLARI (15 ARALIK 2026)</span>
            <h2>Kendi Bilgisayarımızdaki Gerçek Ölçümler</h2>
          </div>
          <span className="sinema-badge">
            <Cpu size={12} /> Harici NVIDIA GPU yok
          </span>
        </div>

        <div className="sinema-env-strip" aria-label="Test ortamı bilgileri">
          <span className="sinema-env-chip">Windows 10</span>
          <span className="sinema-env-chip">Intel UHD Graphics 620</span>
          <span className="sinema-env-chip">Node v26</span>
          <span className="sinema-env-chip">Python 3.15</span>
          <span className="sinema-env-chip">Blender 5.3.0</span>
          <span className="sinema-env-chip">FFmpeg 9.0</span>
        </div>

        <div className="sinema-bench-grid">
          <article className="sinema-bench-card">
            <div className="sinema-bench-top">
              <div>
                <span className="sinema-bench-layer">Katman 1</span>
                <h3 className="sinema-bench-repo">sarpstar/cinecode</h3>
              </div>
              <span className="sinema-bench-pill sinema-bench-pill--green">0 paket kurulum</span>
            </div>
            <div className="sinema-bench-metrics">
              <div className="sinema-bench-row">
                <span className="sinema-bench-key">Kare + Ses Testi</span>
                <span className="sinema-bench-val">1080x1920 24 kare + 8 sn WAV: 6,38 sn medyan</span>
              </div>
              <div className="sinema-bench-row">
                <span className="sinema-bench-key">3D Ürün Reklamı</span>
                <span className="sinema-bench-val">10 sn sesli 3D ürün reklamı: 26,99 sn</span>
              </div>
            </div>
            <p className="sinema-bench-note">
              Harici GPU olmadan bile Intel UHD 620 üzerinde WebGL/Three.js sorunsuz çalıştı; 3 turda bayt
              bayt aynı çıktı alındı.
            </p>
          </article>

          <article className="sinema-bench-card">
            <div className="sinema-bench-top">
              <div>
                <span className="sinema-bench-layer">Katman 2</span>
                <h3 className="sinema-bench-repo">Vincentwei1021/video-shotcraft</h3>
              </div>
              <span className="sinema-bench-pill">185 paket</span>
            </div>
            <div className="sinema-bench-metrics">
              <div className="sinema-bench-row">
                <span className="sinema-bench-key">Kurulum Süresi</span>
                <span className="sinema-bench-val">32,35 sn npm install (185 paket)</span>
              </div>
              <div className="sinema-bench-row">
                <span className="sinema-bench-key">SaaS Reklam Render</span>
                <span className="sinema-bench-val">5 sn 1080p 30fps sesli SaaS reklamı: 26,67 sn</span>
              </div>
            </div>
            <p className="sinema-bench-note">
              124 çekim reçetesi, 39 SFX ve 5 BGM birebir doğrulandı.
            </p>
          </article>

          <article className="sinema-bench-card">
            <div className="sinema-bench-top">
              <div>
                <span className="sinema-bench-layer">Katman 3</span>
                <h3 className="sinema-bench-repo">Leonxlnx/escapement + Blender 5.3</h3>
              </div>
              <span className="sinema-bench-pill">Cycles CPU</span>
            </div>
            <div className="sinema-bench-metrics">
              <div className="sinema-bench-row">
                <span className="sinema-bench-key">Sahne Kurulumu</span>
                <span className="sinema-bench-val">2,60 sn (230 obje / 868K vertex)</span>
              </div>
              <div className="sinema-bench-row">
                <span className="sinema-bench-key">Sinema Karesi Render</span>
                <span className="sinema-bench-val">960x540 Cycles CPU: ~56-60 sn/kare</span>
              </div>
            </div>
            <p className="sinema-bench-note">
              Harici GPU olmayan Intel laptopta EEVEE yerine Cycles CPU + OpenImageDenoise ile temiz sonuç
              alındı.
            </p>
          </article>
        </div>
      </section>

      {/* BÖLÜM 5: ÖRNEK ÇIKTILAR */}
      <section id="sinema-ornekler" className="bento-card sinema-section">
        <div className="sinema-section-head">
          <div>
            <span className="bento-section-eyebrow">4 · ÖRNEK ÇIKTILAR</span>
            <h2>Kodla Üretilen Gerçek Videolar</h2>
          </div>
          <span className="sinema-badge sinema-badge--accent">
            <Film size={12} /> Web &amp; Mobil Optimize
          </span>
        </div>

        <p className="sinema-section-desc">
          Aşağıda Katman 3&apos;te headless Blender ile üretilen 36 saniyelik ana sinematik kısa filmi ve kendi
          Windows bilgisayarımızda (Intel UHD 620) Katman 1 &amp; Katman 2 ile çıkardığımız yerel test demolarını
          doğrudan izleyebilirsin.
        </p>

        {/* Ana Sinematik Örnek: Escapement */}
        <article id="sinema-escapement" className="sinema-showcase-featured">
          <div className="sinema-showcase-head">
            <div>
              <span className="sinema-bench-layer">Ana Sinematik Örnek · Katman 3</span>
              <h3 className="sinema-showcase-title">Escapement (36 sn 3D Kısa Film)</h3>
            </div>
            <div className="sinema-showcase-meta">
              <span className="sinema-badge sinema-badge--accent">Headless Blender 5.2</span>
              <span className="sinema-badge">16:9 · 24 fps</span>
            </div>
          </div>

          <div className="sinema-player-frame">
            <video
              className="sinema-player-video sinema-player-video--16x9"
              controls
              playsInline
              preload="metadata"
              poster="/video/sinema/escapement-poster.jpg"
              src="/video/sinema/escapement.mp4"
            />
          </div>

          <p className="sinema-showcase-desc">
            Claude Code&apos;un Python yazarak Blender 5.2&apos;yi arka planda (headless) yönetip çıkardığı 36
            saniyelik 3D kısa film.
          </p>

          <div className="sinema-showcase-ref">
            <strong>Kaynak:</strong>
            <a
              href="https://github.com/Leonxlnx/escapement"
              target="_blank"
              rel="noopener noreferrer"
              className="sinema-repo-link"
            >
              Leonxlnx/escapement <ExternalLink size={12} />
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://github.com/Leonxlnx/escapement/releases/tag/v1.0"
              target="_blank"
              rel="noopener noreferrer"
              className="sinema-repo-link"
            >
              Video Release v1.0 <ExternalLink size={12} />
            </a>
          </div>
        </article>

        {/* Yerel Test Demoları (2'li Kart) */}
        <h3 className="sinema-subheading">
          <Cpu size={16} /> Kendi Bilgisayarımızdaki Yerel Test Demoları
        </h3>

        <div className="sinema-demos-grid">
          <article className="sinema-demo-card">
            <div className="sinema-demo-card-top">
              <div className="sinema-bench-top">
                <div>
                  <span className="sinema-bench-layer">Katman 1 · CineCode</span>
                  <h4 className="sinema-demo-title">5 sn 3D Ürün Reklamı</h4>
                </div>
                <span className="sinema-bench-pill sinema-bench-pill--green">1280×540</span>
              </div>

              <div className="sinema-demo-media-stage">
                <video
                  className="sinema-player-video sinema-player-video--scope"
                  controls
                  playsInline
                  preload="metadata"
                  poster="/video/sinema/cinecode-poster.jpg"
                  src="/video/sinema/cinecode-demo.mp4"
                />
              </div>

              <p className="sinema-demo-sub">
                Sıfır npm/pip paketiyle HTML5 Canvas + Three.js üzerinden sinemaskop oranında yerel olarak render
                alınan 3D ürün reklamı demosu.
              </p>
            </div>

            <div className="sinema-showcase-ref">
              <strong>Repo:</strong>
              <a
                href="https://github.com/sarpstar/cinecode"
                target="_blank"
                rel="noopener noreferrer"
                className="sinema-repo-link"
              >
                sarpstar/cinecode <ExternalLink size={12} />
              </a>
            </div>
          </article>

          <article className="sinema-demo-card">
            <div className="sinema-demo-card-top">
              <div className="sinema-bench-top">
                <div>
                  <span className="sinema-bench-layer">Katman 2 · Video-Shotcraft</span>
                  <h4 className="sinema-demo-title">5 sn SaaS Reklamı</h4>
                </div>
                <span className="sinema-bench-pill">16:9 · 30 fps</span>
              </div>

              <div className="sinema-demo-media-stage">
                <video
                  className="sinema-player-video sinema-player-video--16x9"
                  controls
                  playsInline
                  preload="metadata"
                  poster="/video/sinema/shotcraft-poster.jpg"
                  src="/video/sinema/shotcraft-demo.mp4"
                />
              </div>

              <p className="sinema-demo-sub">
                Remotion tabanlı hazır çekim reçeteleri ve ses efektleriyle yerel Windows ortamında üretilen 5
                saniyelik SaaS lansman demosu.
              </p>
            </div>

            <div className="sinema-showcase-ref">
              <strong>Repo:</strong>
              <a
                href="https://github.com/Vincentwei1021/video-shotcraft"
                target="_blank"
                rel="noopener noreferrer"
                className="sinema-repo-link"
              >
                Vincentwei1021/video-shotcraft <ExternalLink size={12} />
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* BÖLÜM 6: HIZLI KURULUM VE İLK YÖNETMEN PROMPT'U */}
      <section id="sinema-kurulum" className="bento-card sinema-section">
        <div className="sinema-section-head">
          <div>
            <span className="bento-section-eyebrow">5 · HIZLI KURULUM &amp; İLK PROMPT</span>
            <h2>Tek Tıkla Kopyala, Ajanına Ver</h2>
          </div>

          <div className="sinema-tabs" role="tablist" aria-label="AI aracı kurulum seçimi">
            <button
              type="button"
              role="tab"
              aria-selected={agentTab === 'claude'}
              className={`sinema-tab ${agentTab === 'claude' ? 'is-active' : ''}`}
              onClick={() => setAgentTab('claude')}
            >
              Claude Code
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={agentTab === 'codex'}
              className={`sinema-tab ${agentTab === 'codex' ? 'is-active' : ''}`}
              onClick={() => setAgentTab('codex')}
            >
              Codex CLI / Antigravity
            </button>
          </div>
        </div>

        <p className="sinema-section-desc">
          Kullandığın kodlama ajanına göre Katman 1 (<code className="sinema-inline-code">cinecode</code>) ve
          Katman 2 (<code className="sinema-inline-code">video-shotcraft</code>) skill&apos;lerini aşağıdaki tek
          blokla kurabilirsin. İstersen alttaki Evrensel AI <code className="sinema-inline-code">.md</code>{' '}
          dosyasını indirip doğrudan sohbete bırakarak tüm kurulumu ajanına da yaptırabilirsin.
        </p>

        {agentTab === 'claude' ? (
          <CodeBlock
            id="install-claude"
            label="bash · Claude Code Kurulumu (~/.claude/skills)"
            code={CLAUDE_INSTALL}
            copiedId={copiedId}
            onCopy={handleCopy}
          />
        ) : (
          <CodeBlock
            id="install-codex"
            label="bash · Codex CLI / Antigravity Kurulumu (~/.agents/skills)"
            code={CODEX_INSTALL}
            copiedId={copiedId}
            onCopy={handleCopy}
          />
        )}

        <CodeBlock
          id="install-blender"
          label="bash · Katman 3 (Opsiyonel: Headless Blender — Escapement)"
          code={BLENDER_INSTALL}
          copiedId={copiedId}
          onCopy={handleCopy}
        />

        <h3 className="sinema-subheading">
          <Film size={16} /> Kopyalanabilir Yönetmen Prompt&apos;u (Katman 1 · Ürün Reklamı)
        </h3>
        <PromptBlock
          id="prompt-director"
          label="Yönetmen Prompt'u · 10 sn Sinemaskop Ürün Reklamı"
          prompt={DIRECTOR_PROMPT}
          copiedId={copiedId}
          onCopy={handleCopy}
        />

        <h3 className="sinema-subheading">
          <Sparkles size={16} /> Bonus Prompt (Katman 2 · 15 sn SaaS Reels Tanıtımı)
        </h3>
        <PromptBlock
          id="prompt-saas"
          label="Video-Shotcraft Prompt'u · 9:16 SaaS Lansmanı"
          prompt={SAAS_PROMPT}
          copiedId={copiedId}
          onCopy={handleCopy}
        />

        <div className="sinema-rollback-note">
          <Trash2 size={17} style={{ flexShrink: 0, marginTop: 2, color: 'var(--muted)' }} />
          <div>
            <strong>Temiz Kaldırma (Rollback):</strong> Klonladığın{' '}
            <code className="sinema-inline-code">cinecode</code>,{' '}
            <code className="sinema-inline-code">video-shotcraft</code> veya{' '}
            <code className="sinema-inline-code">escapement</code> klasörlerini silmen yeterlidir. Sistem ayarı
            veya kayıt defteri girdisi bırakmaz.
          </div>
        </div>
      </section>

      {/* BÖLÜM 7: İNDİRİLEBİLİR EVRENSEL AI REHBERİ & ALT BİLGİ */}
      <section className="bento-card sinema-section">
        <div className="sinema-section-head">
          <div>
            <span className="bento-section-eyebrow">6 · EVRENSEL AI REHBERİ (.MD) &amp; KAYNAKLAR</span>
            <h2>Dosyayı İndir, Doğrudan Ajanına Ver</h2>
          </div>
        </div>

        <p className="sinema-section-desc">
          Aşağıdaki <code className="sinema-inline-code">.md</code> dosyası hem insanlar hem de AI ajanları
          (Claude Code, OpenAI Codex CLI, Google Antigravity, Cursor) için doğrudan yürütme protokolü içerir.
          Sohbete sürükleyip bırakman yeterli.
        </p>

        <div className="sinema-download-list">
          <a
            href="/downloads/kodla-sinematik-video-kurulum-rehberi.md"
            download="kodla-sinematik-video-kurulum-rehberi.md"
            className="sinema-download-item sinema-download-item--primary"
          >
            <div>
              <strong>kodla-sinematik-video-kurulum-rehberi.md</strong>
              <span>Evrensel AI Kurulum ve 3 Katmanlı Rehber · Markdown (8,7 KB)</span>
            </div>
            <Download size={18} style={{ color: 'var(--cobalt)', flexShrink: 0 }} />
          </a>

          <a
            href="https://github.com/sarpstar/cinecode"
            target="_blank"
            rel="noopener noreferrer"
            className="sinema-download-item"
          >
            <div>
              <strong>sarpstar/cinecode</strong>
              <span>Katman 1 sıfır paketli başlangıç motoru (GitHub)</span>
            </div>
            <ExternalLink size={18} style={{ color: 'var(--cobalt)', flexShrink: 0 }} />
          </a>
        </div>

        <p className="sinema-section-desc" style={{ fontSize: 13, color: 'var(--muted)' }}>
          Hazırlayan: <strong>Burak Öksüz</strong> (@burakoksuz.tech / @burakoksuz.ai)
        </p>
      </section>

      <section className="bento-card sinema-related-bar">
        <p>
          Pahalı ekran kartı olmadan 8 GB RAM&apos;le yerel yapay zekâ çalıştırma rehberini de inceleyebilirsin.
        </p>
        <button type="button" className="ec-btn-ghost" onClick={() => onNavigate('colibri')}>
          Colibri Yerel AI Rehberi <ArrowRight size={15} />
        </button>
      </section>
    </main>
  );
}
