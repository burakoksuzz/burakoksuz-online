import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  KeyRound,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { SITE_PROFILE } from './siteData';
import './shannon.css';

interface ShannonPageProps {
  onBackHome: () => void;
}

const REPO_URL = 'https://github.com/KeygraphHQ/shannon';
const GUIDE_MD_URL = '/downloads/shannon-kurulum-rehberi.md';
const GUIDE_MD_FILENAME = 'shannon-kurulum-rehberi.md';

const ATTACK_TYPES = [
  { name: 'Veritabanı Sızması', tech: 'Injection / SQLi' },
  { name: 'Zararlı Kod Yerleştirme', tech: 'XSS' },
  { name: 'Sunucu İç Ağına Erişim', tech: 'SSRF' },
  { name: 'Giriş Atlatma', tech: 'Broken Auth' },
  { name: 'Yönetici Yetkisi Ele Geçirme', tech: 'IDOR / Yetki Yükseltme' },
];

const CMD_PREREQ = `# 1. Önkoşulları kontrol et
node -v
docker info`;

const CMD_SETUP = `# 2. Etkileşimli kurulum sihirbazı (Claude Pro / ChatGPT Plus veya API seçimi)
npx @keygraph/shannon@latest setup`;

const CMD_START = `# 3. Yalnızca kendi YEREL test ortamında taramayı başlat
npx @keygraph/shannon@latest start -u http://localhost:3000 -r /yol/proje-klasoru`;

const CMD_SOURCE_ALT = `git clone https://github.com/KeygraphHQ/shannon.git
cd shannon
cp .env.example .env
docker pull keygraph/shannon:latest`;

const CHECKLIST_ITEMS = [
  'Hedef adres mutlaka localhost veya izole test ortamı olmalı.',
  'Test veritabanında gerçek müşteri/kullanıcı verisi bulunmamalı.',
  'İşlem sonrası geçici test verilerini ve container\'ı temizle.',
];

let lastLiveMessage = '';

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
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

function CommandBlock({
  label,
  code,
}: {
  label: string;
  code: string;
}) {
  const codeId = useId();
  const codeRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const [liveMessage, setLiveMessage] = useState('');

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const report = (ok: boolean) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setStatus(ok ? 'copied' : 'failed');
    let message = ok ? 'Kopyalandı' : 'Kopyalanamadı';
    if (message === lastLiveMessage) {
      message += '\u00A0';
    }
    lastLiveMessage = message;
    setLiveMessage(message);

    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
      setLiveMessage('');
    }, 2000);
  };

  const handleCopy = async () => {
    const text = codeRef.current?.innerText.trim() || code;
    if (!text) return;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        report(true);
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch {
      report(legacyCopy(text));
    }
  };

  return (
    <div className="shannon-codebox">
      <div className="shannon-codebox-bar">
        <span className="shannon-codebox-lang">{label}</span>
        <span className="shannon-copy-wrap">
          <span
            className={`shannon-copy-status${status !== 'idle' ? ' is-visible' : ''}${
              status === 'failed' ? ' is-error' : ''
            }`}
            role="status"
          >
            {liveMessage}
          </span>
          <button
            type="button"
            className="shannon-copy-btn"
            onClick={handleCopy}
            data-copied={status === 'copied' ? '' : undefined}
            data-failed={status === 'failed' ? '' : undefined}
            aria-controls={codeId}
          >
            {status === 'copied' ? (
              <Check size={14} aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
            <span>{status === 'copied' ? 'Kopyalandı' : 'Kopyala'}</span>
          </button>
        </span>
      </div>
      <pre>
        <code id={codeId} ref={codeRef}>
          {code}
        </code>
      </pre>
    </div>
  );
}

export default function ShannonPage({ onBackHome }: ShannonPageProps) {
  const [checked, setChecked] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Shannon AI Güvenlik Testi — Yerel Kurulum Rehberi | Burak Öksüz';
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleCheck = (idx: number) => {
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const checkedCount = checked.filter(Boolean).length;

  return (
    <main key="shannon-page" className="bento-shell bento-page-transition shannon-page">
      {/* Breadcrumb */}
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} /> Ana sayfaya dön
        </button>
        <span>/</span>
        <span className="bento-keyword-pill">#KALKAN</span>
      </div>

      {/* 1. HERO (ÜST ALAN) */}
      <section className="bento-card shannon-hero" aria-labelledby="shannon-hero-title">
        <span className="shannon-hero-badge">
          <ShieldCheck size={14} aria-hidden="true" />
          @burakoksuz.tech · Açık Kaynak Güvenlik Testi · KeygraphHQ/shannon
        </span>

        <h1 id="shannon-hero-title" className="shannon-hero-title">
          4.000 Dolarlık Güvenlik Testini Sıfır Ek Maliyetle Yap
        </h1>

        <p className="shannon-hero-sub">
          Shannon açık kaynak bir yapay zeka güvenlik ajanı. Önce kaynak kodunu okur, sonra test
          ortamında gerçek saldırılar dener ve yalnızca gerçekten sızabildiği açıkları kanıtıyla
          raporlar.
        </p>

        <div className="shannon-cta-row">
          <a
            href={GUIDE_MD_URL}
            download={GUIDE_MD_FILENAME}
            className="bento-btn-primary shannon-cta-btn"
          >
            <Download size={16} aria-hidden="true" /> MD Dokümanını İndir
          </a>
          <button
            type="button"
            className="shannon-cta-btn shannon-btn-outline"
            onClick={() => scrollTo('shannon-kurulum')}
          >
            <Terminal size={16} aria-hidden="true" /> Kurulum Komutlarına Git
          </button>
          <button
            type="button"
            className="shannon-cta-btn shannon-btn-danger-outline"
            onClick={() => scrollTo('shannon-uyari')}
          >
            <AlertTriangle size={16} aria-hidden="true" /> Güvenlik Uyarısını Oku
          </button>
        </div>
      </section>

      {/* 2. KRİTİK GÜVENLİK UYARISI (KIRMIZI KUTU) */}
      <section
        id="shannon-uyari"
        className="shannon-section"
        aria-labelledby="shannon-danger-title"
      >
        <div className="shannon-danger-box" role="alert">
          <span className="shannon-danger-kicker">
            <ShieldAlert size={13} aria-hidden="true" /> CANLI SİTEDE ASLA ÇALIŞTIRMA
          </span>
          <h2 id="shannon-danger-title" className="shannon-danger-title">
            Canlı Sitende Asla Çalıştırma
          </h2>
          <p className="shannon-danger-text">
            Shannon gerçek saldırı paketleri gönderir ve veritabanı/yetki açıklarını fiilen dener.
            Yalnızca kendi yerel makinen (<code>http://localhost:...</code>) veya tamamen izole test
            ortamında kullan. İzinsiz dış sitelerde veya canlı (production) sunucularda kesinlikle
            çalıştırma.
          </p>
        </div>
      </section>

      {/* 3. NASIL ÇALIŞIR? (3 ADIM + 5 SALDIRI TÜRÜ) */}
      <section
        id="shannon-nasil-calisir"
        className="shannon-section"
        aria-labelledby="shannon-how-title"
      >
        <div className="shannon-section-head">
          <span className="shannon-eyebrow">NASIL ÇALIŞIR?</span>
          <h2 id="shannon-how-title" className="shannon-section-title">
            3 Adımda Gerçek Sızma Testi
          </h2>
        </div>

        <div className="shannon-steps-grid">
          <article className="bento-card shannon-step-card">
            <div className="shannon-step-head">
              <span className="shannon-step-pill">Adım 1</span>
              <span className="shannon-step-icon" aria-hidden="true">
                <Code2 size={16} />
              </span>
            </div>
            <h3 className="shannon-step-title">Kaynak Kodu Okuma</h3>
            <p className="shannon-step-desc">
              Proje dosya ağacını ve API uç noktalarını analiz eder.
            </p>
          </article>

          <article className="bento-card shannon-step-card">
            <div className="shannon-step-head">
              <span className="shannon-step-pill">Adım 2</span>
              <span className="shannon-step-icon" aria-hidden="true">
                <ShieldAlert size={16} />
              </span>
            </div>
            <h3 className="shannon-step-title">5 Büyük Saldırı Denemesi</h3>
            <ul className="shannon-attack-list">
              {ATTACK_TYPES.map((item) => (
                <li key={item.tech} className="shannon-attack-item">
                  <span className="shannon-attack-dot" aria-hidden="true" />
                  <span>
                    <strong>{item.name}</strong>
                    <span className="shannon-attack-tech">{item.tech}</span>
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article className="bento-card shannon-step-card">
            <div className="shannon-step-head">
              <span className="shannon-step-pill">Adım 3</span>
              <span className="shannon-step-icon" aria-hidden="true">
                <FileCheck2 size={16} />
              </span>
            </div>
            <h3 className="shannon-step-title">Kanıtlı Rapor</h3>
            <span className="shannon-step-subtag">"No exploit, no report"</span>
            <p className="shannon-step-desc">
              Sahte alarmları eler, yalnızca gerçekten sızabildiği açıkları kanıtıyla rapora yazar.
            </p>
          </article>
        </div>
      </section>

      {/* 4. İKİ ÇALIŞTIRMA YOLU VE MALİYET (2 KART) */}
      <section
        id="shannon-maliyet"
        className="shannon-section"
        aria-labelledby="shannon-cost-title"
      >
        <div className="shannon-section-head">
          <span className="shannon-eyebrow">MALİYET KARŞILAŞTIRMASI</span>
          <h2 id="shannon-cost-title" className="shannon-section-title">
            İki Çalıştırma Yolu ve Maliyet
          </h2>
        </div>

        <div className="shannon-cost-grid">
          <article className="bento-card shannon-cost-card shannon-cost-card--featured">
            <div className="shannon-cost-top">
              <span className="shannon-cost-kicker">
                <Sparkles size={13} aria-hidden="true" /> Mevcut Üyeliğinle
              </span>
            </div>
            <div className="shannon-cost-price">
              $0 <small>Ek API Faturası</small>
            </div>
            <h3 className="shannon-cost-title">Mevcut Üyeliğinle ($0 Ek API Faturası)</h3>
            <p className="shannon-cost-desc">
              Zaten kullandığın Claude Pro/Max veya ChatGPT Plus/Pro üyeliğini <code>setup</code>{' '}
              sihirbazından bağlayarak ekstra API faturası ödemeden çalıştırabilirsin.
            </p>
            <div className="shannon-cost-compare-pill">
              <span>Ticari güvenlik testi araçları</span>
              <strong>~$4.000 bandında</strong>
            </div>
          </article>

          <article className="bento-card shannon-cost-card">
            <div className="shannon-cost-top">
              <span className="shannon-cost-kicker shannon-cost-kicker--api">
                <KeyRound size={13} aria-hidden="true" /> Kendi API Anahtarınla
              </span>
            </div>
            <div className="shannon-cost-price">
              $6,10 <small>Örnek Tarama (Photoview)</small>
            </div>
            <h3 className="shannon-cost-title">Kendi API Anahtarınla ($6,10 Örnek Tarama)</h3>
            <p className="shannon-cost-desc">
              Keygraph&apos;ın Photoview testinde DeepSeek V4 Flash modeliyle tüm tarama yalnızca
              $6,10 tutmuş (ticari güvenlik testi araçları ~$4.000 bandında).
            </p>
            <div className="shannon-cost-compare-pill">
              <span>Photoview testi (DeepSeek V4 Flash)</span>
              <strong>$6,10 vs ~$4.000</strong>
            </div>
          </article>
        </div>
      </section>

      {/* 5. KURULUM VE ÇALIŞTIRMA KOMUTLARI (TEK TIKLA KOPYALA) */}
      <section
        id="shannon-kurulum"
        className="shannon-section"
        aria-labelledby="shannon-install-title"
      >
        <div className="shannon-section-head">
          <span className="shannon-eyebrow">YEREL TEST KURULUMU</span>
          <h2 id="shannon-install-title" className="shannon-section-title">
            Kurulum ve Çalıştırma Komutları
          </h2>
        </div>

        <div className="shannon-prereq-banner">
          <span className="shannon-prereq-icon" aria-hidden="true">
            <Terminal size={15} />
          </span>
          <div>
            <strong>Önkoşul:</strong> Node.js v22+ ve çalışan Docker (Docker Desktop / daemon)
            gerekir. Worker container&apos;ını CLI otomatik yönetir.
          </div>
        </div>

        <article className="bento-card shannon-commands-card">
          <div className="shannon-cmd-group">
            <p className="shannon-cmd-caption">
              <span className="shannon-cmd-step-dot">1</span>
              Önkoşulları kontrol et
            </p>
            <CommandBlock label="terminal · önkoşul" code={CMD_PREREQ} />
          </div>

          <div className="shannon-cmd-group">
            <p className="shannon-cmd-caption">
              <span className="shannon-cmd-step-dot">2</span>
              Etkileşimli kurulum sihirbazı (Claude Pro / ChatGPT Plus veya API seçimi)
            </p>
            <CommandBlock label="terminal · setup" code={CMD_SETUP} />
          </div>

          <div className="shannon-cmd-group">
            <p className="shannon-cmd-caption">
              <span className="shannon-cmd-step-dot">3</span>
              Yalnızca kendi YEREL test ortamında taramayı başlat
            </p>
            <CommandBlock label="terminal · localhost tarama" code={CMD_START} />
          </div>

          <div className="shannon-cmd-group shannon-alt-divider">
            <p className="shannon-cmd-caption">Alternatif (kaynak koddan kurulum)</p>
            <CommandBlock label="terminal · kaynak koddan" code={CMD_SOURCE_ALT} />
          </div>
        </article>
      </section>

      {/* 6. ÇALIŞTIRMADAN ÖNCE KONTROL LİSTESİ (3 MADDE) */}
      <section
        id="shannon-kontrol"
        className="shannon-section"
        aria-labelledby="shannon-check-title"
      >
        <div className="shannon-section-head">
          <span className="shannon-eyebrow">GÜVENLİ ÇALIŞTIRMA</span>
          <h2 id="shannon-check-title" className="shannon-section-title">
            Çalıştırmadan Önce Kontrol Listesi
          </h2>
        </div>

        <article className="bento-card shannon-checklist-card">
          <ul className="shannon-checklist">
            {CHECKLIST_ITEMS.map((item, idx) => {
              const isChecked = checked[idx];
              return (
                <li key={item}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    className={`shannon-check-item${isChecked ? ' is-checked' : ''}`}
                    onClick={() => toggleCheck(idx)}
                  >
                    <span className="shannon-check-box" aria-hidden="true">
                      {isChecked && <Check size={14} strokeWidth={3} />}
                    </span>
                    <span className="shannon-check-text">{item}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="shannon-check-hint">
            {checkedCount === CHECKLIST_ITEMS.length
              ? 'Tüm 3 kontrol maddesi işaretlendi — yalnızca yerel test ortamında çalıştırabilirsin.'
              : `${checkedCount} / ${CHECKLIST_ITEMS.length} madde işaretlendi · Başlamadan önce maddelere dokunarak doğrula.`}
          </p>
        </article>
      </section>

      {/* 7. ALT BİLGİ VE BAĞLANTILAR */}
      <section
        id="shannon-baglantilar"
        className="shannon-section"
        aria-labelledby="shannon-links-title"
      >
        <div className="shannon-section-head">
          <span className="shannon-eyebrow">KAYNAKLAR &amp; DOSYALAR</span>
          <h2 id="shannon-links-title" className="shannon-section-title">
            Bağlantılar ve Kurulum Dokümanı
          </h2>
        </div>

        <div className="shannon-footer-grid">
          <article className="bento-card shannon-footer-card">
            <h3 className="shannon-footer-title">Resmi GitHub Deposu</h3>
            <p className="shannon-footer-desc">
              Shannon&apos;ın açık kaynak kodunu, sürüm notlarını ve dokümantasyonunu doğrudan
              GitHub üzerinden incele.
            </p>
            <div className="shannon-meta-row">
              <span className="shannon-meta-pill">KeygraphHQ/shannon</span>
              <span className="shannon-meta-pill">50.000+ ★</span>
              <span className="shannon-meta-pill">AGPL-3.0</span>
            </div>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shannon-link-btn shannon-link-btn--secondary"
            >
              GitHub Deposunu Aç <ExternalLink size={15} aria-hidden="true" />
            </a>
          </article>

          <article className="bento-card shannon-footer-card">
            <h3 className="shannon-footer-title">Kurulum Dokümanı (.md)</h3>
            <p className="shannon-footer-desc">
              Dosyayı indirip doğrudan Claude Code, OpenAI Codex CLI, Google Antigravity veya Cursor
              sohbetine atarak güvenli yerel kurulumu ajanına yaptırabilirsin.
            </p>
            <div className="shannon-meta-row">
              <span className="shannon-meta-pill">
                <FileText size={13} aria-hidden="true" /> {GUIDE_MD_FILENAME}
              </span>
            </div>
            <a
              href={GUIDE_MD_URL}
              download={GUIDE_MD_FILENAME}
              className="bento-btn-primary shannon-link-btn"
            >
              <Download size={15} aria-hidden="true" /> MD Dokümanını İndir
            </a>
          </article>
        </div>

        <footer className="shannon-credit-bar">
          <span>
            Hazırlayan: <strong>Burak Öksüz</strong> ({SITE_PROFILE.instagramHandle})
          </span>
          <a
            href={SITE_PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shannon-credit-link"
          >
            {SITE_PROFILE.instagramHandle} <ExternalLink size={13} aria-hidden="true" />
          </a>
        </footer>
      </section>
    </main>
  );
}
