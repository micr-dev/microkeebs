/**
 * Paths of the files generated next to each source image.
 * Sizes and suffixes are set in src/data/optimize_images.mjs; originals run up to
 * 15 MB, so pages must never request them directly.
 */

/** 400px wide: gallery cards, thumbnails, preloader. */
export const getSmallSrc = (src: string) => src.replace(/\.\w+$/, '_sm.webp');

/** Up to 1600px wide: main image on build pages. */
export const getLargeSrc = (src: string) => src.replace(/\.\w+$/, '_lg.webp');

/** 40px pixelated placeholder: ./images/ID/1.webp -> /images/lqip/ID/1-lqip.png */
export const getLqipSrc = (src: string) =>
  src.replace(/^\.\/images\//, '/images/lqip/').replace(/\.\w+$/, '-lqip.png');
