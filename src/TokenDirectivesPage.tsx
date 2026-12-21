import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { copyText } from './clipboard';

interface TokenDirectivesPageProps {
  onBackHome: () => void;
  onNavigate: (id: string) => void;
}

type DirectiveCategory = 'Bağlam' | 'İş akışı' | 'Çıktı';

interface DirectiveLink {
  label: string;
  url?: string;
  internalId?: string;
}

interface DirectiveItem {
  id: number;
  num: string;
  title: string;
  platform: string;
  category: DirectiveCategory;
  impact: 'Yüksek' | 'Orta';
  why: string;
  desc?: string;
  code: string;
  links: DirectiveLink[];
}

const DIRECTIVES: DirectiveItem[] = [
  {
    id: 1,
    num: '01',
    title: 'Konu değişince temiz sayfa aç',
    platform: 'Claude Code (web’de “Yeni sohbet”)',
    category: 'Bağlam',
    impact: 'Yüksek',
    why: 'Eski konuşma her yeni mesajda yeniden işlenir; /clear ücretsizdir. Gerekirse önce /rename ile adlandır, sonra /resume ile dön.',
    code: '/rename sozlesme-inceleme\n/clear',
    links: [{ label: 'Claude Code maliyet kılavuzu', url: 'https://code.claude.com/docs/en/costs' }],
  },
  {
    id: 2,
    num: '02',
    title: 'Özetlerken neyin kalacağını söyle; yanlış turu geri al',
    platform: 'Claude Code',
    category: 'Bağlam',
    impact: 'Yüksek',
    why: '/compact büyük bağlamda kendi başına büyük bir istektir; ne korunacağını yaz. Yanlış yöne gittiyse /rewind (veya 2× Esc) ile geri dön.',
    code: '/compact Seçtiğimiz çözümü, elediğimiz seçenekleri ve kalan hatayı koru.',
    links: [
      { label: 'Maliyet kılavuzu', url: 'https://code.claude.com/docs/en/costs' },
      { label: 'Checkpointing', url: 'https://code.claude.com/docs/en/checkpointing' },
    ],
  },
  {
    id: 3,
    num: '03',
    title: 'Planla, dosyaya yaz, temizle, uygula',
    platform: 'Claude Code',
    category: 'İş akışı',
    impact: 'Yüksek',
    why: 'Keşif sırasında okunan dosyalar uygulama aşamasında yük olur. Shift+Tab ile planla, dosyaya yaz, sonra temiz oturumda uygula.',
    code: 'Henüz kod yazma. Planı plan.md dosyasına yaz.\n/clear\nplan.md’yi oku ve 1. adımı uygula.',
    links: [
      { label: 'Boris Cherny · Best Practices', url: 'https://www.anthropic.com/research/claude-code-best-practices' },
      { label: 'Maliyet kılavuzu', url: 'https://code.claude.com/docs/en/costs' },
    ],
  },
  {
    id: 4,
    num: '04',
    title: 'CLAUDE.md’yi 200 satırın altında tut',
    platform: 'Claude Code',
    category: 'Bağlam',
    impact: 'Yüksek',
    why: 'CLAUDE.md her oturumda bağlama yüklenir. Özel iş akışlarını skill’lere taşıyınca bunlar yalnız gerektiğinde yüklenir.',
    code: '# CLAUDE.md’de: Testleri npm test ile çalıştır.\n# Görev mesajında: Bugün yalnızca kayıt formunu incele.',
    links: [
      { label: 'Maliyet kılavuzu', url: 'https://code.claude.com/docs/en/costs' },
      { label: 'Memory rehberi', url: 'https://code.claude.com/docs/en/memory' },
    ],
  },
  {
    id: 5,
    num: '05',
    title: 'Bağlamı ölç, kullanmadığın MCP’yi kapat',
    platform: 'Claude Code',
    category: 'Bağlam',
    impact: 'Orta',
    why: 'Bağlı sunucuların araç adları ve talimatları bağlama girer. gh gibi CLI araçları MCP’den daha az yer kaplar.',
    code: '/context\n/mcp',
    links: [
      { label: 'Maliyet kılavuzu', url: 'https://code.claude.com/docs/en/costs' },
      { label: 'MCP dokümantasyonu', url: 'https://code.claude.com/docs/en/mcp' },
    ],
  },
  {
    id: 6,
    num: '06',
    title: 'Hedefi tek mesajda net ver',
    platform: 'Claude sohbeti ve Claude Code',
    category: 'İş akışı',
    impact: 'Yüksek',
    why: 'Belirsiz istekler geniş dosya taramasına yol açar. Dosya, sınır ve yalnız ilgili hata satırlarını ver.',
    code: '@src/auth.ts içindeki login fonksiyonuna e-posta doğrulaması ekle. Mevcut testler geçmeli.',
    links: [{ label: 'Maliyet kılavuzu · Specific prompts', url: 'https://code.claude.com/docs/en/costs' }],
  },
  {
    id: 7,
    num: '07',
    title: 'Gürültülü işi subagent’a ver',
    platform: 'Claude Code',
    category: 'Bağlam',
    impact: 'Orta',
    why: 'Test çıktıları, dokümanlar ve log dosyaları subagent’ın kendi bağlamında kalır. Ana konuşmaya yalnızca özet döner.',
    code: 'Testleri bir subagent ile çalıştır, bana yalnızca başarısız testlerin özetini getir.',
    links: [
      { label: 'Maliyet kılavuzu', url: 'https://code.claude.com/docs/en/costs' },
      { label: 'Subagents rehberi', url: 'https://code.claude.com/docs/en/sub-agents' },
    ],
  },
  {
    id: 8,
    num: '08',
    title: 'Cevabın uzunluğunu ve biçimini baştan sınırla',
    platform: 'Claude sohbeti ve Claude Code',
    category: 'Çıktı',
    impact: 'Orta',
    why: 'Kendi testimizde (174 çalıştırma) tek satırlık bu talimat çıktıyı %34,8, maliyeti %10,2 düşürdü ve caveman’den daha iyi sonuç verdi.',
    code: 'Kısa ve öz cevap ver.\nİki seçeneği bir tabloda karşılaştır; her biri için bir avantaj, bir sakınca yaz.',
    links: [
      { label: 'Caveman testini gör', internalId: 'caveman-testi' },
      {
        label: 'Prompting best practices',
        url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices',
      },
    ],
  },
  {
    id: 9,
    num: '09',
    title: 'İşe göre model ve düşünme düzeyi seç',
    platform: 'Claude Code',
    category: 'İş akışı',
    impact: 'Orta',
    why: 'Rutin işlerde güçlü model ve yüksek düşünme düzeyi gereksiz token harcar. Basit subagent işlerinde daha küçük bir model yeter.',
    code: '/model sonnet\n/effort low\n# subagent ayarında: model: haiku',
    links: [
      { label: 'Maliyet kılavuzu', url: 'https://code.claude.com/docs/en/costs' },
      { label: 'Model yapılandırması', url: 'https://code.claude.com/docs/en/model-config' },
    ],
  },
  {
    id: 10,
    num: '10',
    title: 'Soruları birleştir, gereksiz tur açma',
    platform: 'Claude sohbeti ve Claude Code',
    category: 'İş akışı',
    impact: 'Orta',
    why: 'Her yeni mesaj, giderek uzayan konuşmayı yeniden işletir. Anthropic benzer istekleri tek mesajda toplamayı öneriyor. Sadece “teşekkürler” demek için mesaj atmak da bütün geçmişi bir kez daha okutur.',
    code: 'Bu dökümde alınan her kararı, sorumlusunu ve son tarihi tek tabloda göster. Eksik alanı boş bırak.',
    links: [
      {
        label: 'Usage limit best practices',
        url: 'https://support.claude.com/en/articles/9797557-usage-limit-best-practices',
      },
    ],
  },
];

const CATEGORIES: Array<'Tümü' | DirectiveCategory> = ['Tümü', 'Bağlam', 'İş akışı', 'Çıktı'];

export default function TokenDirectivesPage({ onBackHome, onNavigate }: TokenDirectivesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Tümü' | DirectiveCategory>('Tümü');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (selectedCategory === 'Tümü') return DIRECTIVES;
    return DIRECTIVES.filter((d) => d.category === selectedCategory);
  }, [selectedCategory]);

  const handleCopy = async (item: DirectiveItem) => {
    try {
      await copyText(item.code);
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((cur) => (cur === item.id ? null : cur));
      }, 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <main key="directives-page" className="ec-shell ec-page-transition">
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} /> Ana sayfaya dön
        </button>
        <span>/</span>
        <span className="bento-keyword-pill">#DİREKTİF</span>
      </div>

      {/* HERO */}
      <section className="ec-hero">
        <div className="ec-hero-head">
          <div className="ec-avatar-row">
            <img src="/avatar/profil.webp" alt="Burak Öksüz" className="ec-avatar" />
            <div className="ec-eyebrow-pill">
              <span className="ec-cobalt-dot" />
              <span>ARAÇSIZ · EKLENTİSİZ · 10 DİREKTİF</span>
            </div>
          </div>

          <h1 className="ec-title">
            Claude’un Kendi <span className="ec-title-accent">Mühendislerinden</span> Direktifler
          </h1>

          <p className="ec-subtitle">
            Claude’da daha az token harcamak için hiçbir araç kurmadan uygulayabileceğin 10 yöntem.
          </p>

          <p className="td-source-note">
            Kaynaklar: Claude Code’un yaratıcısı Boris Cherny’nin Anthropic yazısı “Claude Code Best Practices” (Nisan 2025) ve Anthropic’in resmî Claude Code maliyet dokümantasyonu. Türkçe örnekler bu rehber için hazırlandı.
          </p>

          <div className="ec-hero-cta-row">
            <a
              href="/downloads/claude-token-direktifleri.md"
              download="claude-token-direktifleri.md"
              className="ec-btn-cobalt"
            >
              <Download size={15} /> Hepsini indir (.md)
            </a>
            <button
              type="button"
              onClick={() => onNavigate('caveman-testi')}
              className="ec-btn-ghost"
            >
              Caveman testini gör <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* GİRİŞ GÖRSELİ: %98 BAĞLAM BANDI */}
      <section className="td-context-band">
        <article className="bento-card td-band-card">
          <div className="td-band-top">
            <div>
              <span className="bento-section-eyebrow">NEDEN BU YÖNTEMLER?</span>
              <h2 className="td-band-title">Token’ın %98’i bağlam</h2>
            </div>
            <button
              type="button"
              className="bento-btn-secondary"
              onClick={() => onNavigate('caveman-testi')}
            >
              Caveman verisi: %1,5 / %98,5 <ArrowRight size={14} />
            </button>
          </div>

          <div className="td-stack-bar" role="img" aria-label="Toplam token dağılımı: %1,53 çıktı, %98,47 bağlam">
            <div className="td-stack-output" style={{ width: '4%' }} title="Çıktı %1,53" />
            <div className="td-stack-context" style={{ width: '96%' }} title="Bağlam %98,47" />
          </div>

          <div className="td-stack-labels">
            <span>
              <strong className="td-dot-c" /> Çıktı token’ı: <strong>%1,53</strong>
            </span>
            <span>
              <strong className="td-dot-g" /> Bağlam (sistem, araçlar, geçmiş, dosyalar): <strong>%98,47</strong>
            </span>
          </div>

          <p className="td-band-desc">
            Bu yüzden direktiflerin çoğu cevabı değil, Claude’un her mesajda yeniden okuduğu bağlamı küçültür.
          </p>
        </article>
      </section>

      {/* FİLTRELER */}
      <section className="td-list-section">
        <div className="ec-filters" role="tablist" aria-label="Kategori filtresi">
          {CATEGORIES.map((cat) => {
            const count =
              cat === 'Tümü' ? DIRECTIVES.length : DIRECTIVES.filter((d) => d.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`ec-filter-pill ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat} <span>{count}</span>
              </button>
            );
          })}
        </div>

        {/* 10 KART */}
        <div className="td-grid">
          {filtered.map((item) => {
            const isCopied = copiedId === item.id;
            return (
              <article key={item.id} className="bento-card td-card">
                <div className="td-card-top">
                  <span className="ec-prompt-num">{item.num}</span>
                  <span className="td-platform-tag">{item.platform}</span>
                  <div className="td-badges">
                    <span className="td-cat-chip">{item.category}</span>
                    <span
                      className={`td-impact-badge ${
                        item.impact === 'Yüksek' ? 'td-impact-badge--high' : 'td-impact-badge--mid'
                      }`}
                    >
                      {item.impact} etki
                    </span>
                  </div>
                </div>

                <h2 className="td-card-title">{item.title}</h2>

                <p className="td-why">
                  <strong>Neden kazandırır:</strong> {item.why}
                </p>

                {item.desc && <p className="td-desc">{item.desc}</p>}

                <div className="td-code-wrap">
                  <pre className="td-code">
                    <code>{item.code}</code>
                  </pre>
                  <button
                    type="button"
                    className={`ec-copy-btn td-copy-btn ${isCopied ? 'is-copied' : ''}`}
                    onClick={() => handleCopy(item)}
                    aria-label={`${item.num} kodunu kopyala`}
                  >
                    {isCopied ? (
                      <>
                        <Check size={13} /> Kopyalandı
                      </>
                    ) : (
                      <>
                        <Copy size={13} /> Kopyala
                      </>
                    )}
                  </button>
                </div>

                <div className="td-card-links">
                  {item.links.map((lk) =>
                    lk.internalId ? (
                      <button
                        key={lk.label}
                        type="button"
                        className="td-link-btn td-link-btn--internal"
                        onClick={() => onNavigate(lk.internalId!)}
                      >
                        {lk.label} <ArrowRight size={13} />
                      </button>
                    ) : (
                      <a
                        key={lk.label}
                        href={lk.url}
                        target="_blank"
                        rel="noreferrer"
                        className="td-link-btn"
                      >
                        {lk.label} <ExternalLink size={12} />
                      </a>
                    ),
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ALT KISIM: İNDİR + CTA */}
      <section className="td-bottom-grid">
        <article className="bento-card td-bottom-card">
          <span className="bento-keyword-pill">#DİREKTİF · MARKDOWN</span>
          <h3>Hepsini tek dosyada indir</h3>
          <p>
            10 direktifin tamamını, açıklamaları ve kaynak linkleriyle birlikte cihazına indirip kendi projelerinde referans olarak saklayabilirsin.
          </p>
          <a
            href="/downloads/claude-token-direktifleri.md"
            download="claude-token-direktifleri.md"
            className="ec-btn-cobalt"
            style={{ alignSelf: 'flex-start', marginTop: 'auto' }}
          >
            <Download size={15} /> claude-token-direktifleri.md
          </a>
        </article>

        <article className="bento-card td-bottom-card td-bottom-card--accent">
          <span className="bento-keyword-pill">#CAVEMAN · VERİ</span>
          <h3>Kısa yanıt istemenin etkisini verilerle gör</h3>
          <p>
            174 çalıştırmalık A/B/C testinde tek satırlık “Kısa ve öz cevap ver.” talimatının Caveman skill’ine karşı gerçek sonuçlarını incele.
          </p>
          <button
            type="button"
            className="ec-btn-ghost"
            onClick={() => onNavigate('caveman-testi')}
            style={{ alignSelf: 'flex-start', marginTop: 'auto' }}
          >
            <Sparkles size={15} /> Caveman testi <ArrowRight size={15} />
          </button>
        </article>
      </section>
    </main>
  );
}
