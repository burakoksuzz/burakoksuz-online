import { WRAPPED_I18N } from './i18n';
import { SPOTIFY_PALETTES } from './palettes';
import type { ShareAspect, ShareThemeId, WrappedLang, WrappedStats } from './types';

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function formatShortTokens(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${Math.round(n / 1_000)}K`;
  return String(n);
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

let cachedGrainPattern: HTMLCanvasElement | null = null;
function getGrainCanvas(): HTMLCanvasElement {
  if (cachedGrainPattern) return cachedGrainPattern;
  const g = document.createElement('canvas');
  g.width = 128;
  g.height = 128;
  const gCtx = g.getContext('2d');
  if (gCtx) {
    const img = gCtx.createImageData(128, 128);
    const data = img.data;
    for (let i = 0; i < data.length; i += 4) {
      const v = Math.floor(Math.random() * 255);
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = 20;
    }
    gCtx.putImageData(img, 0, 0);
  }
  cachedGrainPattern = g;
  return g;
}

function drawSpotifyRippleBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  stops: [string, string, string, string, string, string],
) {
  const [base, c1, c2, c3, c4, c5] = stops;

  // Base dark charcoal fill
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, width, height);

  // Top concentric ripple arc
  ctx.save();
  ctx.translate(width / 2, -height * 0.08);
  ctx.scale(1.35, 0.72);
  const topR = height * 0.72;
  const topGrad = ctx.createRadialGradient(0, 0, topR * 0.04, 0, 0, topR);
  topGrad.addColorStop(0.0, hexToRgba(c5, 0.95));
  topGrad.addColorStop(0.22, hexToRgba(c4, 0.85));
  topGrad.addColorStop(0.38, hexToRgba(c2, 0.72));
  topGrad.addColorStop(0.54, hexToRgba(c1, 0.62));
  topGrad.addColorStop(0.74, hexToRgba(base, 0.96));
  topGrad.addColorStop(1.0, hexToRgba(base, 0));
  ctx.fillStyle = topGrad;
  ctx.beginPath();
  ctx.arc(0, 0, topR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Bottom concentric ripple arc
  ctx.save();
  ctx.translate(width / 2, height * 1.08);
  ctx.scale(1.35, 0.72);
  const botR = height * 0.74;
  const botGrad = ctx.createRadialGradient(0, 0, botR * 0.04, 0, 0, botR);
  botGrad.addColorStop(0.0, hexToRgba(c5, 0.95));
  botGrad.addColorStop(0.22, hexToRgba(c3, 0.8));
  botGrad.addColorStop(0.38, hexToRgba(c2, 0.68));
  botGrad.addColorStop(0.54, hexToRgba(c1, 0.58));
  botGrad.addColorStop(0.75, hexToRgba(base, 0.96));
  botGrad.addColorStop(1.0, hexToRgba(base, 0));
  ctx.fillStyle = botGrad;
  ctx.beginPath();
  ctx.arc(0, 0, botR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Subtle dark center band vignette so text always pops
  const midGrad = ctx.createLinearGradient(0, height * 0.22, 0, height * 0.78);
  midGrad.addColorStop(0, hexToRgba(base, 0));
  midGrad.addColorStop(0.35, hexToRgba(base, 0.55));
  midGrad.addColorStop(0.65, hexToRgba(base, 0.55));
  midGrad.addColorStop(1, hexToRgba(base, 0));
  ctx.fillStyle = midGrad;
  ctx.fillRect(0, height * 0.2, width, height * 0.6);

  // Film grain overlay
  const grain = getGrainCanvas();
  const pattern = ctx.createPattern(grain, 'repeat');
  if (pattern) {
    ctx.save();
    ctx.globalAlpha = 0.65;
    ctx.fillStyle = pattern;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }
}

export function renderShareCardDataUrl(
  stats: WrappedStats,
  lang: WrappedLang,
  themeId: ShareThemeId,
  customName?: string,
  aspect: ShareAspect = 'story',
  logoImg?: HTMLImageElement | null,
): string {
  const isSquare = aspect === 'square';
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = isSquare ? 1080 : 1920;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const t = WRAPPED_I18N[lang];
  const palette = SPOTIFY_PALETTES[themeId] ?? SPOTIFY_PALETTES.lime_ripple;
  const platformName = stats.platform === 'chatgpt' ? 'ChatGPT' : 'Claude';
  const yearText = stats.year === 'all' ? t.shareCard.allTime : String(stats.year);
  const numLocale = lang === 'tr' ? 'tr-TR' : 'en-US';
  const cleanName = customName?.trim();

  const displayFont = (weight: number, size: number) =>
    `${weight} ${size}px "Bricolage Grotesque", "Unbounded", Inter, -apple-system, BlinkMacSystemFont, sans-serif`;
  const monoFont = (weight: number, size: number) =>
    `${weight} ${size}px "Plus Jakarta Sans", Inter, -apple-system, sans-serif`;

  const fitFontSize = (
    text: string,
    maxWidth: number,
    maxSize: number,
    minSize: number,
    weight = 800,
  ) => {
    let size = maxSize;
    ctx.font = displayFont(weight, size);
    while (size > minSize && ctx.measureText(text).width > maxWidth) {
      size -= 2;
      ctx.font = displayFont(weight, size);
    }
    return size;
  };

  const ellipsis = (text: string, maxWidth: number) => {
    if (ctx.measureText(text).width <= maxWidth) return text;
    let out = text;
    while (out.length > 1 && ctx.measureText(`${out}...`).width > maxWidth) {
      out = out.slice(0, -1);
    }
    return `${out}...`;
  };

  drawSpotifyRippleBackground(ctx, canvas.width, canvas.height, palette.stops);

  const arch = t.archetypes[stats.archetype];
  const personalityKicker =
    stats.platform === 'claude' ? t.shareCard.personalityClaude : t.shareCard.personalityChatGPT;

  const fourthMetric: [string, string] =
    stats.totalTokens && stats.totalTokens > 0
      ? [formatShortTokens(stats.totalTokens), t.shareCard.tokens]
      : [`${stats.longestStreak} ${t.shareCard.daysUnit}`, t.shareCard.streak];

  const statTiles: Array<[string, string]> = [
    [`${stats.estimatedHours.toLocaleString(numLocale)}h`, `${t.shareCard.hoursWith} ${platformName}`],
    [stats.userMessages.toLocaleString(numLocale), t.shareCard.promptsSent],
    [stats.activeDays.toLocaleString(numLocale), t.shareCard.activeDays],
    fourthMetric,
  ];

  const textWhite = '#FFFFFF';
  const textMuted = 'rgba(255, 255, 255, 0.72)';
  const glassFill = 'rgba(18, 18, 22, 0.56)';
  const glassStroke = 'rgba(255, 255, 255, 0.14)';

  const drawLogoBadge = (bx: number, by: number, size: number, radius: number) => {
    if (!logoImg || !logoImg.complete || logoImg.naturalWidth === 0) return;
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
    roundRect(ctx, bx, by, size, size, radius);
    ctx.fill();
    const pad = Math.round(size * 0.18);
    const maxDim = size - pad * 2;
    const ratio = Math.min(maxDim / logoImg.naturalWidth, maxDim / logoImg.naturalHeight);
    const dw = logoImg.naturalWidth * ratio;
    const dh = logoImg.naturalHeight * ratio;
    ctx.drawImage(logoImg, bx + (size - dw) / 2, by + (size - dh) / 2, dw, dh);
    ctx.restore();
  };

  const letterColors = [palette.accent, palette.secondary, '#FFD166'];

  const drawStackedTraits = (
    traits: Array<{ letter: string; word: string }>,
    tx: number,
    startY: number,
    rowStep: number,
    fontSize: number,
  ) => {
    traits.slice(0, 3).forEach((tr, idx) => {
      const ry = startY + idx * rowStep;
      ctx.font = displayFont(800, fontSize);
      ctx.fillStyle = letterColors[idx % letterColors.length];
      ctx.fillText(tr.letter, tx, ry);

      const letterW = ctx.measureText(tr.letter).width;
      ctx.fillStyle = textMuted;
      ctx.font = monoFont(700, Math.round(fontSize * 0.85));
      const arrowX = tx + letterW + 14;
      ctx.fillText('→', arrowX, ry);

      const arrowW = ctx.measureText('→').width;
      ctx.fillStyle = textWhite;
      ctx.font = displayFont(700, Math.round(fontSize * 0.92));
      ctx.fillText(tr.word, arrowX + arrowW + 14, ry);
    });
  };

  if (isSquare) {
    // 1080x1080 Square Layout
    drawLogoBadge(920, 74, 88, 24);
    ctx.fillStyle = palette.accent;
    ctx.font = monoFont(700, 24);
    ctx.fillText(`${platformName.toUpperCase()} WRAPPED ${yearText}`, 72, 108);

    const headlineText = cleanName
      ? lang === 'tr'
        ? `${cleanName} · 2026 Özetim`
        : `${cleanName} · 2026 Wrapped`
      : lang === 'tr'
        ? `${platformName} 2026 Özetim`
        : `${platformName} 2026 Wrapped`;
    const hlSize = fitFontSize(headlineText, 810, 62, 36);
    ctx.fillStyle = textWhite;
    ctx.font = displayFont(800, hlSize);
    ctx.fillText(ellipsis(headlineText, 810), 72, 182);

    // Glass personality panel with 3 stacked multi-color traits
    ctx.fillStyle = glassFill;
    ctx.strokeStyle = glassStroke;
    ctx.lineWidth = 2;
    roundRect(ctx, 72, 222, 936, 268, 32);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = textMuted;
    ctx.font = monoFont(700, 20);
    ctx.fillText(personalityKicker, 110, 268);

    const archSize = fitFontSize(arch.name, 860, 62, 38);
    ctx.fillStyle = palette.accent;
    ctx.font = displayFont(800, archSize);
    ctx.fillText(arch.name, 110, 268 + archSize + 4);

    drawStackedTraits(arch.traits, 112, 380, 38, 26);

    // 2x2 stat tiles
    statTiles.forEach(([val, lbl], i) => {
      const sx = 72 + (i % 2) * 480;
      const sy = 516 + Math.floor(i / 2) * 168;
      ctx.fillStyle = glassFill;
      ctx.strokeStyle = glassStroke;
      roundRect(ctx, sx, sy, 456, 148, 26);
      ctx.fill();
      ctx.stroke();

      const vs = fitFontSize(val, 400, 64, 34);
      ctx.fillStyle = palette.accent;
      ctx.font = displayFont(800, vs);
      ctx.fillText(val, sx + 28, sy + 76);

      ctx.fillStyle = textMuted;
      ctx.font = monoFont(700, 20);
      ctx.fillText(ellipsis(lbl.toUpperCase(), 400), sx + 28, sy + 120);
    });

    // Top model + footer
    const topModel = stats.topModels[0]?.name ?? platformName;
    const topThemeName = stats.themes[0] ? t.themes[stats.themes[0].id] : t.themes.coding;
    ctx.fillStyle = textWhite;
    ctx.font = displayFont(700, 28);
    ctx.fillText(ellipsis(`${topModel}  ·  ${topThemeName}`, 936), 72, 912);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.fillRect(72, 954, 936, 2);
    ctx.fillStyle = textMuted;
    ctx.font = monoFont(700, 22);
    ctx.fillText('burakoksuz.online', 72, 1006);

    return canvas.toDataURL('image/png');
  }

  // 1080x1920 Story Layout (Inspired by Spotify Wrapped 2026)
  drawLogoBadge(900, 148, 96, 26);
  ctx.fillStyle = palette.accent;
  ctx.font = monoFont(700, 28);
  ctx.fillText(`${platformName.toUpperCase()} WRAPPED ${yearText}`, 84, 210);

  ctx.fillStyle = textWhite;
  if (cleanName) {
    const nameSize = fitFontSize(cleanName, 790, 80, 44);
    ctx.font = displayFont(800, nameSize);
    ctx.fillText(ellipsis(cleanName, 790), 84, 306);
    ctx.font = displayFont(800, 58);
    ctx.fillText(
      ellipsis(
        lang === 'tr' ? `${platformName} 2026 Özetim` : `${platformName} 2026 Wrapped`,
        910,
      ),
      84,
      384,
    );
  } else {
    ctx.font = displayFont(800, 80);
    if (lang === 'tr') {
      ctx.fillText(ellipsis(`${platformName} 2026`, 790), 84, 306);
      ctx.fillText('Özetim', 84, 396);
    } else {
      ctx.fillText(ellipsis(`${platformName} 2026`, 790), 84, 306);
      ctx.fillText('Wrapped', 84, 396);
    }
  }

  // Spotify-style numbered list: Top Models when available, otherwise Top Topics
  const listY = 486;
  const hasRealModels = stats.topModels.length > 0;
  ctx.fillStyle = textWhite;
  ctx.font = displayFont(700, 34);
  ctx.fillText(hasRealModels ? t.shareCard.topModelsCol : t.shareCard.topTopicsCol, 84, listY);

  const rankedList = hasRealModels
    ? stats.topModels.slice(0, 3).map((m) => ({
        title: m.name,
        sub: `${m.count.toLocaleString(numLocale)} ${t.slides.modelsCountUnit}`,
      }))
    : stats.themes.slice(0, 3).map((th) => ({
        title: t.themes[th.id],
        sub: `%${th.pct}`,
      }));

  rankedList.forEach((item, idx) => {
    const ry = listY + 76 + idx * 112;
    ctx.fillStyle = palette.accent;
    ctx.font = displayFont(800, 56);
    ctx.fillText(`${idx + 1}`, 84, ry);

    const mSize = fitFontSize(item.title, 810, 50, 34);
    ctx.font = displayFont(800, mSize);
    ctx.fillText(ellipsis(item.title, 810), 156, ry);

    ctx.fillStyle = textMuted;
    ctx.font = displayFont(500, 26);
    ctx.fillText(item.sub, 156, ry + 34);
  });

  // Glass Personality Card with 3 stacked multi-color traits
  const pY = 856;
  ctx.fillStyle = glassFill;
  ctx.strokeStyle = glassStroke;
  ctx.lineWidth = 2;
  roundRect(ctx, 84, pY, 912, 320, 36);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = textMuted;
  ctx.font = monoFont(700, 22);
  ctx.fillText(personalityKicker, 124, pY + 52);

  const archSize = fitFontSize(arch.name, 830, 74, 42);
  ctx.fillStyle = palette.accent;
  ctx.font = displayFont(800, archSize);
  ctx.fillText(arch.name, 124, pY + 52 + archSize + 8);

  drawStackedTraits(arch.traits, 124, pY + 186, 46, 32);

  // 2x2 Glass Stat Tiles
  statTiles.forEach(([val, lbl], i) => {
    const sx = 84 + (i % 2) * 468;
    const sy = 1204 + Math.floor(i / 2) * 190;
    ctx.fillStyle = glassFill;
    ctx.strokeStyle = glassStroke;
    roundRect(ctx, sx, sy, 444, 168, 28);
    ctx.fill();
    ctx.stroke();

    const vs = fitFontSize(val, 390, 70, 36);
    ctx.fillStyle = palette.accent;
    ctx.font = displayFont(800, vs);
    ctx.fillText(val, sx + 28, sy + 86);

    ctx.fillStyle = textMuted;
    ctx.font = monoFont(700, 22);
    ctx.fillText(ellipsis(lbl.toUpperCase(), 390), sx + 28, sy + 136);
  });

  // Top Genre / Theme line
  const topThemeName = stats.themes[0] ? t.themes[stats.themes[0].id] : t.themes.coding;
  ctx.fillStyle = textMuted;
  ctx.font = monoFont(700, 22);
  ctx.fillText(t.shareCard.topTopicLabel, 84, 1638);
  ctx.fillStyle = textWhite;
  ctx.font = displayFont(800, 42);
  ctx.fillText(ellipsis(topThemeName, 912), 84, 1692);

  // Footer
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.fillRect(84, 1744, 912, 2);

  ctx.fillStyle = textMuted;
  ctx.font = monoFont(700, 24);
  ctx.fillText('burakoksuz.online', 84, 1804);

  return canvas.toDataURL('image/png');
}
