import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  FileCode2,
  FileText,
  FolderOpen,
  GitBranch,
  Layers,
  Package,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { copyText } from './clipboard';
import {
  AI_ASSISTANT_PROMPT,
  ENV_TEMPLATE_TEXT,
  LOCAL_SETUP_COMMANDS,
  OPENREPLY_CAPABILITIES,
  OPENREPLY_CLOUD_STACK,
  OPENREPLY_DECISIONS,
  OPENREPLY_REALITIES,
  OPENREPLY_TRAPS,
  ORACLE_SETUP_COMMANDS,
  SETUP_ROADMAP_STAGES,
  SKILL_FOLDER_FILES,
  type OpenReplyTrap,
} from './openreplyData';
import './openreply.css';

interface OpenReplyPageProps {
  onBackHome: () => void;
  onNavigate: (id: string) => void;
}

type PortalTab = 'overview' | 'setup' | 'traps' | 'skill';
type SetupMode = 'cloud' | 'local' | 'meta' | 'env';
type TrapCategory = 'Tümü' | OpenReplyTrap['category'];
type AiToolKey = 'claude' | 'chatgpt' | 'gemini';

const AI_TOOL_GUIDES: Record<AiToolKey, { label: string; text: string }> = {
  claude: {
    label: 'Claude',
    text: 'Sohbette (+) ile SKILL.md ve references/ dosyalarını yükle. Claude Code’da klasörü .claude/skills/ içine koy.',
  },
  chatgpt: {
    label: 'ChatGPT',
    text: 'Sohbette (+) ile openreply-ai-skill.zip dosyasını doğrudan yükle veya içindeki .md dosyalarını bırak.',
  },
  gemini: {
    label: 'Gemini / Antigravity',
    text: 'Antigravity’de klasörü direkt aç; Gemini web’de (+) ile SKILL.md ve references/ dosyalarını ekle.',
  },
};

const TRAP_CATEGORIES: TrapCategory[] = [
  'Tümü',
  'Meta & Webhook',
  'Vercel & Redis',
  'Worker & Yerel',
  'DM & Follow Gate',
];

export default function OpenReplyPage({ onBackHome, onNavigate }: OpenReplyPageProps) {
  const [activeTab, setActiveTab] = useState<PortalTab>('overview');
  const [setupMode, setSetupMode] = useState<SetupMode>('cloud');
  const [trapFilter, setTrapFilter] = useState<TrapCategory>('Tümü');
  const [selectedFileIdx, setSelectedFileIdx] = useState(0);
  const [selectedAiTool, setSelectedAiTool] = useState<AiToolKey>('claude');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const detailsRef = useRef<HTMLDivElement | null>(null);

  const jumpToDetails = (tab: PortalTab) => {
    setActiveTab(tab);
    window.setTimeout(() => {
      detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const filteredTraps = useMemo(() => {
    if (trapFilter === 'Tümü') return OPENREPLY_TRAPS;
    return OPENREPLY_TRAPS.filter((t) => t.category === trapFilter);
  }, [trapFilter]);

  const activeSkillFile = SKILL_FOLDER_FILES[selectedFileIdx] ?? SKILL_FOLDER_FILES[0];

  const handleCopy = async (key: string, text: string) => {
    try {
      await copyText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((cur) => (cur === key ? null : cur));
      }, 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <main key="openreply-page" className="ec-shell ec-page-transition">
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} /> Ana sayfaya dön
        </button>
        <span>/</span>
        <span className="bento-keyword-pill">#KURULUM</span>
      </div>

      {/* HERO (Kısa & Net) */}
      <section className="ec-hero">
        <div className="ec-hero-head">
          <div className="ec-avatar-row">
            <img src="/avatar/profil.webp" alt="Burak Öksüz" className="ec-avatar" />
            <div className="ec-eyebrow-pill">
              <span className="ec-cobalt-dot" />
              <span>AÇIK KAYNAK · $0/AY · INSTAGRAM DM OTOMASYONU</span>
            </div>
          </div>

          <h1 className="ec-title">
            OpenReply <span className="ec-title-accent">Kurulum Portalı</span>
          </h1>

          <p className="ec-subtitle">
            ManyChat yerine $0 maliyetle çalışan açık kaynak Instagram DM otomasyonu. Aşağıdaki 3 adımla yapay zekaya
            kurdur.
          </p>

          <div className="ec-hero-cta-row">
            <a
              href="/downloads/openreply/openreply-ai-skill.zip"
              download="openreply-ai-skill.zip"
              className="ec-btn-cobalt"
            >
              <Package size={15} /> AI Skill İndir (.zip)
            </a>
            <button
              type="button"
              onClick={() => onNavigate('openreply-akis')}
              className="ec-btn-ghost"
            >
              <GitBranch size={15} /> Animasyonlu Akış Şeması <ArrowRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => jumpToDetails('overview')}
              className="ec-btn-ghost"
            >
              Detaylı Rehber <ArrowDown size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* QUICK START: AZ YAZI, NET 3 ADIM */}
      <section className="bento-card or-quickstart" aria-label="Hızlı başlangıç rehberi">
        <div className="or-qs-head">
          <div>
            <span className="bento-section-eyebrow">3 ADIMDA BAŞLA</span>
            <h2 className="bento-section-title" style={{ marginTop: 4 }}>
              Hangi dosya ne için, yapay zekaya nasıl verilir?
            </h2>
          </div>
          <span className="or-cost-pill">Kod bilmeden kurulabilir</span>
        </div>

        {/* Hangi dosya ne için? (Tek satır, net) */}
        <div className="or-qs-which">
          <div className="or-qs-file-choice or-qs-file-choice--primary">
            <div className="or-qs-file-info">
              <strong>Yapay zekayla kuracaksan → ZIP</strong>
              <span>Tüm kurulum talimatı, 4 rehber ve .env şablonu tek pakette.</span>
            </div>
            <a
              href="/downloads/openreply/openreply-ai-skill.zip"
              download="openreply-ai-skill.zip"
              className="ec-btn-cobalt"
              style={{ flexShrink: 0 }}
            >
              <Package size={15} /> ZIP İndir
            </a>
          </div>

          <div className="or-qs-file-choice">
            <div className="or-qs-file-info">
              <strong>Kendin okuyacaksan → MD / PDF</strong>
              <span>Adım adım yazılı rehber ve 12 hata çözümü.</span>
            </div>
            <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
              <a
                href="/downloads/openreply-rehberi.md"
                download="openreply-rehberi.md"
                className="ec-btn-ghost"
              >
                <Download size={14} /> MD
              </a>
              <a
                href="/downloads/openreply/openreply-kurulum-akisi.pdf"
                target="_blank"
                rel="noreferrer"
                className="ec-btn-ghost"
              >
                <FileText size={14} /> PDF
              </a>
            </div>
          </div>
        </div>

        {/* 3 Kısa Adım */}
        <div className="or-qs-steps">
          <div className="or-qs-step">
            <span className="or-qs-step-num">01 · İNDİR</span>
            <h3>ZIP’i indir ve çıkar</h3>
            <p>
              <code className="or-inline-code">openreply-ai-skill.zip</code> dosyasını klasöre çıkar.
            </p>
          </div>

          <div className="or-qs-step">
            <span className="or-qs-step-num">02 · YÜKLE</span>
            <h3>Kullandığın araca ver</h3>
            <div className="or-tool-pills" role="tablist" aria-label="Yapay zeka aracı seç">
              {(Object.keys(AI_TOOL_GUIDES) as AiToolKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={selectedAiTool === key}
                  className={`or-tool-pill ${selectedAiTool === key ? 'is-active' : ''}`}
                  onClick={() => setSelectedAiTool(key)}
                >
                  {AI_TOOL_GUIDES[key].label}
                </button>
              ))}
            </div>
            <div className="or-tool-instruction">{AI_TOOL_GUIDES[selectedAiTool].text}</div>
          </div>

          <div className="or-qs-step">
            <span className="or-qs-step-num">03 · BAŞLAT</span>
            <h3>Aşağıdaki komutu yapıştır</h3>
            <p>Asistan adım adım ilerler, şifrelerini asla sohbete yazdırmaz.</p>
          </div>
        </div>

        {/* Hazır Başlangıç Komutu */}
        <div className="or-code-box">
          <div className="or-code-head">
            <span className="or-code-title">Yapay Zekaya Yapıştıracağın Komut</span>
            <button
              type="button"
              className={`or-copy-dark ${copiedKey === 'qs-prompt' ? 'is-copied' : ''}`}
              onClick={() => handleCopy('qs-prompt', AI_ASSISTANT_PROMPT)}
            >
              {copiedKey === 'qs-prompt' ? <><Check size={13} /> Kopyalandı</> : <><Copy size={13} /> Kopyala</>}
            </button>
          </div>
          <pre>{AI_ASSISTANT_PROMPT}</pre>
        </div>

        {/* Detaylara Hızlı Geçiş Butonları */}
        <div className="or-qs-jumps">
          <span className="or-qs-jump-label">Detaylara git:</span>
          <button type="button" className="or-qs-jump-btn" onClick={() => jumpToDetails('overview')}>
            Nedir &amp; Mimari <ArrowDown size={12} />
          </button>
          <button type="button" className="or-qs-jump-btn" onClick={() => jumpToDetails('setup')}>
            Adım Adım Kurulum &amp; .env <ArrowDown size={12} />
          </button>
          <button type="button" className="or-qs-jump-btn" onClick={() => jumpToDetails('traps')}>
            12 Hata Çözümü <ArrowDown size={12} />
          </button>
          <button type="button" className="or-qs-jump-btn" onClick={() => jumpToDetails('skill')}>
            ZIP Klasör İçeriği <ArrowDown size={12} />
          </button>
          <button type="button" className="or-qs-jump-btn" onClick={() => onNavigate('openreply-akis')}>
            Animasyonlu Akış Şeması <ArrowRight size={12} />
          </button>
        </div>
      </section>

      {/* DETAYLAR BÖLÜMÜ (AŞAĞI TARAF) */}
      <div id="detaylar" ref={detailsRef} className="or-details-anchor" />

      {/* KPI STRIP */}
      <section className="or-kpi-grid" aria-label="Özet metrikler">
        <article className="bento-card or-kpi-card or-kpi-card--cobalt">
          <span className="or-kpi-label">Aylık Maliyet</span>
          <div className="or-kpi-val or-kpi-val--cobalt">$0</div>
          <span className="or-kpi-sub">Vercel + Neon + Redis + Oracle Free</span>
        </article>

        <article className="bento-card or-kpi-card">
          <span className="or-kpi-label">Güvenlik</span>
          <div className="or-kpi-val or-kpi-val--green">Resmi API</div>
          <span className="or-kpi-sub">Instagram Graph API · Şifre istemez</span>
        </article>

        <article className="bento-card or-kpi-card">
          <span className="or-kpi-label">Güvenli Hız Sınırı</span>
          <div className="or-kpi-val">90 DM/saat</div>
          <span className="or-kpi-sub">Meta limit 750 · Pratik güvenli eşik</span>
        </article>

        <article className="bento-card or-kpi-card">
          <span className="or-kpi-label">Kurulum Süresi</span>
          <div className="or-kpi-val">~40 dk</div>
          <span className="or-kpi-sub">AI Skill ile adım adım rehberlik</span>
        </article>
      </section>

      {/* PROMO BANNER TO INTERACTIVE FLOWCHART PAGE */}
      <article className="bento-card or-flow-banner">
        <div className="or-flow-banner-left">
          <span className="or-flow-banner-eyebrow">
            <Sparkles size={13} /> YENİ · CANLI SİMÜLASYONLU SAYFA
          </span>
          <h2>Sistemin tamamını animasyonlu akış şemasında izle</h2>
          <p>
            Bir Instagram yorumunun saniyeler içinde Meta Webhook, Vercel, Redis BullMQ, Oracle 7/24 Worker ve
            Follow Gate döngüsünden geçerek nasıl link DM’ine dönüştüğünü canlı simülasyonla incele.
          </p>
        </div>
        <button
          type="button"
          className="or-flow-banner-cta"
          onClick={() => onNavigate('openreply-akis')}
        >
          Akış Şemasını Aç <ArrowRight size={16} />
        </button>
      </article>

      {/* PORTAL TABS */}
      <div className="or-tabs-bar" role="tablist" aria-label="Doküman bölümleri">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'overview'}
          className={`ec-filter-pill ${activeTab === 'overview' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          1. Genel Bakış &amp; Makale
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'setup'}
          className={`ec-filter-pill ${activeTab === 'setup' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('setup')}
        >
          2. Adım Adım Kurulum &amp; .env
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'traps'}
          className={`ec-filter-pill ${activeTab === 'traps' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('traps')}
        >
          3. 12 Takılma Noktası <span>{OPENREPLY_TRAPS.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'skill'}
          className={`ec-filter-pill ${activeTab === 'skill' ? 'is-active' : ''}`}
          onClick={() => setActiveTab('skill')}
        >
          4. AI Skill &amp; Klasör İçeriği <span>{SKILL_FOLDER_FILES.length}</span>
        </button>
      </div>

      {/* =========================================================
          TAB 1: OVERVIEW & ENRICHED MD ARTICLE
          ========================================================= */}
      {activeTab === 'overview' && (
        <section className="or-section">
          {/* What is OpenReply + Safety + Capabilities */}
          <article className="bento-card">
            <span className="bento-section-eyebrow">OPENREPLY NEDİR, GÜVENLİ MİDİR?</span>
            <h2 className="bento-section-title" style={{ marginTop: 4 }}>
              Resmi Graph API ile şifresiz yorum → DM otomasyonu
            </h2>
            <p style={{ color: 'var(--secondary)', marginTop: 10, maxWidth: 860, lineHeight: 1.65 }}>
              OpenReply; <strong>Next.js, PostgreSQL (Prisma) ve Redis (BullMQ)</strong> üzerine kurulu, MIT lisanslı
              açık kaynak bir otomasyon sistemidir. Sizden Instagram şifrenizi istemez, arka planda tarayıcı açıp bot
              gibi tıklama yapmaz veya veri kazımaz. Tamamen <strong>Meta’nın resmi Instagram Graph API’sini</strong> ve
              webhook sistemini kullanır — yani ticari araçların kullandığı resmi izin altyapısının birebir aynısıdır.
            </p>

            <div className="or-cap-grid">
              {OPENREPLY_CAPABILITIES.map((cap) => (
                <div key={cap.id} className="or-cap-item">
                  <div className="or-cap-top">
                    <h3>{cap.title}</h3>
                    <span className="or-mini-tag">{cap.tag}</span>
                  </div>
                  <p>{cap.desc}</p>
                </div>
              ))}
            </div>
          </article>

          {/* Reality Check */}
          <article className="bento-card">
            <span className="bento-section-eyebrow">İŞİN GERÇEĞİ</span>
            <h2 className="bento-section-title" style={{ marginTop: 4 }}>
              “İndir çalıştır” mı, yoksa perde arkasında ne istiyor?
            </h2>
            <p style={{ color: 'var(--secondary)', marginTop: 8, marginBottom: 16 }}>
              Sosyal medyada “Bedava ManyChat alternatifi!” diye anlatılan birçok araç gibi OpenReply da tek tıkla
              kurulan bir şey değil. Başlamadan önce şu 3 gerçeği net bilmek zaman kazandırır:
            </p>

            <div className="or-grid-3">
              {OPENREPLY_REALITIES.map((item) => (
                <div key={item.num} className="or-reality-card">
                  <span className="or-reality-num">{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </article>

          {/* 3 Decisions Before Starting (Added from SKILL.md analysis) */}
          <article className="bento-card">
            <span className="bento-section-eyebrow">BAŞLANGIÇ KARAR AĞACI</span>
            <h2 className="bento-section-title" style={{ marginTop: 4 }}>
              Kuruluma başlamadan önce vereceğin 3 karar
            </h2>
            <div className="or-grid-3" style={{ marginTop: 14 }}>
              {OPENREPLY_DECISIONS.map((dec) => (
                <div key={dec.num} className="or-reality-card" style={{ background: 'var(--card)' }}>
                  <span className="or-reality-num">{dec.num}</span>
                  <h3>{dec.title}</h3>
                  {dec.options.map((opt) => (
                    <div key={opt.label} className={`or-decision-opt ${opt.recommended ? 'is-rec' : ''}`}>
                      <div className="or-decision-opt-head">
                        <span>{opt.label}</span>
                        {opt.recommended && <span className="or-mini-tag">Önerilen</span>}
                      </div>
                      <p>{opt.desc}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </article>

          {/* $0 7/24 Cloud Architecture Table */}
          <article className="bento-card">
            <div className="bento-section-head" style={{ marginBottom: 8 }}>
              <div>
                <span className="bento-section-eyebrow">$0 MALİYETLE 7/24 BULUT MİMARİSİ</span>
                <h2 className="bento-section-title">4 ücretsiz servisi Frankfurt bölgesinde birleştir</h2>
              </div>
              <button
                type="button"
                className="bento-btn-secondary"
                onClick={() => onNavigate('openreply-akis')}
              >
                Canlı Akışta Gör <ArrowRight size={14} />
              </button>
            </div>

            <div className="or-table-wrap">
              <table className="or-table">
                <thead>
                  <tr>
                    <th>Katman</th>
                    <th>Ücretsiz Servis</th>
                    <th>Bölge</th>
                    <th>Maliyet</th>
                    <th>Görevi &amp; Kritik Not</th>
                  </tr>
                </thead>
                <tbody>
                  {OPENREPLY_CLOUD_STACK.map((row) => (
                    <tr key={row.layer}>
                      <td><strong>{row.layer}</strong></td>
                      <td><strong>{row.service}</strong></td>
                      <td style={{ color: 'var(--secondary)' }}>{row.region}</td>
                      <td><span className="or-cost-pill">{row.cost}</span></td>
                      <td>
                        <div>{row.role}</div>
                        <small style={{ color: 'var(--muted)' }}>{row.note}</small>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="or-grid-2" style={{ marginTop: 18 }}>
              <div className="or-callout or-callout--cobalt">
                <strong><ShieldCheck size={16} /> Altın Senkronizasyon Kuralı</strong>
                <p>
                  Web (Vercel) ve Worker (Oracle VM) <strong>birebir aynı</strong>{' '}
                  <code className="or-inline-code">DATABASE_URL</code>,{' '}
                  <code className="or-inline-code">REDIS_URL</code>,{' '}
                  <code className="or-inline-code">NEXTAUTH_URL</code> ve 64 hex karakterlik{' '}
                  <code className="or-inline-code">ENCRYPTION_KEY</code> değerlerini kullanmalıdır.
                </p>
              </div>
              <div className="or-callout or-callout--warn">
                <strong><AlertTriangle size={16} /> Hız Sınırı &amp; Tester Rolü</strong>
                <p>
                  Meta resmi limiti saatte 750 DM olsa da Instagram pratikte 85–134 yeni sohbette geçici kısıt
                  uygulayabilir; <code className="or-inline-code">COMMENT_DM_MAX_PER_HOUR=90</code> idealdir. Test
                  bitince de kendini <strong>Instagram Tester</strong> rolünden asla çıkarma.
                </p>
              </div>
            </div>
          </article>

          {/* Who Should / Shouldn't */}
          <div className="or-grid-2">
            <article className="bento-card">
              <div className="or-callout or-callout--green" style={{ height: '100%' }}>
                <strong><Check size={16} /> Kimler Kurmalı?</strong>
                <p>
                  Aylık dolar bazlı DM otomasyonu aboneliği ödemek istemeyen, temel teknik adımları (veya bu sayfadaki
                  AI Skill paketiyle bir yapay zeka asistanının yönlendirmesini) takip edebilen içerik üreticileri ve
                  geliştiriciler.
                </p>
              </div>
            </article>
            <article className="bento-card">
              <div className="or-callout" style={{ height: '100%' }}>
                <strong><Layers size={16} /> Kimler Kurmamalı?</strong>
                <p>
                  Hiçbir developer paneli, ortam değişkeni veya sunucu ayarıyla uğraşmadan 2 dakikada hazır arayüz
                  isteyenler için ücretli SaaS araçlar hâlâ daha zahmetsizdir.
                </p>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* =========================================================
          TAB 2: STEP-BY-STEP SETUP (CLOUD / LOCAL / META / .ENV)
          ========================================================= */}
      {activeTab === 'setup' && (
        <section className="or-section">
          <div className="ec-filters" role="tablist" aria-label="Kurulum modu seçimi">
            <button
              type="button"
              role="tab"
              aria-selected={setupMode === 'cloud'}
              className={`ec-filter-pill ${setupMode === 'cloud' ? 'is-active' : ''}`}
              onClick={() => setSetupMode('cloud')}
            >
              7/24 Ücretsiz Bulut ($0)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={setupMode === 'meta'}
              className={`ec-filter-pill ${setupMode === 'meta' ? 'is-active' : ''}`}
              onClick={() => setSetupMode('meta')}
            >
              Meta Unified Login (6 Adım)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={setupMode === 'local'}
              className={`ec-filter-pill ${setupMode === 'local' ? 'is-active' : ''}`}
              onClick={() => setSetupMode('local')}
            >
              Yerel Test (Windows / macOS)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={setupMode === 'env'}
              className={`ec-filter-pill ${setupMode === 'env' ? 'is-active' : ''}`}
              onClick={() => setSetupMode('env')}
            >
              .env Şablonu
            </button>
          </div>

          {setupMode === 'cloud' && (
            <>
              <div className="or-grid-2">
                {SETUP_ROADMAP_STAGES.map((stage) => (
                  <article key={stage.id} className="bento-card">
                    <div className="or-trap-top" style={{ marginBottom: 8 }}>
                      <span className="bento-keyword-pill">AŞAMA {stage.stageNum}</span>
                      <span className="or-mini-tag">{stage.duration}</span>
                    </div>
                    <h3 style={{ margin: '0 0 6px 0', fontSize: 17 }}>{stage.title}</h3>
                    <p style={{ margin: '0 0 12px 0', fontSize: 13.5, color: 'var(--secondary)' }}>{stage.summary}</p>
                    <ul className="orf-checklist" style={{ marginBottom: 12 }}>
                      {stage.checklist.map((item) => (
                        <li key={item}>
                          <span className="orf-check-bullet"><Check size={12} /></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="or-callout or-callout--warn">
                      <strong><AlertTriangle size={14} /> Dikkat</strong>
                      <p>{stage.trapNote}</p>
                    </div>
                  </article>
                ))}
              </div>

              <article className="bento-card">
                <span className="bento-section-eyebrow">ORACLE ALWAYS FREE VM · TEK SEFERDE KOMUTLAR</span>
                <h3 style={{ margin: '4px 0 12px 0', fontSize: 18 }}>Ubuntu 24.04 + 1 GB Swap + Node 22 + pm2 Worker</h3>
                <div className="or-code-box">
                  <div className="or-code-head">
                    <span className="or-code-title">bash · Oracle Cloud VM (SSH)</span>
                    <button
                      type="button"
                      className={`or-copy-dark ${copiedKey === 'oracle' ? 'is-copied' : ''}`}
                      onClick={() => handleCopy('oracle', ORACLE_SETUP_COMMANDS)}
                    >
                      {copiedKey === 'oracle' ? <><Check size={13} /> Kopyalandı</> : <><Copy size={13} /> Kopyala</>}
                    </button>
                  </div>
                  <pre>{ORACLE_SETUP_COMMANDS}</pre>
                </div>
              </article>
            </>
          )}

          {setupMode === 'meta' && (
            <article className="bento-card">
              <span className="bento-section-eyebrow">EKİM 2026+ META DEVELOPER PANELİ</span>
              <h2 className="bento-section-title" style={{ marginTop: 4 }}>
                Unified Login, Business Portfolio &amp; 3 Webhook İzni
              </h2>
              <p style={{ color: 'var(--secondary)', marginTop: 8, marginBottom: 18 }}>
                Yeni Meta uygulamalarında eski “Instagram Login” ekranı kaldırıldı. Tüm bağlantı aşağıdaki 6 adımla
                <strong> Unified Login</strong> üzerinden kurulur:
              </p>

              <div className="or-grid-2">
                <div className="or-reality-card">
                  <span className="or-reality-num">ADIM 01 · GİZLİ FİLTRE</span>
                  <h3>Business App &amp; Use Case Seçimi</h3>
                  <p>
                    <code className="or-inline-code">developers.facebook.com/apps</code> → <strong>Business</strong> tipi
                    uygulama aç. Sol filtreden varsayılan <em>Featured (6)</em> yerine <strong>All (20)</strong> veya{' '}
                    <strong>Business messaging (3)</strong> seçip <strong>Manage messaging &amp; content on Instagram</strong> ekle.
                  </p>
                </div>
                <div className="or-reality-card">
                  <span className="or-reality-num">ADIM 02 · PORTFOLIO</span>
                  <h3>Business Portfolio Zorunluluğu</h3>
                  <p>
                    <em>API setup with Unified login</em> ekranındaki sarı uyarıda{' '}
                    <code className="or-inline-code">+ Business portfolio</code> butonuna basıp mevcut işletme portföyünü
                    bağla (veya yeni oluştur).
                  </p>
                </div>
                <div className="or-reality-card">
                  <span className="or-reality-num">ADIM 03 · REDIRECT &amp; CONFIG</span>
                  <h3>Redirect URL &amp; Configuration ID</h3>
                  <p>
                    <code className="or-inline-code">https://&lt;DOMAIN&gt;/api/instagram/callback</code> adresini kaydet
                    (sonda <code className="or-inline-code">/</code> olmadan) ve <em>Create new configuration</em> ile{' '}
                    <code className="or-inline-code">META_LOGIN_CONFIG_ID</code> al.
                  </p>
                </div>
                <div className="or-reality-card">
                  <span className="or-reality-num">ADIM 04 · İZİN TUZAĞI</span>
                  <h3>business_management İznini Önce Ekle</h3>
                  <p>
                    Önce <em>Permissions and features</em> sekmesinden <code className="or-inline-code">business_management</code>{' '}
                    yanındaki <strong>+ Ekle</strong>’ye bas. Sonra <em>Facebook Login for Business → Configurations → Edit</em>{' '}
                    içinde bu izni seçip <code className="or-inline-code">ads_*</code> tiklerini kaldır.
                  </p>
                </div>
                <div className="or-reality-card">
                  <span className="or-reality-num">ADIM 05 · TESTER KURALI</span>
                  <h3>Instagram Tester Ekle &amp; Telefondan Onayla</h3>
                  <p>
                    <em>App roles → Roles → Instagram Tester</em> ile kendi İşletme/İçerik Üreticisi hesabını ekle,
                    telefondaki Instagram’dan <em>Tester invites</em> davetini kabul et. Test bitince de rolü asla silme!
                  </p>
                </div>
                <div className="or-reality-card">
                  <span className="or-reality-num">ADIM 06 · 3 WEBHOOK &amp; LIVE</span>
                  <h3>comments + messages + messaging_postbacks</h3>
                  <p>
                    Callback URL <code className="or-inline-code">https://&lt;DOMAIN&gt;/api/webhook</code> doğrula,
                    üç alana da abone ol. <em>App settings → Basic</em> içinde <code className="or-inline-code">/privacy</code>,{' '}
                    <code className="or-inline-code">/terms</code>, <code className="or-inline-code">/data-deletion</code>{' '}
                    girip uygulamayı <strong>Live</strong> yap.
                  </p>
                </div>
              </div>
            </article>
          )}

          {setupMode === 'local' && (
            <article className="bento-card">
              <span className="bento-section-eyebrow">WINDOWS &amp; MACOS · DOCKER + CLOUDFLARED</span>
              <h2 className="bento-section-title" style={{ marginTop: 4 }}>
                Bilgisayarda hızlı yerel test kurulumu
              </h2>
              <p style={{ color: 'var(--secondary)', marginTop: 8, marginBottom: 16 }}>
                Bilgisayar açık olduğu sürece $0 maliyetle test etmek ve demo kaydı almak için Docker Desktop +
                <code className="or-inline-code">cloudflared</code> HTTPS tüneli yeterlidir.
              </p>

              <div className="or-code-box" style={{ marginBottom: 16 }}>
                <div className="or-code-head">
                  <span className="or-code-title">terminal · Yerel Kurulum Akışı</span>
                  <button
                    type="button"
                    className={`or-copy-dark ${copiedKey === 'local' ? 'is-copied' : ''}`}
                    onClick={() => handleCopy('local', LOCAL_SETUP_COMMANDS)}
                  >
                    {copiedKey === 'local' ? <><Check size={13} /> Kopyalandı</> : <><Copy size={13} /> Kopyala</>}
                  </button>
                </div>
                <pre>{LOCAL_SETUP_COMMANDS}</pre>
              </div>

              <div className="or-grid-2">
                <div className="or-callout or-callout--warn">
                  <strong><Terminal size={15} /> Neden next dev değil next start?</strong>
                  <p>
                    Turbopack dev modundaki çok parçalı JS dosyaları tünel üzerinden takılıp paneli boş gri kutularda
                    bırakabiliyor. <code className="or-inline-code">npm run build &amp;&amp; npm run start</code> sorunu
                    kökten çözer.
                  </p>
                </div>
                <div className="or-callout or-callout--cobalt">
                  <strong><ShieldCheck size={15} /> Sağlık Kontrolü (/api/health)</strong>
                  <p>
                    <code className="or-inline-code">https://&lt;TUNEL&gt;/api/health</code> açıldığında{' '}
                    <code className="or-inline-code">status: "ok"</code>, <code className="or-inline-code">database: ok</code>,{' '}
                    <code className="or-inline-code">redis: ok</code> ve <code className="or-inline-code">worker.healthy: true</code>{' '}
                    görmelisin.
                  </p>
                </div>
              </div>
            </article>
          )}

          {setupMode === 'env' && (
            <article className="bento-card">
              <div className="bento-section-head" style={{ marginBottom: 12 }}>
                <div>
                  <span className="bento-section-eyebrow">ORTAM DEĞİŞKENİ ŞABLONU</span>
                  <h2 className="bento-section-title">Web ve Worker için eksiksiz .env.template</h2>
                </div>
                <a
                  href="/downloads/openreply/env.template"
                  download="env.template"
                  className="bento-btn-secondary"
                >
                  <Download size={14} /> env.template İndir
                </a>
              </div>

              <div className="or-code-box">
                <div className="or-code-head">
                  <span className="or-code-title">.env · Web (Vercel) &amp; Worker (Oracle)</span>
                  <button
                    type="button"
                    className={`or-copy-dark ${copiedKey === 'env' ? 'is-copied' : ''}`}
                    onClick={() => handleCopy('env', ENV_TEMPLATE_TEXT)}
                  >
                    {copiedKey === 'env' ? <><Check size={13} /> Kopyalandı</> : <><Copy size={13} /> Kopyala</>}
                  </button>
                </div>
                <pre>{ENV_TEMPLATE_TEXT}</pre>
              </div>
            </article>
          )}
        </section>
      )}

      {/* =========================================================
          TAB 3: 12 REAL-WORLD TROUBLESHOOTING TRAPS
          ========================================================= */}
      {activeTab === 'traps' && (
        <section className="or-section">
          <div className="ec-filters" role="tablist" aria-label="Hata kategorisi">
            {TRAP_CATEGORIES.map((cat) => {
              const count =
                cat === 'Tümü'
                  ? OPENREPLY_TRAPS.length
                  : OPENREPLY_TRAPS.filter((t) => t.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={trapFilter === cat}
                  className={`ec-filter-pill ${trapFilter === cat ? 'is-active' : ''}`}
                  onClick={() => setTrapFilter(cat)}
                >
                  {cat} <span>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="or-traps-grid">
            {filteredTraps.map((trap) => (
              <article key={trap.id} className="bento-card or-trap-card">
                <div className="or-trap-top">
                  <span className="or-mini-tag">
                    #{String(trap.id).padStart(2, '0')} · {trap.category}
                  </span>
                  <span
                    className={`or-severity-badge ${
                      trap.severity === 'Kritik'
                        ? 'or-severity-badge--critical'
                        : 'or-severity-badge--warn'
                    }`}
                  >
                    {trap.severity}
                  </span>
                </div>

                <h3>{trap.symptom}</h3>
                <p className="or-trap-meta">
                  <strong>Neden oluyor:</strong> {trap.cause}
                </p>

                <div className="or-trap-fix">
                  <strong><Wrench size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />Kesin Çözüm:</strong>{' '}
                  {trap.fix}
                </div>

                {trap.code && (
                  <div className="or-code-box" style={{ padding: '10px 12px' }}>
                    <div className="or-code-head" style={{ marginBottom: 6, paddingBottom: 6 }}>
                      <span className="or-code-title">komut / değer</span>
                      <button
                        type="button"
                        className={`or-copy-dark ${copiedKey === `trap-${trap.id}` ? 'is-copied' : ''}`}
                        onClick={() => handleCopy(`trap-${trap.id}`, trap.code!)}
                      >
                        {copiedKey === `trap-${trap.id}` ? <><Check size={12} /> Kopyalandı</> : <><Copy size={12} /> Kopyala</>}
                      </button>
                    </div>
                    <pre>{trap.code}</pre>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* =========================================================
          TAB 4: AI SKILL PACK & FOLDER EXPLORER
          ========================================================= */}
      {activeTab === 'skill' && (
        <section className="or-section">
          {/* AI Assistant Starter Prompt */}
          <article className="bento-card">
            <span className="bento-section-eyebrow">CLAUDE · CODEX · ANTIGRAVITY · GEMINI</span>
            <h2 className="bento-section-title" style={{ marginTop: 4 }}>
              Yapay zeka asistanına tek tıkla kurdur
            </h2>
            <p style={{ color: 'var(--secondary)', marginTop: 8, marginBottom: 14 }}>
              Aşağıdaki <code className="or-inline-code">openreply-ai-skill.zip</code> paketini indirip aç; içindeki{' '}
              <code className="or-inline-code">SKILL.md</code> ve <code className="or-inline-code">references/</code>{' '}
              klasörünü yapay zeka asistanına verip şu başlangıç komutunu gönder:
            </p>

            <div className="or-code-box">
              <div className="or-code-head">
                <span className="or-code-title">AI Asistan Başlangıç Promptu</span>
                <button
                  type="button"
                  className={`or-copy-dark ${copiedKey === 'ai-prompt' ? 'is-copied' : ''}`}
                  onClick={() => handleCopy('ai-prompt', AI_ASSISTANT_PROMPT)}
                >
                  {copiedKey === 'ai-prompt' ? <><Check size={13} /> Kopyalandı</> : <><Copy size={13} /> Kopyala</>}
                </button>
              </div>
              <pre>{AI_ASSISTANT_PROMPT}</pre>
            </div>
          </article>

          {/* Interactive Folder Contents Explorer */}
          <article className="bento-card">
            <div className="bento-section-head" style={{ marginBottom: 14 }}>
              <div>
                <span className="bento-section-eyebrow">KLASÖR İÇERİĞİ ÖNİZLEME</span>
                <h2 className="bento-section-title">openreply-ai-skill.zip içinde neler var?</h2>
              </div>
              <a
                href="/downloads/openreply/openreply-ai-skill.zip"
                download="openreply-ai-skill.zip"
                className="ec-btn-cobalt"
              >
                <Download size={15} /> Paketi İndir (.zip)
              </a>
            </div>

            <div className="or-folder-layout">
              <div className="or-folder-list" role="tablist" aria-label="Skill klasör dosyaları">
                {SKILL_FOLDER_FILES.map((file, idx) => (
                  <button
                    key={file.path}
                    type="button"
                    role="tab"
                    aria-selected={selectedFileIdx === idx}
                    className={`or-folder-item ${selectedFileIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setSelectedFileIdx(idx)}
                  >
                    <div className="or-folder-item-left">
                      <span className="or-folder-item-name">
                        <FileCode2 size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                        {file.name}
                      </span>
                      <span className="or-folder-item-path">{file.folder}</span>
                    </div>
                    <span className="or-mini-tag">{file.badge}</span>
                  </button>
                ))}
              </div>

              <div className="or-folder-preview">
                <div className="or-callout or-callout--cobalt">
                  <strong><FolderOpen size={15} /> {activeSkillFile.path}</strong>
                  <p>{activeSkillFile.summary}</p>
                </div>
                <div className="or-code-box">
                  <div className="or-code-head">
                    <span className="or-code-title">{activeSkillFile.path}</span>
                    <button
                      type="button"
                      className={`or-copy-dark ${copiedKey === activeSkillFile.path ? 'is-copied' : ''}`}
                      onClick={() => handleCopy(activeSkillFile.path, activeSkillFile.content)}
                    >
                      {copiedKey === activeSkillFile.path ? (
                        <><Check size={13} /> Kopyalandı</>
                      ) : (
                        <><Copy size={13} /> İçeriği Kopyala</>
                      )}
                    </button>
                  </div>
                  <pre>{activeSkillFile.content}</pre>
                </div>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* BOTTOM DOWNLOAD & CROSS-LINK CARDS */}
      <section className="td-bottom-grid">
        <article className="bento-card td-bottom-card">
          <span className="bento-keyword-pill">#KURULUM · DOSYALAR</span>
          <h3>Tüm portal dosyalarını indir</h3>
          <p>
            AI Skill paketi (.zip), zenginleştirilmiş Türkçe Markdown rehberi (.md), kurulum PDF’i ve{' '}
            <code className="or-inline-code">env.template</code> dosyası tek tıkla elinin altında.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 'auto' }}>
            <a
              href="/downloads/openreply/openreply-ai-skill.zip"
              download="openreply-ai-skill.zip"
              className="ec-btn-cobalt"
            >
              <Package size={15} /> openreply-ai-skill.zip
            </a>
            <a
              href="/downloads/openreply-rehberi.md"
              download="openreply-rehberi.md"
              className="ec-btn-ghost"
            >
              <Download size={15} /> openreply-rehberi.md
            </a>
          </div>
        </article>

        <article className="bento-card td-bottom-card td-bottom-card--accent">
          <span className="bento-keyword-pill">#KURULUM · CANLI AKIŞ</span>
          <h3>Animasyonlu İnteraktif Akış Şemasını Keşfet</h3>
          <p>
            Yorumdan Follow Gate’e, <code className="or-inline-code">messaging_postbacks</code> döngüsünden tıklama
            takibine kadar tüm OpenReply mimarisini canlı animasyonla adım adım izle.
          </p>
          <button
            type="button"
            className="ec-btn-cobalt"
            onClick={() => onNavigate('openreply-akis')}
            style={{ alignSelf: 'flex-start', marginTop: 'auto' }}
          >
            <GitBranch size={15} /> Akış Şeması Sayfasına Git <ArrowRight size={15} />
          </button>
        </article>
      </section>
    </main>
  );
}
