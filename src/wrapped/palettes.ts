import type { ShareThemeId } from './types';

export type SpotifyPaletteId =
  | 'lime_ripple'
  | 'coral_prism'
  | 'neon_contour'
  | 'rose_heat'
  | 'party_glow'
  | 'album_crate'
  | 'lavender_haze'
  | 'coral_night'
  | 'ice_spectrum'
  | 'olive_glow';

export interface SpotifyPalette {
  id: SpotifyPaletteId;
  label: string;
  stops: [string, string, string, string, string, string];
  accent: string;
  secondary: string;
}

export const SPOTIFY_PALETTES: Record<SpotifyPaletteId, SpotifyPalette> = {
  lime_ripple: {
    id: 'lime_ripple',
    label: 'Lime ripple',
    stops: ['#1F1F1F', '#3E3A6D', '#4C4A97', '#A0A0F4', '#7FA83A', '#CCEC74'],
    accent: '#CCEC74',
    secondary: '#A0A0F4',
  },
  coral_prism: {
    id: 'coral_prism',
    label: 'Coral prism',
    stops: ['#262521', '#6A782E', '#F8715F', '#989CFB', '#CFF6FC', '#67CFD6'],
    accent: '#F8715F',
    secondary: '#CFF6FC',
  },
  neon_contour: {
    id: 'neon_contour',
    label: 'Neon contour',
    stops: ['#222121', '#643837', '#B16254', '#14D66B', '#48A2DC', '#A4DEF8'],
    accent: '#14D66B',
    secondary: '#A4DEF8',
  },
  rose_heat: {
    id: 'rose_heat',
    label: 'Rose heat',
    stops: ['#302020', '#CC5C4C', '#F8715F', '#D387B0', '#989CFB', '#CFF6FC'],
    accent: '#F8715F',
    secondary: '#CFF6FC',
  },
  party_glow: {
    id: 'party_glow',
    label: 'Party glow',
    stops: ['#141320', '#3E3A8C', '#F4948C', '#78D8F0', '#A0A0F4', '#DCD8FF'],
    accent: '#F4948C',
    secondary: '#78D8F0',
  },
  album_crate: {
    id: 'album_crate',
    label: 'Album crate',
    stops: ['#1C1A3A', '#3A35B0', '#6F6AF0', '#3FBF7A', '#C9E46A', '#F2B54A'],
    accent: '#C9E46A',
    secondary: '#F2B54A',
  },
  lavender_haze: {
    id: 'lavender_haze',
    label: 'Lavender haze',
    stops: ['#1F1F1F', '#232239', '#3E3A6D', '#4C4A97', '#7293AB', '#A0A0F4'],
    accent: '#A0A0F4',
    secondary: '#7293AB',
  },
  coral_night: {
    id: 'coral_night',
    label: 'Coral night',
    stops: ['#1F1F1F', '#3B2A29', '#714945', '#CC5C4C', '#F4948C', '#52A280'],
    accent: '#F4948C',
    secondary: '#52A280',
  },
  ice_spectrum: {
    id: 'ice_spectrum',
    label: 'Ice spectrum',
    stops: ['#141414', '#B16254', '#14D66B', '#48A2DC', '#A0A0F4', '#CFF6FC'],
    accent: '#CFF6FC',
    secondary: '#14D66B',
  },
  olive_glow: {
    id: 'olive_glow',
    label: 'Olive glow',
    stops: ['#1F1F1F', '#222F1E', '#42452D', '#5A5A3A', '#C7797C', '#CCEC74'],
    accent: '#CCEC74',
    secondary: '#C7797C',
  },
};

export const SHARE_PALETTE_IDS: ShareThemeId[] = [
  'lime_ripple',
  'coral_prism',
  'neon_contour',
  'rose_heat',
  'party_glow',
  'album_crate',
];

export const SLIDE_PALETTE_MAP: Record<string, SpotifyPaletteId> = {
  cover: 'coral_prism',
  volume: 'neon_contour',
  rhythm: 'olive_glow',
  quiz: 'party_glow',
  clock: 'lavender_haze',
  models: 'lime_ripple',
  'claude-extras': 'ice_spectrum',
  themes: 'rose_heat',
  receipts: 'coral_night',
  archetype: 'album_crate',
  share: 'lime_ripple',
};

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function buildRippleCssBackground(palette: SpotifyPalette): string {
  const [base, c1, c2, c3, c4, c5] = palette.stops;
  const topRipple = `radial-gradient(125% 52% at 50% -10%, ${hexToRgba(c5, 0.92)} 0%, ${hexToRgba(c4, 0.78)} 18%, ${hexToRgba(c2, 0.65)} 34%, ${hexToRgba(c1, 0.55)} 48%, ${hexToRgba(base, 0.96)} 66%, transparent 78%)`;
  const bottomRipple = `radial-gradient(125% 54% at 50% 110%, ${hexToRgba(c5, 0.92)} 0%, ${hexToRgba(c3, 0.72)} 19%, ${hexToRgba(c2, 0.62)} 35%, ${hexToRgba(c1, 0.52)} 49%, ${hexToRgba(base, 0.96)} 67%, transparent 80%)`;
  return `${topRipple}, ${bottomRipple}, ${base}`;
}

export function buildSwatchGradient(palette: SpotifyPalette): string {
  return `linear-gradient(90deg, ${palette.stops.join(', ')})`;
}
