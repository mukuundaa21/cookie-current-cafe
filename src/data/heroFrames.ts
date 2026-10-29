/**
 * Hero scroll-video frame configuration.
 *
 * Export your scroll video as JPEG frames and drop them in:
 *   /public/assets/hero-frames/
 *
 * Name them sequentially, starting at 001:
 *   frame_001.jpg, frame_002.jpg, frame_003.jpg, ...
 *
 * The hero detects how many frames exist automatically and scrubs
 * through them as the visitor scrolls the home page.
 */
export const heroFramesConfig = {
  /** Public folder that holds the JPEG frames (do not change). */
  folder: "/assets/hero-frames",
  /** Frame file naming pattern: frame_001.jpg, frame_002.jpg, ... */
  fileName: (n: number) => `frame_${String(n).padStart(3, "0")}.jpg`,
  /** First frame number. */
  firstFrame: 1,
  /** Upper bound when probing for frames. */
  maxFrames: 400,
};

export function heroFrameUrl(n: number): string {
  return `${heroFramesConfig.folder}/${heroFramesConfig.fileName(n)}`;
}
