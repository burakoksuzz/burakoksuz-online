import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  Film,
  Play,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import './bilge.css';

const INSTAGRAM_BILGE_URL = 'https://www.instagram.com/burakoksuz.tech/';

interface BilgePageProps {
  onBackHome: () => void;
  onNavigate: (id: string) => void;
}

interface BenchRow {
  model: string;
  score: number;
  display: string;
  isBilge?: boolean;
}

interface BenchCard {
  title: string;
  subtitle: string;
  maxScale: number;
  rows: BenchRow[];
}

interface BilgeModelInfo {
  id: string;
  name: string;
  params: string;
  status: 'live' | 'soon';
  statusLabel: string;
  trainingTitle: string;
  trainingDesc: string;
  architecture: string;
  vram: string;
  license: string;
  benchSummary: string;
  benchmarks: BenchCard[];
}

const BILGE_MODELS: BilgeModelInfo[] = [
  {
    id: '9b',
    name: 'Bilge-9B-base',
    params: '~9 Milyar Parametre · Temel Model',
    status: 'live',
    statusLabel: 'İndirilebilir (HF)',
    trainingTitle: 'Açık kaynak mimari üzerine sıfırdan Türkçe öncelikli eğitim',
    trainingDesc:
      'Özel Türkçe tokenizer ile sıfırdan eğitildi. Kurum içi sohbet, özetleme, soru-cevap ve RAG sistemleri için temel altyapı sunar.',
    architecture: 'Sıfırdan · Transformer',
    vram: '24 GB min · 48 GB önerilen (BF16)',
    license: 'bilge-community-1.0',
    benchSummary: '9B sınıfında genel ortalamada birinci; ARC-TR’de 2., GSM8K-TR’de 3. sırada.',
    benchmarks: [
      {
        title: 'Genel Ortalama',
        subtitle: '4 TÜRKÇE TEST ORTALAMASI · 9B SINIFI',
        maxScale: 100,
        rows: [
          { model: 'Bilge-9B-base', score: 59.29, display: '59,29', isBilge: true },
          { model: 'gemma-2-9b', score: 58.91, display: '58,91' },
          { model: 'Qwen3-8B-Base', score: 58.45, display: '58,45' },
          { model: 'glm-4-9b-hf', score: 56.63, display: '56,63' },
        ],
      },
      {
        title: 'Fiziksel Sağduyu',
        subtitle: 'PIQA-TR · 9B SINIFI',
        maxScale: 100,
        rows: [
          { model: 'Bilge-9B-base', score: 72.91, display: '72,91', isBilge: true },
          { model: 'gemma-2-9b', score: 69.59, display: '69,59' },
          { model: 'glm-4-9b-hf', score: 66.1, display: '66,10' },
          { model: 'Qwen3-8B-Base', score: 64.04, display: '64,04' },
        ],
      },
      {
        title: 'Fen Temelli Akıl Yürütme',
        subtitle: 'ARC-CHALLENGE-TR · 9B SINIFI',
        maxScale: 100,
        rows: [
          { model: 'gemma-2-9b', score: 57.0, display: '57,00' },
          { model: 'Bilge-9B-base', score: 54.35, display: '54,35', isBilge: true },
          { model: 'Qwen3-8B-Base', score: 52.9, display: '52,90' },
          { model: 'glm-4-9b-hf', score: 49.57, display: '49,57' },
        ],
      },
      {
        title: 'Matematiksel Akıl Yürütme',
        subtitle: 'GSM8K-TR · 9B SINIFI',
        maxScale: 100,
        rows: [
          { model: 'Qwen3-8B-Base', score: 66.34, display: '66,34' },
          { model: 'glm-4-9b-hf', score: 56.56, display: '56,56' },
          { model: 'Bilge-9B-base', score: 51.48, display: '51,48', isBilge: true },
          { model: 'gemma-2-9b', score: 51.02, display: '51,02' },
        ],
      },
    ],
  },
  {
    id: '27b-translate',
    name: 'Bilge-gemma3-27B-translate',
    params: '27 Milyar Parametre · EN↔TR Çeviri',
    status: 'live',
    statusLabel: 'İndirilebilir (HF)',
    trainingTitle: 'Gemma 3 27B üzerine Türkçe devam eğitimi ve çeviri uzmanlaşması',
    trainingDesc:
      'İngilizce ve Türkçe arasında çift yönlü çeviriye odaklanır. Özellikle özel isimlerde ve kültürel deyimlerde yüksek bağlam tutarlılığı hedefler.',
    architecture: 'Gemma 3 27B · Devam Eğitimi',
    vram: '80 GB min · 96+ GB önerilen (BF16)',
    license: 'Gemma ToU + Bilge Ek Şartları',
    benchSummary: 'Kültürel / özel isim duyarlı M-ETA testinde rakiplerine belirgin fark atıyor.',
    benchmarks: [
      {
        title: 'Özel İsim & Kültürel Kalite',
        subtitle: 'M-ETA (SAPIENZA) · EN→TR',
        maxScale: 60,
        rows: [
          { model: 'Bilge-gemma3-27B-translate', score: 43.93, display: '43,93', isBilge: true },
          { model: 'translategemma-27b-it', score: 36.44, display: '36,44' },
          { model: 'gemma-3-27b-it', score: 33.89, display: '33,89' },
          { model: 'qwen3.5-27b-it', score: 31.35, display: '31,35' },
        ],
      },
      {
        title: 'Genel Çeviri Kalitesi',
        subtitle: 'COMET-DA (WMT18) · EN→TR',
        maxScale: 1,
        rows: [
          { model: 'Bilge-gemma3-27B-translate', score: 0.9018, display: '0,9018', isBilge: true },
          { model: 'translategemma-27b-it', score: 0.9015, display: '0,9015' },
          { model: 'gemma-3-27b-it', score: 0.8967, display: '0,8967' },
          { model: 'qwen3.5-27b-it', score: 0.8964, display: '0,8964' },
        ],
      },
    ],
  },
  {
    id: 'embedding',
    name: 'Bilge-embedding-1B',
    params: '1,3 Milyar Parametre · Vektör / RAG',
    status: 'live',
    statusLabel: 'İndirilebilir (HF)',
    trainingTitle: 'Bilge-1B üzerine karşıtsal öğrenme (contrastive learning)',
    trainingDesc:
      'Anlamsal arama, belge getirme (RAG), metin sınıflandırma ve kümeleme görevleri için düşük VRAM maliyetiyle yüksek Türkçe doğruluğu sunar.',
    architecture: 'Bilge-1B · Karşıtsal Öğrenme',
    vram: '4 GB min · 8 GB önerilen (BF16)',
    license: 'bilge-community-1.0',
    benchSummary: '1,3B boyutuyla TR-TEB genel ortalamasında 14B ve 8B modelleri geride bırakıyor.',
    benchmarks: [
      {
        title: 'TR-TEB Genel Ortalama',
        subtitle: 'TÜM GÖREV TÜRLERİ ORTALAMASI',
        maxScale: 100,
        rows: [
          { model: 'Bilge-embedding-1B (1.3B)', score: 68.22, display: '68,22', isBilge: true },
          { model: 'F2LLM-v2-14B (14B)', score: 67.92, display: '67,92' },
          { model: 'Llama-Embed-Nemotron-8B', score: 65.45, display: '65,45' },
          { model: 'Jina-v5-text-small (677M)', score: 65.44, display: '65,44' },
        ],
      },
      {
        title: 'Sınıflandırma (≤ 3B)',
        subtitle: 'TR-TEB CLASSIFICATION',
        maxScale: 100,
        rows: [
          { model: 'Bilge-embedding-1B', score: 81.05, display: '81,05', isBilge: true },
          { model: 'Jina-Embeddings-v3', score: 80.17, display: '80,17' },
          { model: 'BGE-m3', score: 80.15, display: '80,15' },
          { model: 'YTU-Cosmos-Turkish-E5', score: 79.77, display: '79,77' },
        ],
      },
      {
        title: 'Veri Getirme / Retrieval',
        subtitle: 'TR-TEB RETRIEVAL (≤ 3B)',
        maxScale: 100,
        rows: [
          { model: 'Bilge-embedding-1B', score: 60.86, display: '60,86', isBilge: true },
          { model: 'Jina-v5-text-nano', score: 60.05, display: '60,05' },
          { model: 'BGE-m3', score: 59.3, display: '59,30' },
          { model: 'EmbeddingGemma-2', score: 58.69, display: '58,69' },
        ],
      },
      {
        title: 'Kümeleme (≤ 3B)',
        subtitle: 'TR-TEB CLUSTERING',
        maxScale: 100,
        rows: [
          { model: 'Bilge-embedding-1B', score: 45.52, display: '45,52', isBilge: true },
          { model: 'Jina-v5-text-small', score: 42.46, display: '42,46' },
          { model: 'EmbeddingGemma-2', score: 38.27, display: '38,27' },
          { model: 'YTU-Cosmos-Turkish-E5', score: 35.44, display: '35,44' },
        ],
      },
    ],
  },
  {
    id: '1b',
    name: 'Bilge-1B-base',
    params: '~1 Milyar Parametre · Hafif Temel Model',
    status: 'soon',
    statusLabel: 'Takipte kalın',
    trainingTitle: 'Sıfırdan eğitilmiş kompakt Türkçe temel model',
    trainingDesc:
      'Uç cihazlar, düşük donanımlı ortamlar ve hızlı ince ayar deneyleri için sıfırdan eğitildi. Henüz indirme bağlantısı açılmadı.',
    architecture: 'Sıfırdan · Transformer',
    vram: 'Yayınlandığında açıklanacak',
    license: 'bilge-community-1.0',
    benchSummary: '≤3B sınıfında 4 Türkçe testin 3’ünde ve genel ortalamada birinci.',
    benchmarks: [
      {
        title: 'Genel Ortalama',
        subtitle: '4 TÜRKÇE TEST ORTALAMASI · ≤ 3B SINIFI',
        maxScale: 100,
        rows: [
          { model: 'Bilge-1B-base', score: 46.4, display: '46,40', isBilge: true },
          { model: 'Qwen3.5-2B-Base', score: 43.06, display: '43,06' },
          { model: 'Llama-3.2-3B', score: 38.58, display: '38,58' },
          { model: 'gemma-3-1b-pt', score: 33.7, display: '33,70' },
        ],
      },
      {
        title: 'Fen Temelli Akıl Yürütme',
        subtitle: 'ARC-CHALLENGE-TR · ≤ 3B SINIFI',
        maxScale: 100,
        rows: [
          { model: 'Bilge-1B-base', score: 43.34, display: '43,34', isBilge: true },
          { model: 'Qwen3.5-2B-Base', score: 41.64, display: '41,64' },
          { model: 'Llama-3.2-3B', score: 36.6, display: '36,60' },
          { model: 'gemma-3-1b-pt', score: 32.34, display: '32,34' },
        ],
      },
      {
        title: 'Fiziksel Sağduyu',
        subtitle: 'PIQA-TR · ≤ 3B SINIFI',
        maxScale: 100,
        rows: [
          { model: 'Bilge-1B-base', score: 67.41, display: '67,41', isBilge: true },
          { model: 'gemma-3-1b-pt', score: 62.51, display: '62,51' },
          { model: 'Llama-3.2-3B', score: 60.83, display: '60,83' },
          { model: 'Qwen3.5-2B-Base', score: 59.96, display: '59,96' },
        ],
      },
      {
        title: 'Matematiksel Akıl Yürütme',
        subtitle: 'GSM8K-TR · ≤ 3B SINIFI',
        maxScale: 100,
        rows: [
          { model: 'Qwen3.5-2B-Base', score: 30.25, display: '30,25' },
          { model: 'Bilge-1B-base', score: 28.89, display: '28,89', isBilge: true },
          { model: 'Llama-3.2-3B', score: 13.72, display: '13,72' },
          { model: 'gemma-3-1b-pt', score: 0.3, display: '0,30' },
        ],
      },
    ],
  },
  {
    id: '27b-it',
    name: 'Bilge-gemma3-27B-it',
    params: '27 Milyar Parametre · Komut Modeli (Instruct)',
    status: 'soon',
    statusLabel: 'Takipte kalın',
    trainingTitle: 'Gemma 3 27B üzerine Türkçe devam eğitimi + SFT + RLHF',
    trainingDesc:
      'Genel amaçlı talimat takibi, kurumsal asistanlık ve araç çağırma (function calling) için geliştirildi. Henüz indirme bağlantısı açılmadı.',
    architecture: 'Gemma 3 27B · CPT + SFT + RLHF',
    vram: 'Yayınlandığında açıklanacak',
    license: 'Gemma ToU + Bilge Ek Şartları',
    benchSummary: '10 metrik ortalamasında temel modelden önde (71,54 vs 65,22); MATH-500 ve DocEval’de geride.',
    benchmarks: [
      {
        title: '10 Metrik Genel Ortalaması',
        subtitle: 'TÜRKÇE KOMUT & BİLGİ SETİ',
        maxScale: 100,
        rows: [
          { model: 'Bilge-gemma3-27B-it', score: 71.54, display: '71,54', isBilge: true },
          { model: 'gemma-3-27b-it', score: 65.22, display: '65,22' },
        ],
      },
      {
        title: 'Geniş Alan & Güvenlik',
        subtitle: 'MMLU-PRO-TR · COCONOT-TR',
        maxScale: 100,
        rows: [
          { model: 'Bilge · Güvenlik (COCONOT-TR)', score: 90.17, display: '90,17', isBilge: true },
          { model: 'gemma-3 · Güvenlik (COCONOT-TR)', score: 77.34, display: '77,34' },
          { model: 'Bilge · MMLU-PRO-TR', score: 62.64, display: '62,64', isBilge: true },
          { model: 'gemma-3 · MMLU-PRO-TR', score: 50.61, display: '50,61' },
        ],
      },
      {
        title: 'Talimat & Kültürel Bilgi',
        subtitle: 'IFEVAL-TR · PROVERBS-TR',
        maxScale: 100,
        rows: [
          { model: 'Bilge · Atasözleri (PROVERBS)', score: 82.45, display: '82,45', isBilge: true },
          { model: 'gemma-3 · Atasözleri', score: 76.63, display: '76,63' },
          { model: 'Bilge · Talimat (IFEVAL-TR)', score: 80.16, display: '80,16', isBilge: true },
          { model: 'gemma-3 · Talimat', score: 76.52, display: '76,52' },
        ],
      },
      {
        title: 'Geride Kaldığı 2 Metrik',
        subtitle: 'MATH-500-TR · DOCEVAL-TR',
        maxScale: 100,
        rows: [
          { model: 'gemma-3 · MATH-500-TR', score: 86.94, display: '86,94' },
          { model: 'Bilge · MATH-500-TR', score: 79.0, display: '79,00', isBilge: true },
          { model: 'gemma-3 · DOCEVAL-TR', score: 85.39, display: '85,39' },
          { model: 'Bilge · DOCEVAL-TR', score: 84.31, display: '84,31', isBilge: true },
        ],
      },
    ],
  },
];

const CULTURE_EXAMPLES = [
  {
    source: '"Whip the egg whites until soft peaks form."',
    focus: 'egg whites',
    other: 'Yumurta beyazı',
    bilge: 'Yumurta akı',
    note: 'Türk mutfak dilinde doğal kullanım "yumurta akı"dır; genel çeviri modelleri kelime kelime "beyazı" diye çevirir.',
  },
  {
    source: '"The Umayyad Mosque is one of the oldest landmarks in the region."',
    focus: 'Umayyad Mosque',
    other: 'Umayyad Camii',
    bilge: 'Emevi Camii',
    note: 'Tarihsel özel isimlerde İngilizce biçimi bırakmak yerine Türkçedeki yerleşik karşılığını ("Emevi Camii") üretir.',
  },
];

function SeljukStar({ className = 'bilge-star-mark' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1.5L15.1 5.9L20.4 4.8L19.1 10.1L22.5 12L19.1 13.9L20.4 19.2L15.1 18.1L12 22.5L8.9 18.1L3.6 19.2L4.9 13.9L1.5 12L4.9 10.1L3.6 4.8L8.9 5.9L12 1.5ZM12 7.4L7.4 12L12 16.6L16.6 12L12 7.4Z" />
    </svg>
  );
}

export default function BilgePage({ onBackHome, onNavigate }: BilgePageProps) {
  const [selectedModelId, setSelectedModelId] = useState<string>('9b');
  const [exampleIdx, setExampleIdx] = useState<number>(0);

  const activeModel = BILGE_MODELS.find((m) => m.id === selectedModelId) ?? BILGE_MODELS[0];
  const activeCulture = CULTURE_EXAMPLES[exampleIdx];

  return (
    <main key="bilge-page" className="ec-shell ec-page-transition bilge-page">
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} /> Ana sayfaya dön
        </button>
        <span>/</span>
        <span className="bento-keyword-pill">#BİLGE</span>
      </div>

      {/* HERO + REELS VIDEO */}
      <section className="ec-hero">
        <div className="bilge-hero-grid">
          <div className="bilge-hero-left">
            <div className="ec-avatar-row">
              <img src="/avatar/profil.webp" alt="Burak Öksüz" className="ec-avatar" />
              <div className="bilge-eyebrow-pill">
                <span className="bilge-red-dot" />
                <span>TÜBİTAK BİLGEM · AÇIK MODEL AİLESİ</span>
              </div>
            </div>

            <h1 className="bilge-title">
              TÜBİTAK <span className="bilge-title-accent">BİLGE</span>: Türkiye&apos;nin yerli ChatGPT&apos;si
              mi<span className="bilge-title-dot">?</span>
            </h1>

            <p className="bilge-subtitle">
              TÜBİTAK BİLGEM, <strong>BİLGE</strong> adını verdiği Türkçe odaklı açık ağırlıklı (open-weight) büyük dil
              modellerini yayınladı. Ancak ortada girip sohbet edilecek bir site yok: geliştiricilerin ve kurumların
              kendi sunucularına kurabileceği 5 modellerden oluşan bir altyapı sunuluyor.
            </p>

            <div className="bilge-badges">
              <span className="bilge-badge bilge-badge--red">ETİKET: #BİLGE</span>
              <span className="bilge-badge">1 TRİLYON KELİME HAM VERİ</span>
              <span className="bilge-badge">5 MODEL · 3&apos;Ü İNDİRİLEBİLİR</span>
              <span className="bilge-badge">KURUM İÇİ &amp; ÇEVRİMDIŞI</span>
            </div>

            <div className="bilge-cta-row">
              <a
                href="https://bilge.gov.tr/acik-modellerimiz/"
                target="_blank"
                rel="noopener noreferrer"
                className="bilge-btn-red"
              >
                Modelleri İncele (bilge.gov.tr) <ExternalLink size={14} />
              </a>
              <a
                href="/downloads/tubitak-bilge-rehberi.md"
                download="tubitak-bilge-rehberi.md"
                className="bilge-btn-dark"
              >
                <Download size={14} /> Teknik Özeti İndir (.md)
              </a>
              <a
                href="https://huggingface.co/BILGEM-AI"
                target="_blank"
                rel="noopener noreferrer"
                className="bilge-btn-hf"
              >
                🤗 Hugging Face (BILGEM-AI) <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <aside className="bento-card bilge-video-card" aria-label="TÜBİTAK BİLGE video önizlemesi">
            <a
              href={INSTAGRAM_BILGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bilge-video-wrap bilge-video-link"
              aria-label="Videoyu Instagram'da izle"
            >
              <video
                className="bilge-video-player"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/kapaklar/bilge.jpg"
                src="/video/bilge.mp4"
              />
              <span className="bilge-video-overlay">
                <span className="bilge-play-circle">
                  <Play size={20} fill="currentColor" />
                </span>
                <span className="bilge-play-pill">
                  Instagram&apos;da İzle <ExternalLink size={12} />
                </span>
              </span>
            </a>
            <div className="bilge-video-caption">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 600 }}>
                <Film size={13} /> Video Önizleme (01:03)
              </span>
              <span className="bilge-video-tag">#BİLGE</span>
            </div>
          </aside>
        </div>
      </section>

      {/* KPI STRIP */}
      <section className="bilge-kpi-grid" aria-label="BİLGE öne çıkan sayıları">
        <article className="bento-card bilge-kpi-card bilge-kpi-card--red">
          <span className="bilge-kpi-label">Ham Veri Havuzu</span>
          <span className="bilge-kpi-val bilge-kpi-val--red">1 Trilyon</span>
          <span className="bilge-kpi-sub">Web, kitap, gazete ve resmî belgelerden Türkçe kelime</span>
        </article>
        <article className="bento-card bilge-kpi-card">
          <span className="bilge-kpi-label">Seçilmiş Eğitim Verisi</span>
          <span className="bilge-kpi-val">250 Milyar</span>
          <span className="bilge-kpi-sub">Tekrar temizliği ve kalite filtresinden geçen token</span>
        </article>
        <article className="bento-card bilge-kpi-card">
          <span className="bilge-kpi-label">Türkçe Tokenizer</span>
          <span className="bilge-kpi-val bilge-kpi-val--red">1,4 vs 3</span>
          <span className="bilge-kpi-sub">Kelime başına token (cl100k_base&apos;e göre ~%53 tasarruf)</span>
        </article>
        <article className="bento-card bilge-kpi-card">
          <span className="bilge-kpi-label">Açık Model Ailesi</span>
          <span className="bilge-kpi-val">5 Model</span>
          <span className="bilge-kpi-sub">9B, 27B-translate ve Embedding şu an HF&apos;de yayında</span>
        </article>
      </section>

      {/* SECTION 1: MODELS & BENCHMARKS (bilge.gov.tr template) */}
      <section className="bento-card bilge-section">
        <div className="bilge-section-head">
          <div>
            <span className="bento-section-eyebrow">1 · AÇIK MODELLERİMİZ &amp; KIYASLAMALAR</span>
            <h2>
              <SeljukStar /> Modeller ve kıyaslama sonuçları
            </h2>
          </div>
          <span className="bilge-badge">Kaynak: bilge.gov.tr/acik-modellerimiz</span>
        </div>

        <p className="bilge-section-desc">
          Aşağıdaki sekmelerden 5 modelin her birini seçerek mimarisini, donanım gereksinimini ve TÜBİTAK BİLGEM&apos;in
          paylaştığı kıyaslama skorlarını inceleyebilirsin. Yeşil noktalı 3 model bugün indirilebilir durumda.
        </p>

        <div className="bilge-model-tabs" role="tablist" aria-label="BİLGE model seçimi">
          {BILGE_MODELS.map((model) => (
            <button
              key={model.id}
              type="button"
              role="tab"
              aria-selected={selectedModelId === model.id}
              className={`bilge-model-tab ${selectedModelId === model.id ? 'is-active' : ''}`}
              onClick={() => setSelectedModelId(model.id)}
            >
              <span
                className={`bilge-tab-dot ${model.status === 'soon' ? 'bilge-tab-dot--soon' : ''}`}
                aria-hidden="true"
              />
              {model.name}
            </button>
          ))}
        </div>

        <div className="bilge-model-split">
          {/* Left Crimson-Black Spotlight Card */}
          <article className="bilge-spotlight-card">
            <div className="bilge-spotlight-top">
              <div>
                <h3 className="bilge-spotlight-name">{activeModel.name}</h3>
                <span className="bilge-spotlight-param">{activeModel.params}</span>
              </div>
              <img
                src="/logos/bilge-emblem.png"
                alt="BİLGE Amblemi"
                className="bilge-spotlight-emblem"
              />
            </div>

            <div className="bilge-spotlight-box">
              <strong>{activeModel.trainingTitle}</strong>
              <p>{activeModel.trainingDesc}</p>
            </div>

            <div className="bilge-spec-list">
              <div className="bilge-spec-row">
                <span>Durum</span>
                <span
                  className={`bilge-status-pill ${
                    activeModel.status === 'live' ? 'bilge-status-pill--live' : 'bilge-status-pill--soon'
                  }`}
                >
                  {activeModel.statusLabel}
                </span>
              </div>
              <div className="bilge-spec-row">
                <span>Mimari &amp; Eğitim</span>
                <strong>{activeModel.architecture}</strong>
              </div>
              <div className="bilge-spec-row">
                <span>GPU VRAM</span>
                <strong>{activeModel.vram}</strong>
              </div>
              <div className="bilge-spec-row">
                <span>Lisans</span>
                <strong>{activeModel.license}</strong>
              </div>
            </div>

            <a
              href={
                activeModel.status === 'live'
                  ? 'https://bilge.gov.tr/acik-modellerimiz/'
                  : 'https://bilge.gov.tr/'
              }
              target="_blank"
              rel="noopener noreferrer"
              className="bilge-btn-red"
              style={{ justifyContent: 'center', marginTop: 4 }}
            >
              {activeModel.status === 'live' ? 'bilge.gov.tr Üzerinden İndir' : 'Yayın Takibine Git'}{' '}
              <ExternalLink size={14} />
            </a>
          </article>

          {/* Right Benchmark Bars */}
          <div className="bilge-bench-panel">
            <div className="bilge-bench-header">
              <h3>Kıyaslama Sonuçları</h3>
              <p>{activeModel.benchSummary}</p>
            </div>

            <div className="bilge-bench-grid">
              {activeModel.benchmarks.map((card) => (
                <article key={card.title} className="bilge-bench-card">
                  <div className="bilge-bench-card-head">
                    <h4>{card.title}</h4>
                    <span>{card.subtitle}</span>
                  </div>
                  <div className="bilge-bars">
                    {card.rows.map((row) => {
                      const pct = Math.max(4, Math.min(100, (row.score / card.maxScale) * 100));
                      return (
                        <div key={row.model} className="bilge-bar-row">
                          <div className="bilge-bar-meta">
                            <span className={`bilge-bar-name ${row.isBilge ? 'is-bilge' : ''}`}>
                              {row.model}
                            </span>
                            <span className={`bilge-bar-score ${row.isBilge ? 'is-bilge' : ''}`}>
                              {row.display}
                            </span>
                          </div>
                          <div className="bilge-bar-track">
                            <div
                              className={`bilge-bar-fill ${row.isBilge ? 'is-bilge' : ''}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>

            <div className="bilge-bench-disclaimer">
              <strong>Şeffaflık notu:</strong> Bu skorların tamamı TÜBİTAK BİLGEM&apos;in kendi paylaştığı test
              sonuçlarıdır. Değerlendirme veri setleri (ARC/GSM8K/HellaSwag/PIQA-TR) Hugging Face&apos;te paylaşılmıştır;
              bağımsız geliştirici ve topluluk testleri geldikçe tablo daha netleşecektir.
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: DARK ISLAND — CULTURAL TRANSLATION & TOKENIZER */}
      <section className="bento-card bilge-section bilge-dark-island">
        <div className="bilge-section-head">
          <div>
            <span className="bento-section-eyebrow">2 · TÜRKÇE DÜŞÜNEN ALTYAPI</span>
            <h2>
              <SeljukStar /> Kültürel çeviri ve özel Türkçe tokenizer
            </h2>
          </div>
        </div>

        <p className="bilge-section-desc">
          Yabancı modeller İngilizce öncelikli tokenizer kullandığı için Türkçe kelimeleri çok daha fazla parçaya böler
          ve kültürel deyimleri kelime kelime çevirme eğilimindedir. BİLGE&apos;nin en somut teknik farkı bu iki alanda
          görülüyor.
        </p>

        <div className="bilge-culture-grid">
          <div className="bilge-dark-box">
            <div className="bilge-dark-box-head">
              <span>Kültürel Çeviri Örneği ({exampleIdx + 1}/{CULTURE_EXAMPLES.length})</span>
              <button
                type="button"
                className="bilge-switch-btn"
                onClick={() => setExampleIdx((i) => (i + 1) % CULTURE_EXAMPLES.length)}
              >
                Diğer Örnek →
              </button>
            </div>

            <div className="bilge-translate-source">
              Kaynak ifade (<strong>{activeCulture.focus}</strong>)
              <strong>{activeCulture.source}</strong>
            </div>

            <div className="bilge-translate-compare">
              <div className="bilge-translate-cell">
                <small>Diğer modeller</small>
                <span className="bilge-translate-wrong">{activeCulture.other}</span>
              </div>
              <div className="bilge-translate-cell bilge-translate-cell--bilge">
                <small>Bilge-27B-translate</small>
                <span className="bilge-translate-right">{activeCulture.bilge}</span>
              </div>
            </div>

            <p style={{ margin: 0, fontSize: 13, color: '#a19f99', lineHeight: 1.55 }}>
              {activeCulture.note}
            </p>
          </div>

          <div className="bilge-dark-box">
            <div className="bilge-dark-box-head">
              <span>Türkçe Token Verimliliği</span>
              <span style={{ color: '#ff7a82' }}>~%53 daha az token</span>
            </div>

            <p style={{ margin: 0, fontSize: 13.5, color: '#c7c5bf', lineHeight: 1.6 }}>
              <code>Bilge-1B</code> ve <code>Bilge-9B</code> modellerinde Türkçe ağırlıklı veriyle eğitilmiş özel
              sözcük bölücü (tokenizer) kullanılır. Kıyaslama OpenAI&apos;ın <code>tiktoken (cl100k_base)</code>{' '}
              tokenizer&apos;ına karşı yapılmıştır:
            </p>

            <div className="bilge-tok-bars">
              <div className="bilge-tok-row">
                <div className="bilge-tok-meta">
                  <strong style={{ color: '#ffffff' }}>Bilge Türkçe Tokenizer</strong>
                  <strong style={{ color: '#ff7a82' }}>1,4 token / kelime</strong>
                </div>
                <div className="bilge-tok-track">
                  <div className="bilge-tok-fill-red" style={{ width: '46.7%' }} />
                </div>
              </div>

              <div className="bilge-tok-row">
                <div className="bilge-tok-meta">
                  <span style={{ color: '#a19f99' }}>tiktoken (cl100k_base)</span>
                  <span style={{ color: '#a19f99' }}>~3,0 token / kelime</span>
                </div>
                <div className="bilge-tok-track">
                  <div className="bilge-tok-fill-gray" style={{ width: '100%' }} />
                </div>
              </div>
            </div>

            <p style={{ margin: 0, fontSize: 12.5, color: '#a19f99', lineHeight: 1.55 }}>
              Daha az token; aynı bağlam penceresine daha fazla Türkçe metin sığması ve daha hızlı çıkarım (inference)
              anlamına gelir.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: 5-STEP TRAINING PIPELINE */}
      <section className="bento-card bilge-section">
        <div className="bilge-section-head">
          <div>
            <span className="bento-section-eyebrow">3 · NASIL GELİŞTİRİLDİ?</span>
            <h2>
              <SeljukStar /> 5 aşamalı geliştirme süreci
            </h2>
          </div>
        </div>

        <div className="bilge-steps-grid">
          <article className="bilge-step-card">
            <span className="bilge-step-num">01</span>
            <h3>Ham Veri Havuzu</h3>
            <p>Web, kitap, gazete, resmî belge ve alan veri setlerinden ~1 trilyon Türkçe kelime toplandı.</p>
          </article>
          <article className="bilge-step-card">
            <span className="bilge-step-num">02</span>
            <h3>Kalite Süzgeci</h3>
            <p>Tekrarlayan ve düşük kaliteli içerikler ayıklanarak 250 milyar yüksek kaliteli token seçildi.</p>
          </article>
          <article className="bilge-step-card">
            <span className="bilge-step-num">03</span>
            <h3>Veri Zenginleştirme</h3>
            <p>Az temsil edilen Türkçe alanlar, görev türleri ve kültürel bağlam için ek veriler üretildi.</p>
          </article>
          <article className="bilge-step-card">
            <span className="bilge-step-num">04</span>
            <h3>Ön Eğitim</h3>
            <p>1B ve 9B sıfırdan; 27B modelleri Gemma 3 üzerine Türkçe devam eğitimiyle (CPT) eğitildi.</p>
          </article>
          <article className="bilge-step-card">
            <span className="bilge-step-num">05</span>
            <h3>İnce Ayar &amp; Güvenlik</h3>
            <p>SFT, RLHF ve bağımsız kurumların kırmızı takım (red teaming) testleriyle son hâlini aldı.</p>
          </article>
        </div>
      </section>

      {/* SECTION 4: HONEST REALITY CHECK (FROM VIDEO) */}
      <section className="bento-card bilge-section">
        <div className="bilge-section-head">
          <div>
            <span className="bento-section-eyebrow">4 · GERÇEKÇİ DEĞERLENDİRME</span>
            <h2>
              <SeljukStar /> Abartmadan net tablo: Videodaki 4 kritik not
            </h2>
          </div>
        </div>

        <div className="bilge-reality-grid">
          <article className="bilge-reality-card">
            <strong>1. Hepsi sıfırdan değil — ayrımı doğru koyalım</strong>
            <p>
              <code>Bilge-1B-base</code> ve <code>Bilge-9B-base</code> sıfırdan eğitilmiş modeller. Ancak 27 milyar
              parametreli <code>27B-it</code> ve <code>27B-translate</code> modelleri Google&apos;ın{' '}
              <code>Gemma 3 27B</code> modeli üzerine Türkçe devam eğitimiyle geliştirildi.
            </p>
          </article>
          <article className="bilge-reality-card">
            <strong>2. Sayfada 5 model var, bugün 3&apos;ü indirilebilir</strong>
            <p>
              <code>Bilge-9B-base</code>, <code>Bilge-gemma3-27B-translate</code> ve <code>Bilge-embedding-1B</code>{' '}
              şu an indirilebiliyor. <code>Bilge-1B-base</code> ve <code>Bilge-gemma3-27B-it</code> için
              &ldquo;Takipte kalın&rdquo; etiketi yer alıyor.
            </p>
          </article>
          <article className="bilge-reality-card">
            <strong>3. Kıyaslamalar şimdilik yalnızca TÜBİTAK&apos;ın verileri</strong>
            <p>
              9B sınıfında genel ortalama farkı oldukça dar (59,29 vs gemma-2-9b 58,91) ve GSM8K-TR&apos;de Qwen3-8B
              önde. Gerçek performansı bağımsız geliştirici testleri gösterecek.
            </p>
          </article>
          <article className="bilge-reality-card">
            <strong>4. Güzel bir başlangıç ama yatırım şart</strong>
            <p>
              Küresel rakipler her ay dev bütçelerle yeni modeller çıkarıyor. Bu duyuru Türkçe dil modeli ekosistemi
              için önemli bir eşik; ancak devamı için çok daha fazla donanım ve ar-ge yatırımı gerekiyor.
            </p>
          </article>
        </div>
      </section>

      {/* SECTION 5: LICENSE & FAQ */}
      <section className="bento-card bilge-section">
        <div className="bilge-section-head">
          <div>
            <span className="bento-section-eyebrow">5 · LİSANS, GİZLİLİK &amp; SSS</span>
            <h2>
              <SeljukStar /> Kullanmadan önce bilmen gerekenler
            </h2>
          </div>
          <span className="bilge-badge">
            <Scale size={12} /> bilge-community-1.0
          </span>
        </div>

        <div className="bilge-faq-list">
          <details className="bilge-faq-item" open>
            <summary>Normal kullanıcı gibi girip sohbet edebilir miyim?</summary>
            <p>
              Hayır. TÜBİTAK BİLGEM bir sohbet sitesi veya mobil uygulama yayınlamadı. BİLGE modelleri geliştiricilerin
              ve kurumların kendi altyapılarına (vLLM, Hugging Face Transformers vb.) kurup uygulama geliştirmesi için
              açık ağırlık olarak sunuluyor. Resmî kanallar dışındaki &ldquo;Bilge&rdquo; adlı uygulamalar TÜBİTAK
              BİLGEM ile ilişkili değildir.
            </p>
          </details>

          <details className="bilge-faq-item">
            <summary>Verilerim TÜBİTAK&apos;a veya yurt dışına gidiyor mu?</summary>
            <p>
              Hayır. Modeller indirildikten sonra tamamen kendi bilgisayarında veya kurum içi (on-premise) sunucunda,
              internet bağlantısı olmadan (offline) çalışır. Modele girdiğin metinler ve belgeler TÜBİTAK&apos;a veya
              üçüncü taraflara iletilmez.
            </p>
          </details>

          <details className="bilge-faq-item">
            <summary>Ticari kullanım ücretsiz mi? Lisans kuralları neler?</summary>
            <p>
              Evet, ücretsizdir (abonelik veya kullanım ücreti yoktur). Sıfırdan eğitilen modeller{' '}
              <code>bilge-community-1.0</code> (Apache 2.0 + Bilge Ek Hükümleri), Gemma tabanlı modeller ise Gemma
              Terms of Use + Bilge Ek Şartları altındadır. Türev ürünlerde <code>https://bilge.gov.tr/license</code>{' '}
              bağlantısı ile <strong>&ldquo;Built with Bilge&rdquo;</strong> /{' '}
              <strong>&ldquo;Bilge ile geliştirilmiştir&rdquo;</strong> atfı zorunludur ve türev modeller{' '}
              <code>Bilge-</code> ön ekiyle adlandırılamaz.
            </p>
          </details>

          <details className="bilge-faq-item">
            <summary>Hangi işlerde güçlü, hangi alanlar henüz sınırlı?</summary>
            <p>
              TÜBİTAK&apos;ın kendi SSS&apos;sine göre mevcut sürümler Türkçe özetleme, soru-cevap, metin sınıflandırma,
              kültürel çeviri ve RAG/anlamsal arama işlerinde güçlüdür. İleri kod yazma, çok adımlı karmaşık akıl
              yürütme ve otonom ajan görevleri sonraki sürümlerde geliştirilecek alanlar olarak belirtilmiştir.
            </p>
          </details>
        </div>
      </section>

      {/* SECTION 6: REFERENCES & DOWNLOADS */}
      <section className="bento-card bilge-section">
        <div className="bilge-section-head">
          <div>
            <span className="bento-section-eyebrow">6 · KAYNAKÇA &amp; RESMİ BAĞLANTILAR</span>
            <h2>
              <BookOpen size={20} style={{ color: 'var(--bilge-red)' }} /> Kaynakça ve indirilebilir özet
            </h2>
          </div>
          <span className="bilge-badge bilge-badge--red">
            <ShieldCheck size={12} /> Resmî TÜBİTAK Kaynakları
          </span>
        </div>

        <p className="bilge-section-desc">
          Bu sayfadaki tüm teknik özellikler, eğitim sayıları, kıyaslama tabloları ve lisans bilgileri doğrudan
          TÜBİTAK ve TÜBİTAK BİLGEM&apos;in resmî sayfalarından derlenmiştir.
        </p>

        <div className="bilge-download-list">
          <a
            href="https://bilge.gov.tr"
            target="_blank"
            rel="noopener noreferrer"
            className="bilge-download-item"
          >
            <div>
              <strong>TÜBİTAK BİLGE Resmî Portalı (bilge.gov.tr)</strong>
              <span>Ana sayfa, mimari özet, kültürel çeviri örnekleri ve ekosistem duyuruları</span>
            </div>
            <ExternalLink size={18} style={{ color: 'var(--bilge-red)', flexShrink: 0 }} />
          </a>

          <a
            href="https://bilge.gov.tr/acik-modellerimiz/"
            target="_blank"
            rel="noopener noreferrer"
            className="bilge-download-item"
          >
            <div>
              <strong>Açık Modellerimiz &amp; Kıyaslama Tabloları</strong>
              <span>bilge.gov.tr/acik-modellerimiz — 5 model, VRAM ve benchmark sonuçları</span>
            </div>
            <ExternalLink size={18} style={{ color: 'var(--bilge-red)', flexShrink: 0 }} />
          </a>

          <a
            href="https://tubitak.gov.tr"
            target="_blank"
            rel="noopener noreferrer"
            className="bilge-download-item"
          >
            <div>
              <strong>TÜBİTAK Resmî Web Sitesi (tubitak.gov.tr)</strong>
              <span>Türkiye Bilimsel ve Teknolojik Araştırma Kurumu · BİLGEM yapay zekâ duyuruları</span>
            </div>
            <ExternalLink size={18} style={{ color: 'var(--bilge-red)', flexShrink: 0 }} />
          </a>

          <a
            href="https://huggingface.co/BILGEM-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="bilge-download-item"
          >
            <div>
              <strong>Hugging Face · BILGEM-AI</strong>
              <span>Açık model ağırlıkları ve tekrarlanabilir Türkçe değerlendirme veri setleri</span>
            </div>
            <ExternalLink size={18} style={{ color: 'var(--bilge-red)', flexShrink: 0 }} />
          </a>

          <a
            href="https://bilge.gov.tr/lisans/"
            target="_blank"
            rel="noopener noreferrer"
            className="bilge-download-item"
          >
            <div>
              <strong>Bilge Lisans Sözleşmesi &amp; SSS</strong>
              <span>bilge.gov.tr/lisans — bilge-community-1.0 ve kullanım şartları</span>
            </div>
            <ExternalLink size={18} style={{ color: 'var(--bilge-red)', flexShrink: 0 }} />
          </a>

          <a
            href="/downloads/tubitak-bilge-rehberi.md"
            download="tubitak-bilge-rehberi.md"
            className="bilge-download-item"
          >
            <div>
              <strong>tubitak-bilge-rehberi.md</strong>
              <span>Bu sayfanın indirilebilir tam teknik özeti ve kıyaslama tabloları · Markdown</span>
            </div>
            <Download size={18} style={{ color: 'var(--bilge-red)', flexShrink: 0 }} />
          </a>
        </div>
      </section>

      <section className="bento-card bilge-related-bar">
        <p>
          Windows&apos;ta AI ajanlarını hızlandıran açık kaynak <strong>fastsh</strong> rehberini de incelemek
          istersen diğer sayfaya geçebilirsin.
        </p>
        <button
          type="button"
          className="bilge-btn-ghost"
          onClick={() => onNavigate('fast')}
        >
          fastsh Kurulum Rehberi <ArrowRight size={15} />
        </button>
      </section>
    </main>
  );
}
