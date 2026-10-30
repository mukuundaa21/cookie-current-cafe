/**
 * Hero scroll-video frame configuration.
 *
 * Export your scroll video as JPEG frames and drop the originals in:
 *   /public/assets/hero-frames/
 *
 * The site serves lighter, web-optimized copies of those frames from
 * /public/assets/hero-frames-web/ (same file names). Keep both folders in
 * sync when re-exporting: originals in hero-frames, optimized in
 * hero-frames-web (max 1600px wide is plenty).
 *
 * Name frames sequentially (ezgif naming), with no gaps:
 *   ezgif-frame-020.jpg, ezgif-frame-021.jpg, ezgif-frame-022.jpg, ...
 *
 * The hero detects how many frames exist automatically and scrubs
 * through them as the visitor scrolls the home page.
 */
export const heroFramesConfig = {
  /** Public folder served to the browser (optimized copies). */
  folder: "/assets/hero-frames-web",
  /** Frame file naming pattern from ezgif export: ezgif-frame-020.jpg ... */
  fileName: (n: number) => `ezgif-frame-${String(n).padStart(3, "0")}.jpg`,
  /** First frame number present in the folder. */
  firstFrame: 20,
  /** Upper bound when probing for frames. */
  maxFrames: 400,
};

/** Absolute frame-number URL, e.g. frame 25 -> /assets/hero-frames-web/ezgif-frame-025.jpg */
export function heroFrameUrl(n: number): string {
  return `${heroFramesConfig.folder}/${heroFramesConfig.fileName(n)}`;
}

/**
 * URL for the i-th frame of the animation (1-based ordinal).
 * Maps ordinal 1 -> heroFramesConfig.firstFrame, ordinal 2 -> firstFrame + 1, ...
 */
export function frameAt(ordinal: number): string {
  return heroFrameUrl(heroFramesConfig.firstFrame + ordinal - 1);
}
