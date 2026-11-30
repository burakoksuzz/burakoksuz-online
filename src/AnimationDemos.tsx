import React, { useEffect, useRef } from 'react';

export type DemoKey = 'kinetic' | 'globe' | 'terrain' | 'ring' | 'cursor' | 'splitflap';

export interface DemoItem {
  key: DemoKey;
  promptId: number;
  label: string;
  category: string;
}

export const LIVE_DEMOS: DemoItem[] = [
  { key: 'kinetic', promptId: 1, label: '01. Kinetic Type', category: 'Type' },
  { key: 'globe', promptId: 3, label: '03. Globe Arcs', category: '3D' },
  { key: 'terrain', promptId: 5, label: '05. Terrain Mesh', category: '3D' },
  { key: 'ring', promptId: 7, label: '07. Type Ring', category: '3D' },
  { key: 'cursor', promptId: 8, label: '08. Cursor Tour', category: 'UI' },
  { key: 'splitflap', promptId: 10, label: '10. Split Flap', category: 'Type' },
];

const INK = '#0B0B0C';
const BONE = '#F3F3F1';
const WHITE = '#FFFFFF';
const COBALT = '#4F7CFF';
const LIGHT_COBALT = '#99B4FF';

function easeOut(x: number) {
  const c = Math.max(0, Math.min(1, x));
  return 1 - Math.pow(1 - c, 3);
}

function drawKinetic(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const seg = t < 0.33 ? 0 : t < 0.66 ? 1 : 2;
  const localT = seg === 0 ? t / 0.33 : seg === 1 ? (t - 0.33) / 0.33 : (t - 0.66) / 0.34;
  const words = ['Make', 'it', 'move'];
  const bgs = [COBALT, INK, BONE];
  const fgs = [INK, BONE, INK];

  ctx.fillStyle = bgs[seg];
  ctx.fillRect(0, 0, w, h);

  const e = easeOut(Math.min(1, localT * 1.4));
  const scale = 1.08 - 0.08 * e;
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.scale(scale, scale);

  ctx.font = '700 176px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = fgs[seg];
  const yOffset = (1 - e) * 48;
  ctx.globalAlpha = Math.min(1, localT * 3);
  ctx.fillText(words[seg], 0, yOffset);

  if (seg === 2 && localT > 0.45) {
    const dotE = easeOut((localT - 0.45) / 0.3);
    ctx.fillStyle = COBALT;
    ctx.beginPath();
    ctx.arc(245, 42, 18 * dotE, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.fillStyle = fgs[seg];
  ctx.globalAlpha = 0.65;
  ctx.font = '500 12px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`WORD 0${seg + 1}`, 28, h - 24);
  ctx.globalAlpha = 1;
}

function drawGlobe(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, w, h);

  const cx = w / 2;
  const cy = h / 2;
  const r = 175 * (0.88 + 0.12 * easeOut(Math.min(1, t * 1.5)));
  const rot = t * Math.PI * 1.2;

  const grad = ctx.createRadialGradient(cx, cy, r * 0.4, cx, cy, r * 1.5);
  grad.addColorStop(0, 'rgba(79, 124, 255, 0.25)');
  grad.addColorStop(1, 'rgba(79, 124, 255, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const pts: { x: number; y: number; z: number }[] = [];
  for (let lat = -80; lat <= 80; lat += 20) {
    const phi = (lat * Math.PI) / 180;
    for (let lon = 0; lon < 360; lon += 20) {
      const theta = ((lon * Math.PI) / 180) + rot;
      const x = Math.cos(phi) * Math.sin(theta);
      const y = Math.sin(phi);
      const z = Math.cos(phi) * Math.cos(theta);
      pts.push({ x: cx + x * r, y: cy - y * r, z });
    }
  }

  ctx.strokeStyle = 'rgba(243, 243, 241, 0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  for (const p of pts) {
    ctx.fillStyle = p.z > 0 ? 'rgba(243, 243, 241, 0.72)' : 'rgba(243, 243, 241, 0.14)';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.z > 0 ? 2 : 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cobalt route arcs
  const arcCount = 7;
  for (let i = 0; i < arcCount; i++) {
    const pStart = Math.max(0, (t - i * 0.06) / 0.5);
    const prog = Math.min(1, easeOut(pStart));
    if (prog <= 0) continue;
    const angle = (i / arcCount) * Math.PI * 2 + 0.4;
    const tx = cx + Math.cos(angle) * r * 0.72;
    const ty = cy + Math.sin(angle) * r * 0.58;
    const mx = (cx + tx) / 2;
    const my = (cy + ty) / 2 - 65;

    ctx.strokeStyle = COBALT;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    for (let s = 0; s <= 24 * prog; s++) {
      const u = s / 24;
      const qx = (1 - u) * (1 - u) * cx + 2 * (1 - u) * u * mx + u * u * tx;
      const qy = (1 - u) * (1 - u) * cy + 2 * (1 - u) * u * my + u * u * ty;
      ctx.lineTo(qx, qy);
    }
    ctx.stroke();

    const hx = (1 - prog) * (1 - prog) * cx + 2 * (1 - prog) * prog * mx + prog * prog * tx;
    const hy = (1 - prog) * (1 - prog) * cy + 2 * (1 - prog) * prog * my + prog * prog * ty;
    ctx.fillStyle = WHITE;
    ctx.beginPath();
    ctx.arc(hx, hy, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = COBALT;
  ctx.beginPath();
  ctx.arc(cx, cy, 6, 0, Math.PI * 2);
  ctx.fill();
}

function drawTerrain(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, w, h);

  const horizon = h * 0.42;
  const sunR = 76 * (0.8 + 0.2 * easeOut(Math.min(1, t * 2)));

  const sunGrad = ctx.createRadialGradient(w / 2, horizon, 10, w / 2, horizon, sunR * 2.2);
  sunGrad.addColorStop(0, COBALT);
  sunGrad.addColorStop(0.45, 'rgba(79, 124, 255, 0.5)');
  sunGrad.addColorStop(1, 'rgba(79, 124, 255, 0)');
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.arc(w / 2, horizon, sunR * 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = COBALT;
  ctx.beginPath();
  ctx.arc(w / 2, horizon, sunR, Math.PI, 0);
  ctx.fill();

  const rows = 18;
  const cols = 30;
  const scroll = (t * 4) % 1;

  for (let r = rows; r >= 1; r--) {
    const z = (r - scroll) / rows;
    if (z <= 0.02) continue;
    const persp = 1 / (z * 2.6 + 0.2);
    const yBase = horizon + (h - horizon) * Math.pow(1 - z, 1.45);
    const alpha = Math.max(0.08, 1 - z);

    ctx.beginPath();
    for (let c = 0; c <= cols; c++) {
      const nx = (c / cols - 0.5) * 2;
      const valley = Math.pow(Math.abs(nx), 1.7) * 75;
      const wave = Math.sin(nx * 5 + r * 0.6) * 14 * Math.abs(nx);
      const px = w / 2 + nx * w * 0.62 * persp;
      const py = yBase - (valley + wave) * persp * 0.45;
      if (c === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = `rgba(243, 243, 241, ${alpha * 0.75})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
}

function drawTypeRing(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.fillStyle = BONE;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(11,11,12,0.12)';
  for (let x = 24; x < w; x += 24) {
    for (let y = 24; y < h; y += 24) {
      ctx.fillRect(x, y, 1.5, 1.5);
    }
  }

  const text = 'CLAUDE ANIMATIONS • NOW IN 3D • ';
  const cx = w / 2;
  const cy = h / 2;
  const rx = 290 * (0.88 + 0.12 * easeOut(Math.min(1, t * 2)));
  const ry = 76;

  ctx.strokeStyle = 'rgba(11,11,12,0.2)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();

  const letters = text.split('');
  const entries = letters.map((ch, idx) => {
    const angle = (idx / letters.length) * Math.PI * 2 + t * Math.PI * 2;
    const z = Math.sin(angle);
    const x = cx + Math.cos(angle) * rx;
    const y = cy + z * ry;
    const isHighlight = idx >= 20 && idx <= 28;
    return { ch, x, y, z, angle, isHighlight };
  });

  entries.sort((a, b) => a.z - b.z);
  ctx.font = '700 44px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (const item of entries) {
    const squeeze = Math.max(0.18, Math.abs(Math.sin(item.angle)));
    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.scale(squeeze, 1);
    if (item.z < 0) {
      ctx.scale(-1, 1);
      ctx.globalAlpha = 0.16;
    } else {
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = item.isHighlight ? COBALT : INK;
    ctx.fillText(item.ch, 0, 0);
    ctx.restore();
  }
}

function drawCursorTour(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.fillStyle = WHITE;
  ctx.fillRect(0, 0, w, h);

  const tiles = ['01. Glide', '02. Press', 'Done'];
  const tileW = 200;
  const tileH = 128;
  const gap = 24;
  const startX = (w - (tileW * 3 + gap * 2)) / 2;
  const y = h / 2 - tileH / 2;
  const clicked = t > 0.62;

  tiles.forEach((label, idx) => {
    const x = startX + idx * (tileW + gap);
    ctx.save();
    if (idx === 2 && !clicked) {
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = 'rgba(11,11,12,0.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, tileW, tileH, 16);
      ctx.stroke();
    } else {
      ctx.fillStyle = idx === 2 ? COBALT : WHITE;
      ctx.strokeStyle = idx === 2 ? COBALT : 'rgba(11,11,12,0.1)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(x, y, tileW, tileH, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = idx === 2 ? WHITE : INK;
      ctx.font = '600 18px Inter, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + tileW / 2, y + tileH / 2);
    }
    ctx.restore();
  });

  // Cursor
  const moveE = easeOut(Math.min(1, Math.max(0, (t - 0.06) / 0.52)));
  const targetX = startX + 2 * (tileW + gap) + tileW * 0.55;
  const targetY = y + tileH * 0.55;
  const curX = w - 90 + (targetX - (w - 90)) * moveE;
  const curY = h - 70 + (targetY - (h - 70)) * moveE;

  ctx.save();
  ctx.translate(curX, curY);
  const pressScale = t > 0.58 && t < 0.68 ? 0.86 : 1;
  ctx.scale(pressScale, pressScale);
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 22);
  ctx.lineTo(6, 17);
  ctx.lineTo(14, 21);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = COBALT;
  ctx.beginPath();
  ctx.roundRect(14, 14, 68, 24, 999);
  ctx.fill();
  ctx.fillStyle = WHITE;
  ctx.font = '600 11px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Burak', 48, 26);
  ctx.restore();
}

function drawSplitFlap(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, w, h);

  const word = 'CLAUDE'.split('');
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const tileW = 108;
  const tileH = 152;
  const gap = 14;
  const startX = (w - (tileW * 6 + gap * 5)) / 2;
  const y = h / 2 - tileH / 2;

  ctx.fillStyle = 'rgba(243,243,241,0.5)';
  ctx.font = '500 12px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('DEPARTURES', startX, y - 20);
  ctx.textAlign = 'right';
  ctx.fillText('GATE 50', startX + tileW * 6 + gap * 5, y - 20);

  word.forEach((ch, idx) => {
    const x = startX + idx * (tileW + gap);
    const doneAt = 0.22 + idx * 0.095;
    const settled = t >= doneAt;
    const displayChar = settled
      ? ch
      : alphabet[Math.floor((t * 36 + idx * 5) % alphabet.length)];

    ctx.fillStyle = '#18191D';
    ctx.beginPath();
    ctx.roundRect(x, y, tileW, tileH, 14);
    ctx.fill();

    ctx.fillStyle = WHITE;
    ctx.font = '700 84px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(displayChar, x + tileW / 2, y + tileH / 2 + 2);

    ctx.fillStyle = INK;
    ctx.fillRect(x, y + tileH / 2 - 1.5, tileW, 3);
  });

  if (t > 0.78) {
    ctx.fillStyle = COBALT;
    ctx.beginPath();
    ctx.arc(startX + 8, y + tileH + 34, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = LIGHT_COBALT;
    ctx.font = '500 12px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('ON TIME · NOW RENDERING', startX + 22, y + tileH + 38);
  }
}

export function LiveAnimationCanvas({ demoKey }: { demoKey: DemoKey }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const elapsed = ((now - start) / 1000) % 3;
      const t = Math.min(1, elapsed / 2);

      const dpr = window.devicePixelRatio || 1;
      const w = 912;
      const h = 520;
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (demoKey === 'kinetic') drawKinetic(ctx, w, h, t);
      else if (demoKey === 'globe') drawGlobe(ctx, w, h, t);
      else if (demoKey === 'terrain') drawTerrain(ctx, w, h, t);
      else if (demoKey === 'ring') drawTypeRing(ctx, w, h, t);
      else if (demoKey === 'cursor') drawCursorTour(ctx, w, h, t);
      else drawSplitFlap(ctx, w, h, t);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [demoKey]);

  return <canvas ref={canvasRef} className="ec-demo-canvas" />;
}
