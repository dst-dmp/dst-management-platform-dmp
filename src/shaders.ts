/** Theme-aware palettes for every Paper Shaders surface on the page. */
export const HERO_MESH = {
  light: ['#fdf8ff', '#f0e2ff', '#dcbfff', '#b388ff', '#8c57ff', '#ffffff'],
  dark: ['#05030a', '#1a0b33', '#4a16b8', '#a855f7', '#f0abfc', '#08050f'],
};

export const CAPABILITY_MESH = {
  light: ['#fbf8ff', '#ead9ff', '#d3b6ff', '#b18cff', '#8c57ff', '#f7efff'],
  dark: ['#06040c', '#1b0f3d', '#43219c', '#8c57ff', '#d0b0ff', '#0d0817'],
};

export const CLOUD_RING = {
  light: { back: '#f6f4fb', colors: ['#b18cff', '#ff9de2', '#7c4dff'] },
  dark: { back: '#07060c', colors: ['#c4a5ff', '#ff7ad9', '#6a35f0'] },
};

export const SOURCE_DITHER = {
  light: { back: '#ffffff', front: '#7c4dff' },
  dark: { back: '#0b0812', front: '#b18cff' },
};

export const PREVIEW_SWIRL = {
  light: { back: '#ece2ff', colors: ['#8c57ff', '#ff5fc8', '#38bdf8', '#c9a6ff'] },
  dark: { back: '#07060c', colors: ['#7c4dff', '#ff7ad9', '#2dd4bf', '#1b0f3d'] },
};

export const CTA_GRAIN = {
  light: {
    back: '#f5edff',
    colors: ['#c9a6ff', '#ffb7e6', '#a5d8ff', '#8c57ff'],
  },
  dark: {
    back: '#07060c',
    colors: ['#4c1d95', '#9d174d', '#0e7490', '#7c4dff'],
  },
};

/** Accent colour for the little dithering specimen, one per capability. */
export const DITHER_ACCENTS = {
  light: ['#7c4dff', '#d946ef', '#0284c7', '#d97706', '#059669', '#4f46e5'],
  dark: ['#a78bfa', '#f0abfc', '#38bdf8', '#fbbf24', '#34d399', '#818cf8'],
};

export const DITHER_SHAPES = ['sphere', 'wave', 'dots', 'swirl', 'ripple', 'warp'] as const;
