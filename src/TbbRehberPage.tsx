import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Scale,
  ShieldAlert,
  BookOpenCheck,
  Gavel,
} from 'lucide-react';
import { SITE_PROFILE } from './siteData';
import './tbb-rehber.css';

interface TbbRehberPageProps {
  onBackHome: () => void;
}

const PDF_URL = '/dosyalar/TBB_Avukatlar_Icin_Yapay_Zeka_Kullanimi_Tavsiye_Rehberi.pdf';
const PDF_FILENAME = 'TBB_Avukatlar_Icin_Yapay_Zeka_Kullanimi_Tavsiye_Rehberi.pdf';
const TBB_OFFICIAL_URL = 'https://www.barobirlik.org.tr';

const CRITICAL_POINTS = [
  {
    number: '01',
    topic: 'Anonimlik',
    headline: 'Adını silmek yetmez',
    body: 'Şirket adı, işten çıkış tarihi ve tutar gibi detaylar seni ele veriyorsa dosya hâlâ anonim sayılmaz. Anonimleştirilmemiş müvekkil bilgisi ve özel nitelikli kişisel veriler açık yapay zekâ araçlarına yüklenmemelidir.',
    Icon: ShieldAlert,
  },
  {
    number: '02',
    topic: 'Karar Tahmini',
    headline: 'Hâkimi puanlatmak sakıncalı',
    body: 'Geçmiş kararlardan hâkim puanı çıkarma ve karar tahmini yaptırma yaklaşımlarını rehber sakıncalı buluyor.',
    Icon: Gavel,
  },
  {
    number: '03',
    topic: 'Uydurma Emsal',
    headline: 'Öyle bir karar yok',
    body: 'Yapay zekânın uydurduğu, resmi kaynaklardan doğrulanmamış bir Yargıtay kararını mahkemeye sunmak ağır mesleki ihlal sayılabilir. Her içtihat ve mevzuat mutlaka insan denetimiyle teyit edilmelidir.',
    Icon: BookOpenCheck,
  },
  {
    number: '04',
    topic: 'Ücret',
    headline: 'Ücret otomatik düşmüyor',
    body: 'Dilekçeye imzayı avukatın atıyor, hukuki ve mesleki sorumluluk onda kalıyor. Bu yüzden ücret otomatik düşmüyor; ancak saatlik çalışılıyorsa 5 dakikalık işe 3 saatlik fatura da kesilemez.',
    Icon: Scale,
  },
] as const;

export default function TbbRehberPage({ onBackHome }: TbbRehberPageProps) {
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title =
      'Dilekçeyi Yapay Zekâ Yazdı. Ücret Düşer mi? — TBB Resmî Tavsiye Rehberi | Burak Öksüz';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="bento-shell bento-page-transition tbb-page">
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} aria-hidden="true" /> Ana sayfaya dön
        </button>
        <span aria-hidden="true">/</span>
        <span className="bento-keyword-pill">#REHBER</span>
      </div>

      {/* 1) HERO (ÜST ALAN) */}
      <header className="tbb-hero">
        <div className="tbb-eyebrow">
          <span className="tbb-eyebrow-dot" aria-hidden="true" />
          <span>Türkiye Barolar Birliği (TBB) · 44 Sayfalık Resmî Tavsiye Rehberi · 28 Ağustos 2026</span>
        </div>

        <h1 className="tbb-title">Dilekçeyi Yapay Zekâ Yazdı. Ücret Düşer mi?</h1>

        <p className="tbb-subtitle">
          Türkiye Barolar Birliği Bilişim ve Teknoloji Hukuku Komisyonu tarafından yayımlanan
          &ldquo;Avukatlar İçin Yapay Zekâ Kullanımı Tavsiye Rehberi&rdquo;nin videodaki 4 kritik
          noktası ve resmî PDF dosyası.
        </p>

        <div className="tbb-hero-actions">
          <a
            href={PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="tbb-btn tbb-btn--primary"
          >
            <FileText size={17} aria-hidden="true" />
            <span>Resmî TBB PDF&apos;ini İndir / Aç</span>
          </a>

          <a
            href={TBB_OFFICIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="tbb-btn tbb-btn--secondary"
          >
            <span>Türkiye Barolar Birliği Resmî Sitesine Git</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* 2) VİDEODAKİ 4 KRİTİK NOKTA */}
      <section className="tbb-section" aria-labelledby="tbb-points-heading">
        <div className="tbb-section-head">
          <span className="tbb-section-kicker">Videodaki Özet</span>
          <h2 id="tbb-points-heading" className="tbb-section-title">
            Videodaki 4 Kritik Nokta
          </h2>
        </div>

        <ol role="list" className="tbb-points-grid">
          {CRITICAL_POINTS.map(({ number, topic, headline, body, Icon }) => (
            <li key={number} className="tbb-point-card">
              <div className="tbb-point-top">
                <span className="tbb-point-meta">
                  <span className="tbb-point-num">{number}</span>
                  <span className="tbb-point-sep" aria-hidden="true">
                    ·
                  </span>
                  <span className="tbb-point-topic">{topic}</span>
                </span>
                <span className="tbb-point-icon" aria-hidden="true">
                  <Icon size={16} />
                </span>
              </div>

              <h3 className="tbb-point-heading">
                <span className="tbb-sr-only">
                  {number} · {topic} -{' '}
                </span>
                {headline}
              </h3>

              <p className="tbb-point-body">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 3) RESMÎ REHBER İNDİRME VE YÖNLENDİRME KUTUSU */}
      <section className="tbb-download-box" aria-labelledby="tbb-download-heading">
        <div className="tbb-download-main">
          <div className="tbb-download-badges">
            <span className="tbb-meta-pill">PDF · 44 Sayfa</span>
            <span className="tbb-meta-pill">28 Ağustos 2026</span>
            <span className="tbb-meta-pill">Resmî Belge</span>
          </div>

          <h2 id="tbb-download-heading" className="tbb-download-title">
            44 Sayfalık Resmî Tavsiye Rehberinin Tam Metni
          </h2>

          <p className="tbb-download-desc">
            Avukatlık Kanunu, TBB Meslek Kuralları ve 6698 sayılı KVKK çerçevesinde hazırlanan
            rehberin tam metnini aşağıdan doğrudan PDF olarak indirebilir veya Türkiye Barolar
            Birliği resmî sitesinden inceleyebilirsin.
          </p>

          <div className="tbb-download-actions">
            <a
              href={PDF_URL}
              download={PDF_FILENAME}
              className="tbb-btn tbb-btn--primary"
            >
              <Download size={16} aria-hidden="true" />
              <span>PDF İndir</span>
            </a>

            <a
              href={TBB_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="tbb-btn tbb-btn--secondary"
            >
              <span>TBB Resmî Sitesini Aç</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="tbb-btn tbb-btn--ghost"
              aria-expanded={showPreview}
              aria-controls="tbb-pdf-preview-panel"
              onClick={() => setShowPreview((prev) => !prev)}
            >
              {showPreview ? (
                <>
                  <EyeOff size={15} aria-hidden="true" />
                  <span>Önizlemeyi Gizle</span>
                </>
              ) : (
                <>
                  <Eye size={15} aria-hidden="true" />
                  <span>PDF Önizle</span>
                </>
              )}
            </button>
          </div>
        </div>

        {showPreview && (
          <div id="tbb-pdf-preview-panel" className="tbb-preview-wrap">
            <div className="tbb-preview-bar">
              <span className="tbb-preview-filename">{PDF_FILENAME}</span>
              <a
                href={PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="tbb-preview-newtab"
              >
                Yeni sekmede aç <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
            <iframe
              src={PDF_URL}
              title="Türkiye Barolar Birliği Avukatlar İçin Yapay Zekâ Kullanımı Tavsiye Rehberi PDF Önizlemesi"
              className="tbb-preview-frame"
            />
          </div>
        )}
      </section>

      {/* 4) ALT BİLGİ (FOOTER) */}
      <footer className="tbb-footer">
        <p className="tbb-footer-author">
          Hazırlayan:{' '}
          <a
            href={SITE_PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tbb-footer-link"
          >
            Burak Öksüz (@burakoksuz.tech)
          </a>
        </p>
        <p className="tbb-footer-legal">
          Bu sayfa bilgilendirme amaçlı özet ve resmî belge bağlantısı sunar, hukuki danışmanlık
          niteliği taşımaz. Belgenin tüm hakları Türkiye Barolar Birliği&apos;ne aittir.
        </p>
      </footer>
    </main>
  );
}
