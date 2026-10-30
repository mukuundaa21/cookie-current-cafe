/**
 * Hero scroll-video frame configuration.
 *
 * Place JPEG frames inside:
 * public/assets/hero-frames/
 *
 * Expected filenames:
 * ezgif-frame-020.jpg
 * ezgif-frame-021.jpg
 * ezgif-frame-022.jpg
 * ...
 */

export const heroFramesConfig = {
  // Public folder containing the JPEG frames
  folder: "/assets/hero-frames",

  // ezgif sequential filename pattern
  fileName: (n: number) =>
    `ezgif-frame-${String(n).padStart(3, "0")}.jpg`,

  // First actual frame in your sequence
  firstFrame: 20,

  // Maximum number of frames to check
  maxFrames: 400,

  // Number of images downloaded simultaneously
  preloadConcurrency: 8,
};

/**
 * Generates the URL of an absolute frame number.
 *
 * Example:
 * 20 -> /assets/hero-frames/ezgif-frame-020.jpg
 */

export function heroFrameUrl(n: number): string {
  return `${heroFramesConfig.folder}/${heroFramesConfig.fileName(n)}`;
}

/**
 * Converts a 1-based animation position into
 * its corresponding actual filename.
 *
 * Ordinal 1 -> frame 020
 * Ordinal 2 -> frame 021
 * Ordinal 3 -> frame 022
 */

export function frameAt(ordinal: number): string {
  return heroFrameUrl(
    heroFramesConfig.firstFrame + ordinal - 1
  );
}
