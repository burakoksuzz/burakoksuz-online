import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Film,
  ShieldAlert,
  Terminal,
  Trash2,
  Wrench,
} from 'lucide-react';
import './fast.css';

interface FastPageProps {
  onBackHome: () => void;
  onNavigate: (id: string) => void;
}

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
    <div className="fast-codebox">
      <div className="fast-codebox-bar">
        <span className="fast-codebox-lang">{label}</span>
        <button
          type="button"
          className={`fast-copy-btn ${isCopied ? 'is-copied' : ''}`}
          onClick={() => onCopy(id, code)}
          aria-label="Kodu kopyala"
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

export default function FastPage({ onBackHome, onNavigate }: FastPageProps) {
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

  return (
    <main key="fast-page" className="ec-shell ec-page-transition">
      <div className="bento-resource-breadcrumb">
        <button type="button" className="bento-back-link" onClick={onBackHome}>
          <ArrowLeft size={14} /> Ana sayfaya dön
        </button>
        <span>/</span>
        <span className="bento-keyword-pill">#FAST</span>
      </div>

      {/* HERO + REELS VIDEO */}
      <section className="ec-hero">
        <div className="fast-hero-grid">
          <div className="fast-hero-left">
            <div className="ec-avatar-row">
              <img src="/avatar/profil.webp" alt="Burak Öksüz" className="ec-avatar" />
              <div className="ec-eyebrow-pill">
                <span className="ec-cobalt-dot" />
                <span>FAST · KURULUM REHBERİ · RUST MCP</span>
              </div>
            </div>

            <h1 className="ec-title">
              Windows&apos;ta AI ajanlarını <span className="ec-title-accent">hızlandırma: fastsh</span>
            </h1>

            <p className="ec-subtitle">
              Windows&apos;ta Claude Code, Antigravity, Codex CLI veya Cursor kullanırken terminal komutlarının yavaş
              kalmasının sebebi çoğu zaman yapay zekâ modeli değil, Windows&apos;un her komut için arka planda sıfırdan
              yeni bir PowerShell süreci açmasıdır.
            </p>

            <div className="fast-badges">
              <span className="fast-badge fast-badge--accent">ETİKET: FAST</span>
              <span className="fast-badge">TEST SÜRÜMÜ: v1.4.3</span>
              <span className="fast-badge">MIT LİSANS · ÜCRETSİZ</span>
              <span className="fast-badge">WINDOWS 10 / 11</span>
            </div>

            <div className="ec-hero-cta-row">
              <a
                href="/downloads/fastsh-kurulum-rehberi.md"
                download="fastsh-kurulum-rehberi.md"
                className="ec-btn-cobalt"
              >
                <Download size={15} /> Rehberi Markdown (.md) İndir
              </a>
              <a
                href="https://github.com/QwinkleTee/fastsh"
                target="_blank"
                rel="noopener noreferrer"
                className="ec-btn-ghost"
              >
                GitHub Deposu <ExternalLink size={14} />
              </a>
              <a
                href="https://github.com/QwinkleTee/fastsh/releases"
                target="_blank"
                rel="noopener noreferrer"
                className="ec-btn-ghost"
              >
                Sürümler (Releases) <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <aside className="bento-card fast-video-card" aria-label="fastsh Reels videosu">
            <div className="fast-video-wrap">
              <video
                className="fast-video-player"
                controls
                controlsList="nodownload"
                playsInline
                preload="metadata"
                poster="/kapaklar/fast.jpg"
                src="/video/fast.mp4"
              />
            </div>
            <div className="fast-video-caption">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 600 }}>
                <Film size={13} /> Paylaşım Videosu
              </span>
              <span>#FAST</span>
            </div>
          </aside>
        </div>
      </section>

      {/* KPI STRIP */}
      <section className="fast-kpi-grid" aria-label="Öne çıkan hız sonuçları">
        <article className="bento-card fast-kpi-card fast-kpi-card--cobalt">
          <span className="fast-kpi-label">Paralel Hız (15 Komut)</span>
          <span className="fast-kpi-val fast-kpi-val--cobalt">248,4x</span>
          <span className="fast-kpi-sub">2.966,44 ms → 11,94 ms (%99,6 azalma)</span>
        </article>
        <article className="bento-card fast-kpi-card">
          <span className="fast-kpi-label">Basit Komut (10× echo)</span>
          <span className="fast-kpi-val">404,7x</span>
          <span className="fast-kpi-sub">203,6 ms/komut → 0,50 ms/komut</span>
        </article>
        <article className="bento-card fast-kpi-card">
          <span className="fast-kpi-label">Pipe Kilidi Kesimi</span>
          <span className="fast-kpi-val fast-kpi-val--green">%97,6</span>
          <span className="fast-kpi-sub">4,23 sn kilit → 0,10 sn kesim</span>
        </article>
        <article className="bento-card fast-kpi-card">
          <span className="fast-kpi-label">Yerleşik Komut</span>
          <span className="fast-kpi-val">59</span>
          <span className="fast-kpi-sub">Zero-spawn + 64 MB canlı RAM önbelleği</span>
        </article>
      </section>

      {/* SECTION 1: BENCHMARKS */}
      <section className="bento-card fast-section">
        <div className="fast-section-head">
          <div>
            <span className="bento-section-eyebrow">1 · GERÇEK ÖLÇÜMLER</span>
            <h2>Kendi Windows makinemizdeki 3 tur medyan sonuçları</h2>
          </div>
          <span className="bento-keyword-pill">Windows 10 (10.0.19045) · v1.4.3</span>
        </div>

        <p className="fast-section-desc">
          Rakamlar simülasyon değil. <code className="fast-inline-code">fastsh v1.4.3</code> (
          <code className="fast-inline-code">fastsh-windows-x86_64.exe</code>) sürümünü kendi Windows 10 bilgisayarımızda
          izole bir klasöre indirip <code className="fast-inline-code">SHA256SUMS.txt</code> ile doğrulayarak, arka
          plan uygulamaları kapalıyken 3 ayrı turda ölçtük ve medyanını aldık.
        </p>

        <div className="fast-table-wrap">
          <table className="fast-table">
            <thead>
              <tr>
                <th>Test Senaryosu</th>
                <th>Standart PowerShell 5.1</th>
                <th>fastsh MCP (Sıralı)</th>
                <th>fastsh MCP (Paralel)</th>
                <th>Fark</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>15 gerçek ajan komutu</strong>
                  <small>ls, cat, head, wc, grep, find, pwd, echo</small>
                </td>
                <td>2.966,44 ms (~3,0 sn)</td>
                <td>41,28 ms</td>
                <td>11,94 ms</td>
                <td>
                  Sıralıda <span className="fast-gain">71,9x</span> (%98,6)
                  <br />
                  Paralelde <span className="fast-gain">248,4x</span> (%99,6)
                </td>
              </tr>
              <tr>
                <td>
                  <strong>10× basit echo komutu</strong>
                </td>
                <td>2.035,82 ms (203,6 ms/komut)</td>
                <td>5,03 ms (0,50 ms/komut)</td>
                <td>—</td>
                <td>
                  <span className="fast-gain">404,7x</span> (%99,75)
                </td>
              </tr>
              <tr>
                <td>
                  <strong>4 sn arka plan pipe kilidi</strong>
                  <small>stdout tutan Python çocuk süreci</small>
                </td>
                <td>4.229,82 ms (~4,23 sn kilit)</td>
                <td>100,32 ms (~0,10 sn kesim)</td>
                <td>—</td>
                <td>
                  <span className="fast-gain">%97,63</span> azalma
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="fast-subheading">Geliştiricinin Windows 11 uçtan uca ajan testi (22 kontrol)</h3>
        <div className="fast-table-wrap">
          <table className="fast-table">
            <thead>
              <tr>
                <th>Ajan</th>
                <th>Toplam Süre</th>
                <th>Araç Süresi</th>
                <th>Çağrı / Tur</th>
                <th>Ek Kazanım</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <strong>Antigravity IDE</strong>
                </td>
                <td>
                  61,5 sn → <strong>20,9 sn</strong> (2,9x)
                </td>
                <td>
                  38,0 sn → <strong>1,0 sn</strong> (38x)
                </td>
                <td>
                  12 çağrı → <strong>1 paket</strong>
                </td>
                <td>4,1 KB satır içi çıktı</td>
              </tr>
              <tr>
                <td>
                  <strong>Claude Code CLI</strong>
                </td>
                <td>
                  39,1 sn → <strong>21,3 sn</strong> (1,8x)
                </td>
                <td>
                  25,2 sn → <strong>0,75 sn</strong> (34x)
                </td>
                <td>
                  11 çağrı → <strong>2 çağrı</strong>
                </td>
                <td>
                  API maliyeti $0,43 → <strong>$0,22</strong> (-%48)
                </td>
              </tr>
              <tr>
                <td>
                  <strong>Claude Desktop</strong>
                </td>
                <td>
                  31,6 sn → <strong>18,9 sn</strong> (1,7x)
                </td>
                <td>
                  12,6 sn → <strong>0,72 sn</strong> (18x)
                </td>
                <td>
                  5 tur → <strong>3 tur</strong>
                </td>
                <td>-%40 toplam süre</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 2: STEP-BY-STEP INSTALL */}
      <section className="bento-card fast-section">
        <div className="fast-section-head">
          <div>
            <span className="bento-section-eyebrow">2 · TEMİZ KURULUM</span>
            <h2>Adım adım kurulum (Windows 10 / 11)</h2>
          </div>
          <span className="fast-badge">
            <Terminal size={12} /> Geri alınabilir (.fastsh.bak yedekli)
          </span>
        </div>

        <p className="fast-section-desc">
          Kurulum tamamen geri alınabilir durumdadır. Mevcut MCP ayar dosyalarına dokunmadan önce{' '}
          <code className="fast-inline-code">.fastsh.bak</code> yedeği alır ve mevcut sunucularını bozmaz.
        </p>

        <div className="fast-steps">
          <div className="fast-step-card">
            <div className="fast-step-head">
              <span className="fast-step-num">Adım 1</span>
              <h3 className="fast-step-title">Sürümü ve doğrulama dosyasını indir</h3>
            </div>
            <p className="fast-step-text">
              <a href="https://github.com/QwinkleTee/fastsh/releases" target="_blank" rel="noopener noreferrer">
                GitHub Releases
              </a>{' '}
              sayfasından işlemcine uygun dosyayı ve <code className="fast-inline-code">SHA256SUMS.txt</code> dosyasını
              aynı klasöre indir: Intel/AMD için <code className="fast-inline-code">fastsh-windows-x86_64.exe</code>,
              Snapdragon/ARM için <code className="fast-inline-code">fastsh-windows-arm64.exe</code>.
            </p>
          </div>

          <div className="fast-step-card">
            <div className="fast-step-head">
              <span className="fast-step-num">Adım 2</span>
              <h3 className="fast-step-title">SHA-256 güvenlik doğrulamasını yap</h3>
            </div>
            <p className="fast-step-text">
              İndirdiğin klasörde PowerShell aç ve 64 karakterlik hash özetinin{' '}
              <code className="fast-inline-code">SHA256SUMS.txt</code> içindeki değerle birebir eşleştiğini doğrula. İlk
              çalıştırmada Windows SmartScreen uyarı verirse, binary henüz Authenticode imzalı olmadığı içindir; hash
              eşleşiyorsa devam edebilirsin.
            </p>
            <CodeBlock
              id="sha256"
              label="PowerShell · SHA-256 Doğrulama"
              code={`Get-FileHash .\\fastsh-windows-x86_64.exe -Algorithm SHA256\nGet-Content .\\SHA256SUMS.txt`}
              copiedId={copiedId}
              onCopy={handleCopy}
            />
          </div>

          <div className="fast-step-card">
            <div className="fast-step-head">
              <span className="fast-step-num">Adım 3</span>
              <h3 className="fast-step-title">Sisteme yazmadan önce önizle</h3>
            </div>
            <p className="fast-step-text">
              Hangi AI ajanlarının bulunduğunu ve hangi yapılandırma dosyalarına dokunulacağını önceden gör.
            </p>
            <CodeBlock
              id="dryrun"
              label="PowerShell · Dry-Run Önizleme"
              code={`.\\fastsh-windows-x86_64.exe install --dry-run`}
              copiedId={copiedId}
              onCopy={handleCopy}
            />
          </div>

          <div className="fast-step-card">
            <div className="fast-step-head">
              <span className="fast-step-num">Adım 4</span>
              <h3 className="fast-step-title">Kurallar ve hook&apos;larla otomatik kur</h3>
            </div>
            <p className="fast-step-text">
              <code className="fast-inline-code">--with-rules</code> seçeneği Claude Code, Antigravity, Codex CLI,
              Cursor, Windsurf ve diğer desteklenen istemcilere (toplam 22 istemci) kullanım kurallarını ekleyerek
              ajanın <code className="fast-inline-code">fastsh</code>&apos;i gerçekten tercih etmesini sağlar.
            </p>
            <CodeBlock
              id="install"
              label="PowerShell · Önerilen Kurulum"
              code={`.\\fastsh-windows-x86_64.exe install --with-rules`}
              copiedId={copiedId}
              onCopy={handleCopy}
            />
            <p className="fast-step-text">
              İsteğe bağlı alternatifler: sadece belirli istemciler için{' '}
              <code className="fast-inline-code">--only claude-code,antigravity</code>, hook&apos;suz kurulum için{' '}
              <code className="fast-inline-code">--no-hooks</code>, yerleşik dosya komutlarını tek klasörle sınırlamak
              için <code className="fast-inline-code">--root C:\projem</code> ekleyebilirsin.
            </p>
          </div>

          <div className="fast-step-card">
            <div className="fast-step-head">
              <span className="fast-step-num">Adım 5</span>
              <h3 className="fast-step-title">Ajanı yeniden başlat ve kendi PC&apos;nde doğrula</h3>
            </div>
            <p className="fast-step-text">
              Kullandığın AI ajanını kapatıp yeniden aç. Ardından yeni bir PowerShell penceresinde kendi bilgisayarındaki
              hız farkını 1 saniyede ölç.
            </p>
            <CodeBlock
              id="doctor"
              label="PowerShell · Sağlık ve Hız Testi"
              code={`fastsh doctor`}
              copiedId={copiedId}
              onCopy={handleCopy}
            />
          </div>
        </div>
      </section>

      {/* SECTION 3: MANUAL MCP */}
      <section className="bento-card fast-section">
        <div className="fast-section-head">
          <div>
            <span className="bento-section-eyebrow">3 · MANUEL MCP KURULUMU</span>
            <h2>Otomatik kurulum istemeyenler için tek tek MCP ayarları</h2>
          </div>
        </div>

        <p className="fast-section-desc">
          Önce <code className="fast-inline-code">fastsh.exe</code> dosyasını sabit bir klasöre yerleştir (örneğin{' '}
          <code className="fast-inline-code">C:\Users\&lt;KullaniciAdin&gt;\AppData\Local\fastsh\fastsh.exe</code>).
          JSON ve TOML dosyaları <code className="fast-inline-code">%LOCALAPPDATA%</code> değişkenini çözmez; tam yolu
          açıkça yazmalısın.
        </p>

        <h3 className="fast-subheading">Claude Code CLI</h3>
        <CodeBlock
          id="mcp-claude"
          label="PowerShell · Claude Code"
          code={`claude mcp add fastsh -- "C:\\Users\\<KullaniciAdin>\\AppData\\Local\\fastsh\\fastsh.exe" mcp`}
          copiedId={copiedId}
          onCopy={handleCopy}
        />

        <h3 className="fast-subheading">Antigravity / Cursor / Windsurf / Claude Desktop (Standart JSON)</h3>
        <p className="fast-section-desc">
          İlgili yapılandırma dosyasına (<code className="fast-inline-code">%USERPROFILE%\.gemini\config\mcp_config.json</code>
          , <code className="fast-inline-code">%USERPROFILE%\.cursor\mcp.json</code> veya{' '}
          <code className="fast-inline-code">%APPDATA%\Claude\claude_desktop_config.json</code>) şu bloğu ekle:
        </p>
        <CodeBlock
          id="mcp-json"
          label="JSON · Antigravity / Cursor / Windsurf / Claude Desktop"
          code={`{\n  "mcpServers": {\n    "fastsh": {\n      "command": "C:\\\\Users\\\\<KullaniciAdin>\\\\AppData\\\\Local\\\\fastsh\\\\fastsh.exe",\n      "args": ["mcp"]\n    }\n  }\n}`}
          copiedId={copiedId}
          onCopy={handleCopy}
        />

        <h3 className="fast-subheading">Codex CLI (%USERPROFILE%\.codex\config.toml)</h3>
        <CodeBlock
          id="mcp-codex"
          label="TOML · Codex CLI"
          code={`[mcp_servers.fastsh]\ncommand = 'C:\\Users\\<KullaniciAdin>\\AppData\\Local\\fastsh\\fastsh.exe'\nargs = ['mcp']`}
          copiedId={copiedId}
          onCopy={handleCopy}
        />
      </section>

      {/* SECTION 4: PRACTICAL TIPS */}
      <section className="bento-card fast-section">
        <div className="fast-section-head">
          <div>
            <span className="bento-section-eyebrow">4 · GÜNLÜK KULLANIM</span>
            <h2>Deneyimlerimiz ve pratik ipuçları</h2>
          </div>
        </div>

        <div className="fast-tips-grid">
          <div className="fast-tip-card">
            <strong>Yerel tasarruf paneli (fastsh ui)</strong>
            <p>
              <code className="fast-inline-code">fastsh ui</code> yalnızca{' '}
              <code className="fast-inline-code">127.0.0.1</code> üzerinde çalışır, sıfır telemetri ile kazandığın
              süreyi ve tahmini token/maliyet tasarrufunu gösterir. Terminal özeti için{' '}
              <code className="fast-inline-code">fastsh stats</code> kullanabilirsin.
            </p>
          </div>
          <div className="fast-tip-card">
            <strong>3 temiz MCP aracı</strong>
            <p>
              Model bağlamını şişirmemek için yalnızca <code className="fast-inline-code">run</code> (tek komut),{' '}
              <code className="fast-inline-code">run_batch</code> (paralel paket, en büyük hız ve token kazancı) ve{' '}
              <code className="fast-inline-code">session</code> (dev server / watcher) sunar.
            </p>
          </div>
          <div className="fast-tip-card">
            <strong>Hook&apos;u tek komutta atlama</strong>
            <p>
              Gerçek PowerShell gereken bir komutta satır sonuna <code className="fast-inline-code"># allow-shell</code>{' '}
              ekle veya <code className="fast-inline-code">FASTSH_DISABLE_HOOK=1</code> ayarla. Belirli yerleşikleri
              kapatmak için <code className="fast-inline-code">$env:FASTSH_NO_BUILTIN = &quot;awk,jq&quot;</code>{' '}
              kullanabilirsin.
            </p>
          </div>
          <div className="fast-tip-card">
            <strong>Kontrollü güncelleme</strong>
            <p>
              Arka planda asla kendi kendine güncellenmez. Yeni sürüm kontrolü ve SHA-256 doğrulamalı güncelleme için{' '}
              <code className="fast-inline-code">fastsh update --check</code> ve{' '}
              <code className="fast-inline-code">fastsh update</code> yeterlidir.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: SECURITY, BUILD FROM SOURCE & UNINSTALL */}
      <section className="bento-card fast-section">
        <div className="fast-section-head">
          <div>
            <span className="bento-section-eyebrow">5 · GÜVENLİK &amp; SORUN GİDERME</span>
            <h2>Güvenlik sınırları, kaynaktan derleme ve temiz kaldırma</h2>
          </div>
          <span className="fast-badge">
            <ShieldAlert size={12} /> Kurmadan önce oku
          </span>
        </div>

        <div className="fast-warn-box" role="note">
          <AlertTriangle size={20} className="fast-warn-icon" />
          <div className="fast-warn-body">
            <strong>Önemli güvenlik uyarısı: --root bir işletim sistemi sandbox&apos;ı değildir</strong>
            <span>
              <code className="fast-inline-code">--root</code> veya <code className="fast-inline-code">FASTSH_ROOT</code>{' '}
              yalnızca <code className="fast-inline-code">fastsh</code>&apos;in kendi yerleşik dosya komutlarını o
              klasörle sınırlar. <code className="fast-inline-code">python</code>,{' '}
              <code className="fast-inline-code">node</code>, <code className="fast-inline-code">git</code>,{' '}
              <code className="fast-inline-code">cargo</code> veya <code className="fast-inline-code">powershell</code>{' '}
              gibi dış programlar normal Windows kullanıcı yetkinle çalışır. Güvenmediğin projelerde Docker, VM veya
              Windows Sandbox kullan.
            </span>
          </div>
        </div>

        <h3 className="fast-subheading" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Wrench size={16} /> Antivirüs yanlış alarm verirse (kaynaktan derleme)
        </h3>
        <p className="fast-section-desc">
          İmzasız <code className="fast-inline-code">.exe</code> dosyaları Win32 Job Object kullandığı için bazı
          davranışsal antivirüsler yanlış alarm verebilir. Bilgisayarında Rust (<code className="fast-inline-code">cargo</code>)
          kuruluysa repoyu klonlayıp kendi binary&apos;ni derleyebilirsin:
        </p>
        <CodeBlock
          id="build-source"
          label="PowerShell · Kaynaktan Derleme (Rust)"
          code={`git clone https://github.com/QwinkleTee/fastsh.git\ncd fastsh\ncargo test --locked\ncargo build --release --locked\n.\\target\\release\\fastsh.exe doctor`}
          copiedId={copiedId}
          onCopy={handleCopy}
        />

        <h3 className="fast-subheading" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Trash2 size={16} /> Tamamen kaldırma (temiz rollback)
        </h3>
        <p className="fast-section-desc">
          Kurulumu geri almak ve tüm MCP kayıtlarını, kuralları, hook&apos;ları ve Başlat Menüsü kısayolunu temizlemek
          için şu iki komut yeterlidir:
        </p>
        <CodeBlock
          id="uninstall"
          label="PowerShell · Temiz Kaldırma"
          code={`fastsh uninstall\nRemove-Item -Recurse -Force -ErrorAction SilentlyContinue "$env:LOCALAPPDATA\\fastsh"`}
          copiedId={copiedId}
          onCopy={handleCopy}
        />
      </section>

      {/* DOWNLOADS & RELATED */}
      <section className="bento-card fast-section">
        <div className="fast-section-head">
          <div>
            <span className="bento-section-eyebrow">İNDİRİLEBİLİR DOSYALAR &amp; BAĞLANTILAR</span>
            <h2>Tüm kaynaklar tek yerde</h2>
          </div>
        </div>

        <div className="fast-download-list">
          <a
            href="/downloads/fastsh-kurulum-rehberi.md"
            download="fastsh-kurulum-rehberi.md"
            className="fast-download-item"
          >
            <div>
              <strong>fastsh-kurulum-rehberi.md</strong>
              <span>Tam Windows kurulum ve deneyim rehberi · Markdown (13,5 KB)</span>
            </div>
            <Download size={18} style={{ color: 'var(--cobalt)', flexShrink: 0 }} />
          </a>

          <a
            href="https://github.com/QwinkleTee/fastsh"
            target="_blank"
            rel="noopener noreferrer"
            className="fast-download-item"
          >
            <div>
              <strong>QwinkleTee/fastsh</strong>
              <span>Resmi GitHub deposu ve MIT açık kaynak kodu</span>
            </div>
            <ExternalLink size={18} style={{ color: 'var(--cobalt)', flexShrink: 0 }} />
          </a>
        </div>
      </section>

      <section className="bento-card fast-related-bar">
        <p>
          Claude&apos;da token tasarrufu yöntemlerini de incelemek istersen diğer rehbere geçebilirsin.
        </p>
        <button
          type="button"
          className="ec-btn-ghost"
          onClick={() => onNavigate('claude-token-direktifleri')}
        >
          Claude&apos;un Kendi Mühendislerinden Direktifler <ArrowRight size={15} />
        </button>
      </section>
    </main>
  );
}
