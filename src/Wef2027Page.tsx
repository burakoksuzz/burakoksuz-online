import React, { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import { SITE_PROFILE } from './siteData';
import './wef-2027.css';

interface Wef2027PageProps {
  onBackHome: () => void;
}

const WEF_REPORT_URL =
  'https://www.weforum.org/publications/the-future-of-jobs-report-2027';

const PAGE_TITLE =
  'WEF Geleceğin Meslekleri Raporu 2027: Teknoloji Çalışanları İçin Özet';

const PAGE_DESCRIPTION =
  "Dünya Ekonomik Forumu'nun 2027 raporundan teknoloji çalışanlarını ilgilendiren rakamlar ve Türkiye verisi, kısa ve kaynaklı bir özet.";

type TrendTone = 'positive' | 'neutral' | 'negative';

interface TechRoleRow {
  role: string;
  tech: string;
  techTone: TrendTone;
  all: string;
  allTone: TrendTone;
}

interface TurkeyRoleRow {
  role: string;
  turkey: string;
  turkeyTone: TrendTone;
  world: string;
  worldTone: TrendTone;
}

const TECH_SECTOR_ROWS: readonly TechRoleRow[] = [
  {
    role: 'Yapay zekâ ve makine öğrenmesi uzmanı',
    tech: '%45',
    techTone: 'positive',
    all: '%38',
    allTone: 'positive',
  },
  {
    role: 'Veri analisti ve veri bilimci',
    tech: '%26',
    techTone: 'positive',
    all: '%25',
    allTone: 'positive',
  },
  {
    role: 'Veri mühendisi',
    tech: '%23',
    techTone: 'positive',
    all: '%23',
    allTone: 'positive',
  },
  {
    role: 'Yazılım ve uygulama geliştirici',
    tech: '%0',
    techTone: 'neutral',
    all: '%6',
    allTone: 'positive',
  },
  {
    role: 'İdari asistan',
    tech: '-%26',
    techTone: 'negative',
    all: '-%22',
    allTone: 'negative',
  },
];

const TURKEY_ROWS: readonly TurkeyRoleRow[] = [
  {
    role: 'Yapay zekâ ve makine öğrenmesi uzmanı',
    turkey: '%91',
    turkeyTone: 'positive',
    world: '%38',
    worldTone: 'positive',
  },
  {
    role: 'Muhasebeci ve denetçi',
    turkey: '-%20',
    turkeyTone: 'negative',
    world: '-%10',
    worldTone: 'negative',
  },
  {
    role: 'Muhasebe, defter tutma ve bordro memuru',
    turkey: '-%24',
    turkeyTone: 'negative',
    world: '-%21',
    worldTone: 'negative',
  },
  {
    role: 'Veri giriş elemanı',
    turkey: '-%30',
    turkeyTone: 'negative',
    world: '-%25',
    worldTone: 'negative',
  },
];

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="6" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export default function Wef2027Page({ onBackHome }: Wef2027PageProps) {
  useEffect(() => {
    const previousTitle = document.title;
    const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDesc = descEl?.getAttribute('content') ?? null;

    document.title = PAGE_TITLE;
    if (descEl) {
      descEl.setAttribute('content', PAGE_DESCRIPTION);
    }

    return () => {
      document.title = previousTitle;
      if (descEl && previousDesc !== null) {
        descEl.setAttribute('content', previousDesc);
      }
    };
  }, []);

  return (
    <main className="bento-shell bento-page-transition wef-page">
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} aria-hidden="true" /> Ana sayfaya dön
        </button>
        <span aria-hidden="true">/</span>
        <span className="bento-keyword-pill">/wef-2027</span>
      </div>

      {/* Üst bölüm */}
      <header className="wef-hero">
        <div className="wef-hero-content">
          <div className="wef-personal-badge">
            <span className="wef-personal-dot" aria-hidden="true" />
            <span>Kişisel Özet · {SITE_PROFILE.name}</span>
          </div>

          <h1 className="wef-title">
            Geleceğin Meslekleri Raporu 2027: Teknoloji Çalışanları İçin Özet
          </h1>

          <p className="wef-subtitle">
            Dünya Ekonomik Forumu raporunu 3 Aralık 2026&apos;da yayınladı. Videoda anlattıklarımın
            kaynağı ve biraz fazlası burada.
          </p>

          <div className="wef-hero-actions">
            <a
              href={WEF_REPORT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="wef-btn wef-btn--primary"
            >
              <span>Raporun tamamını oku (WEF)</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="wef-hero-cover">
          <img
            src="/images/wef-2027/cover.jpg"
            alt="WEF 2027 Future of Jobs raporu kapak illüstrasyonu"
            width={1024}
            height={1024}
            decoding="async"
            fetchPriority="high"
          />
        </figure>
      </header>

      {/* Rapor Ne Anlatıyor? */}
      <section className="wef-section" aria-labelledby="wef-overview-heading">
        <h2 id="wef-overview-heading" className="wef-section-title">
          Rapor Ne Anlatıyor?
        </h2>

        <p className="wef-paragraph">
          Rapor, 500&apos;den fazla çalışanı olan 1.500&apos;den fazla şirketin 2027-2032 dönemi
          için beklentilerine dayanıyor. Ankete 28 sektör ve 55 ekonomiden şirketler katıldı, bu
          şirketlerde toplam 24 milyondan fazla kişi çalışıyor.
        </p>

        <p className="wef-lead">Genel tablo şöyle:</p>

        <ul className="wef-list">
          <li>
            2032&apos;ye kadar 217 milyon iş açılması, 128 milyon işin kaybolması bekleniyor. Net
            fark 89 milyon iş, bugünkü istihdamın yaklaşık %6&apos;sı.
          </li>
          <li>
            Bugün iş yerinde kullanılan temel becerilerin %40&apos;ının beş yıl içinde değişmesi
            bekleniyor.
          </li>
          <li>
            2027&apos;nin en önemli temel becerisi yapay zekâ okuryazarlığı. İkinci sırada yapay
            zekâ, otomasyon ve veri uygulama becerisi var.
          </li>
        </ul>
      </section>

      {/* Dünyadaki Teknoloji Şirketlerinde Durum */}
      <section className="wef-section" aria-labelledby="wef-tech-heading">
        <h2 id="wef-tech-heading" className="wef-section-title">
          Dünyadaki Teknoloji Şirketlerinde Durum
        </h2>

        <p className="wef-paragraph">
          Bu bölümdeki veriler, raporun bilişim ve teknoloji hizmetleri sektörüne ait. Yani dünya
          genelindeki teknoloji şirketlerinin beklentisi.
        </p>

        <figure className="wef-editorial-figure">
          <img
            src="/images/wef-2027/tech-editorial.jpg"
            alt="Küresel teknoloji şirketlerinde yapay zekâ ve veri odaklı beceri dönüşümü illüstrasyonu"
            width={1376}
            height={768}
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="wef-tech-table-caption"
          className="wef-table-wrap"
        >
          <table className="wef-table wef-table--tech">
            <caption id="wef-tech-table-caption" className="wef-table-caption">
              2032&apos;ye kadar beklenen net büyüme (yanında tüm sektörlerin dünya ortalaması):
            </caption>
            <thead>
              <tr>
                <th scope="col">Meslek</th>
                <th scope="col">Teknoloji Şirketleri</th>
                <th scope="col">Tüm Sektörler</th>
              </tr>
            </thead>
            <tbody>
              {TECH_SECTOR_ROWS.map((row) => (
                <tr key={row.role}>
                  <th scope="row">{row.role}</th>
                  <td>
                    <span className={`wef-val wef-val--${row.techTone}`}>{row.tech}</span>
                  </td>
                  <td>
                    <span className={`wef-val wef-val--${row.allTone}`}>{row.all}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="wef-callout">
          Yazılım geliştiricide açılacak işle kapanacak iş birbirini dengeliyor. Meslek yok olmuyor
          ama büyümüyor da.
        </p>

        <p className="wef-lead">Beceriler tarafında:</p>

        <ul className="wef-list">
          <li>
            Teknoloji şirketlerinin %66&apos;sı yapay zekâ okuryazarlığını temel beceri olarak
            görüyor.
          </li>
          <li>Programlamayı temel beceri sayanlar %24.</li>
          <li>
            Bu şirketler beceriyi ölçerken diplomaya verdikleri önemde 28 sektör arasında 23.
            sırada. Mesleki sertifikada ise 4. sıradalar.
          </li>
        </ul>
      </section>

      {/* Türkiye'de Durum */}
      <section className="wef-section wef-section--turkey" aria-labelledby="wef-turkey-heading">
        <h2 id="wef-turkey-heading" className="wef-section-title">
          Türkiye&apos;de Durum
        </h2>

        <p className="wef-paragraph">
          Bu bölümdeki veriler, raporun Türkiye profilinden. Türkiye&apos;de faaliyet gösteren, tüm
          sektörlerden büyük işverenlerin beklentisini gösteriyor, sadece teknoloji şirketlerini
          değil. Türkiye&apos;deki örneklem dünya geneline göre küçük, bu yüzden rakamları kesin
          tahmin değil eğilim olarak okumak gerekiyor.
        </p>

        <figure className="wef-editorial-figure">
          <img
            src="/images/wef-2027/turkey-editorial.jpg"
            alt="Türkiye'de iş gücü dönüşümü ve mesleki sertifika eğilimleri illüstrasyonu"
            width={1376}
            height={768}
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="wef-turkey-table-caption"
          className="wef-table-wrap"
        >
          <table className="wef-table wef-table--turkey">
            <caption id="wef-turkey-table-caption" className="wef-table-caption">
              2032&apos;ye kadar beklenen net büyüme:
            </caption>
            <thead>
              <tr>
                <th scope="col">Meslek</th>
                <th scope="col">Türkiye</th>
                <th scope="col">Dünya</th>
              </tr>
            </thead>
            <tbody>
              {TURKEY_ROWS.map((row) => (
                <tr key={row.role}>
                  <th scope="row">{row.role}</th>
                  <td>
                    <span className={`wef-val wef-val--${row.turkeyTone}`}>{row.turkey}</span>
                  </td>
                  <td>
                    <span className={`wef-val wef-val--${row.worldTone}`}>{row.world}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="wef-lead">Diğer başlıklar:</p>

        <ul className="wef-list">
          <li>
            Türkiye&apos;deki işverenlerin %58&apos;i çalışan sayısını artırmayı bekliyor. Dünyada
            bu oran %49.
          </li>
          <li>
            Türkiye&apos;deki işverenlerin %56,4&apos;ü beceriyi ölçerken mesleki sertifikaya
            bakıyor. Dünyada bu oran %42,4.
          </li>
        </ul>
      </section>

      {/* Benim Yorumum */}
      <section className="wef-section wef-section--opinion" aria-labelledby="wef-opinion-heading">
        <h2 id="wef-opinion-heading" className="wef-section-title">
          Benim Yorumum
        </h2>

        <p className="wef-paragraph">
          Rakamlar yazılımın bittiğini söylemiyor. Ama tek başına yazılım bilmek artık büyüyen
          tarafta durmak için yetmiyor. Üstüne yapay zekâ, veri ya da güvenlik eklemek, şirketlerin
          en çok büyümesini beklediği rollere yaklaşmanın en net yolu gibi görünüyor. Diploma yerine
          yaptığın işi gösteren sertifika ve projeler de giderek daha çok önem kazanıyor.
        </p>
      </section>

      {/* "Net Büyüme" Ne Demek? */}
      <section className="wef-section wef-section--note" aria-labelledby="wef-definition-heading">
        <h2 id="wef-definition-heading" className="wef-section-title">
          &ldquo;Net Büyüme&rdquo; Ne Demek?
        </h2>

        <p className="wef-paragraph">
          Raporun kullanım kılavuzundaki tanıma göre net büyüme, o roldeki çalışan sayısında
          2032&apos;ye kadar beklenen artıştan beklenen azalışın çıkarılmasıyla bulunuyor. Rakamlar
          şirketlerin kendi tahminine dayanıyor, kesin istihdam verisi değil.
        </p>
      </section>

      {/* Alt bölüm */}
      <footer className="wef-footer">
        <div className="wef-footer-actions">
          <a
            href={WEF_REPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="wef-btn wef-btn--primary"
          >
            <span>Raporun tamamını oku (WEF)</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>

          <a
            href={SITE_PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="wef-btn wef-btn--instagram"
          >
            <InstagramIcon size={15} />
            <span>@burakoksuz.tech</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <p className="wef-source-note">
          Kaynak: World Economic Forum, The Future of Jobs Report 2027 (3 Aralık 2026), sektör ve
          Türkiye profilleri ile kullanım kılavuzu. Bu sayfa kişisel bir özettir, WEF ile bağlantılı
          değildir.
        </p>
      </footer>
    </main>
  );
}
