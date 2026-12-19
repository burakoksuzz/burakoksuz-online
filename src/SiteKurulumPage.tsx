import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Layers,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { SITE_PROFILE } from './siteData';
import './site-kurulum.css';

interface SiteKurulumPageProps {
  onBackHome: () => void;
}

const GUIDE_MD_URL = '/downloads/claude-3-katman-site-kurulum-rehberi.md';
const GUIDE_MD_FILENAME = 'claude-3-katman-site-kurulum-rehberi.md';

const ARCHITECTURE_CARDS = [
  {
    id: 'layer-1',
    tag: '1. Katman · Referans',
    title: 'Taste Skill',
    meta: '126.876 ★ · MIT',
    desc: 'Kafasına göre değil gerçek tasarım referansları, palet ve düzen kurallarıyla başlar.',
    optional: false,
    links: [
      {
        label: 'Leonxlnx/taste-skill',
        url: 'https://github.com/Leonxlnx/taste-skill',
      },
    ],
  },
  {
    id: 'layer-2',
    tag: '2. Katman · Detay',
    title: 'Emil Kowalski Skills + Impeccable',
    meta: '63.606 ★ · 123.675 ★',
    desc: 'Tipografi, boşluk hiyerarşisi, doğal mikro animasyonlar ve yapay zeka klişesi denetimi ekler.',
    optional: false,
    links: [
      {
        label: 'emilkowalski/skills',
        url: 'https://github.com/emilkowalski/skills',
      },
      {
        label: 'pbakaus/impeccable',
        url: 'https://github.com/pbakaus/impeccable',
      },
    ],
  },
  {
    id: 'layer-3',
    tag: '3. Katman · Kontrol',
    title: 'Playwright CLI',
    meta: '15.706 ★ · Apache-2.0',
    desc: 'Ajan siteyi tarayıcıda kendisi açar, 4 ekran genişliğinde kontrol eder ve taşan/bozuk yerleri sen söylemeden düzeltir.',
    optional: false,
    links: [
      {
        label: 'microsoft/playwright-cli',
        url: 'https://github.com/microsoft/playwright-cli',
      },
    ],
  },
  {
    id: 'layer-optional',
    tag: 'İsteğe Bağlı',
    title: 'Figma MCP',
    meta: 'Resmi eklenti · Ücretsiz Starter planda ayda 6 çağrı',
    desc: 'Hazır Figma çerçeven varsa ajan doğrudan o tasarımı baz alarak kodlar.',
    optional: true,
    links: [
      {
        label: 'figma/mcp-server-guide',
        url: 'https://github.com/figma/mcp-server-guide',
      },
    ],
  },
];

const COMMAND_BLOCKS = [
  {
    id: 'cmd-1',
    label: '1. Katman · Taste Skill',
    comment: '# 1. Taste Skill: tasarım referansı, gerçek görsel kullanımı ve kalite kapısı',
    command: 'npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"',
  },
  {
    id: 'cmd-2a',
    label: '2a. Katman · Emil Kowalski Skills',
    comment: '# 2a. Emil Kowalski skills: doğal animasyon ve etkileşim kuralları',
    command: 'npx skills@latest add emilkowalski/skills',
  },
  {
    id: 'cmd-2b',
    label: '2b. Katman · Impeccable',
    comment: '# 2b. Impeccable: tasarım eleştirisi, denetim ve yapay zeka klişesi temizleyici',
    command: 'npx impeccable install',
  },
  {
    id: 'cmd-3',
    label: '3. Katman · Playwright CLI',
    comment: '# 3. Playwright CLI: ajan siteyi tarayıcıda açıp test eder ve bozuk yeri düzeltir',
    command: `npm install -g @playwright/cli@latest\nplaywright-cli install --skills`,
  },
  {
    id: 'cmd-figma',
    label: 'İsteğe Bağlı · Figma MCP (Claude Code)',
    comment: '# İsteğe bağlı - Figma MCP (Claude Code):',
    command: 'claude plugin install figma@claude-plugins-official',
  },
];

const ALL_COMMANDS_TEXT = `# 1. Taste Skill: tasarım referansı, gerçek görsel kullanımı ve kalite kapısı
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"

# 2a. Emil Kowalski skills: doğal animasyon ve etkileşim kuralları
npx skills@latest add emilkowalski/skills

# 2b. Impeccable: tasarım eleştirisi, denetim ve yapay zeka klişesi temizleyici
npx impeccable install

# 3. Playwright CLI: ajan siteyi tarayıcıda açıp test eder ve bozuk yeri düzeltir
npm install -g @playwright/cli@latest
playwright-cli install --skills

# İsteğe bağlı - Figma MCP (Claude Code):
claude plugin install figma@claude-plugins-official`;

const PRODUCTION_PROMPT = `[İşin / projen] için bir web sitesi kur. [Ne yaptığını ve kime hitap ettiğini tek cümleyle yaz.]

1. design-taste-frontend (taste skill) akışını baştan sona uygula: başlangıç şablonundan ilerle, düzeni, renk paletini ve tipografiyi bu kurallara göre kur, kalite kapısından 0 hata ile geçene kadar düzelt.
2. ./media klasöründeki kendi görsellerimi (fotoğraflar, ürün çekimleri, önceki işler) merkeze al. Stok dolgu görsel kullanma.
3. Tüm animasyon ve etkileşim durumlarında Emil Kowalski'nin emil-design-eng ve apple-design kurallarını uygula: easing, süreler, basma hissi (press state) ve reduced motion desteği.
4. Impeccable ile puanlı tasarım eleştirisi çalıştır, en önemli sorunları çöz, cilala ve son denetimi yap. Klişe dedektörü temiz çıkana kadar devam et.
5. Eğer sana bir Figma bağlantısı verirsem Figma MCP üzerinden o çerçeveyi baz al.
6. Sayfayı playwright-cli ile 1440, 1024, 768 ve 390 px genişliklerde kontrol et: yatay taşma olmasın, 0 konsol hatası, kesilen yazı kalmasın, tüm görseller yüklensin. Her genişlikte ekran görüntüsü al, görselleri incele, sorun varsa düzelt ve temiz olana kadar tekrarla.`;

const BEFORE_ITEMS = [
  'Klasik mor-mavi veya krem şablon, ince italik serif başlıklar',
  "Her sitede aynı hap butonlar ve sahte telefon mockup'ı",
  'Yan yana dizilmiş 4 pastel kart, mobilde taşan veya kırılan alanlar',
];

const AFTER_ITEMS = [
  'Gerçek tasarım referansı ve kendi görsellerinle kurulan özgün düzen',
  'Tutarlı boşluk, okunaklı tipografi ve doğal mikro animasyonlar',
  'Ajanın 4 ekran genişliğinde açıp taşan/bozuk yerleri kendisinin düzeltmesi',
];

type CopyStatus = 'idle' | 'copied' | 'failed';

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0;pointer-events:none';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return legacyCopy(text);
    }
  }
  return legacyCopy(text);
}

function useCopyState() {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const [announcement, setAnnouncement] = useState('');
  const timerRef = useRef<number | null>(null);
  const lastMsgRef = useRef('');

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const triggerCopy = async (text: string) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    const ok = await copyTextToClipboard(text);
    let message = ok ? 'Kopyalandı' : 'Kopyalanamadı';
    if (message === lastMsgRef.current) message += '\u00A0';
    lastMsgRef.current = message;

    setStatus(ok ? 'copied' : 'failed');
    setAnnouncement(message);

    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
      setAnnouncement('');
    }, 2000);
  };

  return { status, announcement, triggerCopy };
}

function CommandBlock({
  label,
  comment,
  command,
}: {
  label: string;
  comment: string;
  command: string;
}) {
  const { status, announcement, triggerCopy } = useCopyState();

  return (
    <div className="sk-codebox">
      <div className="sk-codebox-bar">
        <span className="sk-codebox-label">
          <Terminal size={13} aria-hidden="true" />
          <span>{label}</span>
        </span>
        <span className="sk-copy-wrap">
          <button
            type="button"
            className="sk-copy-btn"
            onClick={() => triggerCopy(command)}
            data-copied={status === 'copied' ? '' : undefined}
            data-failed={status === 'failed' ? '' : undefined}
            aria-label={`${label} komutunu kopyala`}
          >
            {status === 'copied' ? (
              <Check size={13} aria-hidden="true" />
            ) : status === 'failed' ? (
              <AlertCircle size={13} aria-hidden="true" />
            ) : (
              <Copy size={13} aria-hidden="true" />
            )}
            <span>
              {status === 'copied' ? 'Kopyalandı' : status === 'failed' ? 'Hata' : 'Kopyala'}
            </span>
          </button>
          <span className="sk-sr-only" role="status">
            {announcement}
          </span>
        </span>
      </div>
      <pre tabIndex={0}>
        <code>
          <span className="sk-code-comment">{comment}</span>
          {'\n'}
          {command}
        </code>
      </pre>
    </div>
  );
}

export default function SiteKurulumPage({ onBackHome }: SiteKurulumPageProps) {
  const heroPromptCopy = useCopyState();
  const allCommandsCopy = useCopyState();
  const promptBlockCopy = useCopyState();

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Yapay Zeka Gibi Görünmeyen Web Siteleri · 3 Katmanlı Kurulum (@burakoksuz.tech)';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const scrollToCommands = () => {
    document.getElementById('kurulum-komutlari')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <main className="bento-shell bento-page-transition sk-page">
      {/* 1) HERO */}
      <section className="bento-card sk-hero" aria-labelledby="sk-hero-heading">
        <div className="sk-badge">
          <span className="sk-badge-dot" aria-hidden="true" />
          <span>@burakoksuz.tech · 3 Katmanlı Kurulum · Claude Code / Codex / Antigravity</span>
        </div>

        <h1 id="sk-hero-heading" className="sk-hero-title">
          Yapay Zeka Gibi Görünmeyen Web Siteleri
        </h1>

        <p className="sk-hero-sub">
          Aynı yapay zeka, iki bambaşka sonuç. &quot;Bana site yap&quot; yazıp sıradan mor-mavi bir
          şablon almak yerine şu 3 katmanı (ve istersen Figma MCP&apos;yi) bağla, ardından hazır
          promptu kendi projenle yapıştır.
        </p>

        <div className="sk-cta-row">
          <button
            type="button"
            className="sk-cta-btn sk-btn-primary"
            onClick={scrollToCommands}
          >
            <ArrowDown size={16} aria-hidden="true" />
            <span>Kurulum Komutlarına Git</span>
          </button>

          <span className="sk-copy-wrap">
            <button
              type="button"
              className="sk-cta-btn sk-btn-secondary"
              onClick={() => heroPromptCopy.triggerCopy(PRODUCTION_PROMPT)}
              data-copied={heroPromptCopy.status === 'copied' ? '' : undefined}
              data-failed={heroPromptCopy.status === 'failed' ? '' : undefined}
            >
              {heroPromptCopy.status === 'copied' ? (
                <Check size={16} aria-hidden="true" />
              ) : heroPromptCopy.status === 'failed' ? (
                <AlertCircle size={16} aria-hidden="true" />
              ) : (
                <Copy size={16} aria-hidden="true" />
              )}
              <span>
                {heroPromptCopy.status === 'copied'
                  ? "Prompt Kopyalandı"
                  : heroPromptCopy.status === 'failed'
                    ? 'Kopyalanamadı'
                    : "Üretim Prompt'unu Kopyala"}
              </span>
            </button>
            <span className="sk-sr-only" role="status">
              {heroPromptCopy.announcement}
            </span>
          </span>
        </div>
      </section>

      {/* 2) 3 KATMANLI MİMARİ (+ İSTEĞE BAĞLI FIGMA) */}
      <section className="sk-section" aria-labelledby="sk-layers-heading">
        <div className="sk-section-head">
          <span className="sk-section-eyebrow">Mimari</span>
          <h2 id="sk-layers-heading" className="sk-section-title">
            3 Katmanlı Kurulum (+ İsteğe Bağlı Figma)
          </h2>
          <p className="sk-section-desc">
            Her katman yapay zekanın farklı bir zayıf noktasını kapatır: referanssız şablon,
            ruhsuz etkileşim ve kontrol edilmeden teslim edilen kırık yerleşim.
          </p>
        </div>

        <div className="sk-layers-grid">
          {ARCHITECTURE_CARDS.map((card) => (
            <article
              key={card.id}
              className={`bento-card sk-layer-card${card.optional ? ' sk-layer-card--optional' : ''}`}
            >
              <div className="sk-layer-top">
                <span className="sk-layer-tag">
                  <Layers size={12} aria-hidden="true" />
                  <span>{card.tag}</span>
                </span>
                <span className="sk-layer-stars">{card.meta}</span>
              </div>

              <h3 className="sk-layer-title">{card.title}</h3>
              <p className="sk-layer-desc">{card.desc}</p>

              <div className="sk-layer-links">
                {card.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="sk-repo-pill"
                  >
                    <span>{link.label}</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="sk-footnote">
          GitHub yıldız sayıları Aralık 2026 itibarıyla alınmıştır.
        </p>
      </section>

      {/* 3) KURULUM KOMUTLARI */}
      <section id="kurulum-komutlari" className="sk-section" aria-labelledby="sk-commands-heading">
        <div className="sk-section-head">
          <span className="sk-section-eyebrow">Terminal</span>
          <h2 id="sk-commands-heading" className="sk-section-title">
            Kurulum Komutları
          </h2>
          <p className="sk-section-desc">
            Proje klasöründe terminali açıp ister tek tek ister tüm komutları tek seferde kopyala.
          </p>
        </div>

        <div className="bento-card sk-code-card">
          <div className="sk-toolbar-row">
            <span className="sk-layer-stars">
              <Terminal size={13} aria-hidden="true" />
              <span>5 adım · Tek tıkla kopyala</span>
            </span>

            <span className="sk-copy-wrap">
              <button
                type="button"
                className="sk-copy-all-btn"
                onClick={() => allCommandsCopy.triggerCopy(ALL_COMMANDS_TEXT)}
                data-copied={allCommandsCopy.status === 'copied' ? '' : undefined}
                data-failed={allCommandsCopy.status === 'failed' ? '' : undefined}
              >
                {allCommandsCopy.status === 'copied' ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                <span>
                  {allCommandsCopy.status === 'copied'
                    ? 'Tüm Komutlar Kopyalandı'
                    : 'Tüm Komutları Kopyala'}
                </span>
              </button>
              <span className="sk-sr-only" role="status">
                {allCommandsCopy.announcement}
              </span>
            </span>
          </div>

          <div className="sk-cmd-list">
            {COMMAND_BLOCKS.map((item) => (
              <CommandBlock
                key={item.id}
                label={item.label}
                comment={item.comment}
                command={item.command}
              />
            ))}
          </div>

          <div className="sk-note-box">
            <p className="sk-note-text">
              Bu kurulum yalnızca Claude Code değil; OpenAI Codex CLI, Google Antigravity ve Cursor
              ile de çalışır. Evrensel AI rehber dosyasını (<code>.md</code>) doğrudan ajanına
              atıp kurulumu otomatik yaptırabilirsin.
            </p>
            <a
              href={GUIDE_MD_URL}
              download={GUIDE_MD_FILENAME}
              className="sk-note-download"
            >
              <Download size={14} aria-hidden="true" />
              <span>Rehberi İndir (.md)</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4) HAZIR ÜRETİM PROMPT'U */}
      <section id="uretim-promptu" className="sk-section" aria-labelledby="sk-prompt-heading">
        <div className="sk-section-head">
          <span className="sk-section-eyebrow">Üretim</span>
          <h2 id="sk-prompt-heading" className="sk-section-title">
            Hazır Üretim Prompt&apos;u
          </h2>
          <p className="sk-section-desc">
            Köşeli parantezleri kendi projenle değiştir, ardından Claude Code, Codex veya
            Antigravity sohbetine yapıştır.
          </p>
        </div>

        <div className="bento-card sk-code-card">
          <div className="sk-codebox sk-codebox--prompt sk-codebox--wrap">
            <div className="sk-codebox-bar">
              <span className="sk-codebox-label">
                <Sparkles size={13} aria-hidden="true" />
                <span>Üretim Prompt&apos;u · 6 adımlı akış</span>
              </span>
              <span className="sk-copy-wrap">
                <button
                  type="button"
                  className="sk-copy-btn"
                  onClick={() => promptBlockCopy.triggerCopy(PRODUCTION_PROMPT)}
                  data-copied={promptBlockCopy.status === 'copied' ? '' : undefined}
                  data-failed={promptBlockCopy.status === 'failed' ? '' : undefined}
                  aria-label="Hazır üretim promptunu kopyala"
                >
                  {promptBlockCopy.status === 'copied' ? (
                    <Check size={13} aria-hidden="true" />
                  ) : promptBlockCopy.status === 'failed' ? (
                    <AlertCircle size={13} aria-hidden="true" />
                  ) : (
                    <Copy size={13} aria-hidden="true" />
                  )}
                  <span>
                    {promptBlockCopy.status === 'copied'
                      ? 'Kopyalandı'
                      : promptBlockCopy.status === 'failed'
                        ? 'Hata'
                        : 'Kopyala'}
                  </span>
                </button>
                <span className="sk-sr-only" role="status">
                  {promptBlockCopy.announcement}
                </span>
              </span>
            </div>
            <pre tabIndex={0}>
              <code>{PRODUCTION_PROMPT}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* 5) DÜZ PROMPT İLE 3 KATMAN ARASINDAKİ FARK */}
      <section className="sk-section" aria-labelledby="sk-compare-heading">
        <div className="sk-section-head">
          <span className="sk-section-eyebrow">Öncesi / Sonrası</span>
          <h2 id="sk-compare-heading" className="sk-section-title">
            Düz Prompt ile 3 Katman Arasındaki Fark
          </h2>
        </div>

        <div className="sk-compare-grid">
          <article className="bento-card sk-compare-card sk-compare-card--before">
            <span className="sk-compare-badge sk-compare-badge--before">Öncesi</span>
            <h3 className="sk-compare-title">Sadece &quot;bana site yap&quot; yazınca:</h3>
            <ul className="sk-compare-list">
              {BEFORE_ITEMS.map((item) => (
                <li key={item} className="sk-compare-item">
                  <span className="sk-compare-icon sk-compare-icon--before" aria-hidden="true">
                    <X size={13} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="bento-card sk-compare-card sk-compare-card--after">
            <span className="sk-compare-badge sk-compare-badge--after">Sonrası</span>
            <h3 className="sk-compare-title">Bu kurulumla yapınca:</h3>
            <ul className="sk-compare-list">
              {AFTER_ITEMS.map((item) => (
                <li key={item} className="sk-compare-item">
                  <span className="sk-compare-icon sk-compare-icon--after" aria-hidden="true">
                    <Check size={13} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      {/* 6) ALT BİLGİ VE BAĞLANTILAR */}
      <section className="sk-section" aria-label="Alt bilgi ve bağlantılar">
        <div className="bento-card sk-footer-card">
          <div className="sk-footer-meta">
            <p className="sk-footer-author">
              Hazırlayan: Burak Öksüz (
              <a href={SITE_PROFILE.instagramUrl} target="_blank" rel="noreferrer">
                @burakoksuz.tech
              </a>
              )
            </p>
            <p className="sk-footer-sub">
              Evrensel AI Rehberi (.md) dosyasını indirip doğrudan Claude Code, Codex, Antigravity
              veya Cursor sohbetine bırakabilirsin.
            </p>
          </div>

          <div className="sk-footer-actions">
            <a
              href={GUIDE_MD_URL}
              download={GUIDE_MD_FILENAME}
              className="sk-cta-btn sk-btn-primary"
            >
              <FileText size={15} aria-hidden="true" />
              <span>Evrensel AI Rehberi (.md)</span>
            </a>

            <button
              type="button"
              className="sk-cta-btn sk-btn-secondary"
              onClick={onBackHome}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Ana sayfaya dön</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
