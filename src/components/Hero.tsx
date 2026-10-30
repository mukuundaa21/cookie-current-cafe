import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { heroFramesConfig, frameAt } from "@/data/heroFrames";

/**
 * Loads and decodes one image.
 *
 * Returns null if the image does not exist or fails to load.
 */
function loadFrame(
  ordinal: number
): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();

    img.decoding = "async";

    img.onload = async () => {
      try {
        if (typeof img.decode === "function") {
          await img.decode();
        }
      } catch {
        // The image may already be decoded.
      }

      resolve(img);
    };

    img.onerror = () => resolve(null);

    img.src = frameAt(ordinal);
  });
}

/**
 * Draws an image onto a canvas using cover behaviour.
 * Similar to CSS object-fit: cover.
 */
function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number
) {
  const imageRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = width / height;

  let drawWidth: number;
  let drawHeight: number;

  if (imageRatio > canvasRatio) {
    drawHeight = height;
    drawWidth = height * imageRatio;
  } else {
    drawWidth = width;
    drawHeight = width / imageRatio;
  }

  const x = (width - drawWidth) / 2;
  const y = (height - drawHeight) / 2;

  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, x, y, drawWidth, drawHeight);
}

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // All decoded images are stored here.
  // Index 1 represents the first animation frame.
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);

  const currentFrameRef = useRef(1);
  const lastDrawnRef = useRef(0);

  const [frameCount, setFrameCount] = useState(0);

  /**
   * STEP 1:
   * Load all frames exactly once.
   *
   * Images are loaded in small parallel batches.
   * Loading stops at the first missing frame.
   */
  useEffect(() => {
    let cancelled = false;

    async function loadAllFrames() {
      framesRef.current = [];

      let ordinal = 1;
      let loadedCount = 0;

      const concurrency = heroFramesConfig.preloadConcurrency;

      while (ordinal <= heroFramesConfig.maxFrames) {
        if (cancelled) return;

        const batchOrdinals = Array.from(
          { length: Math.min(
            concurrency,
            heroFramesConfig.maxFrames - ordinal + 1
          ) },
          (_, index) => ordinal + index
        );

        const results = await Promise.all(
          batchOrdinals.map(loadFrame)
        );

        if (cancelled) return;

        let foundMissingFrame = false;

        for (let i = 0; i < results.length; i++) {
          const img = results[i];
          const frameNumber = batchOrdinals[i];

          if (!img) {
            foundMissingFrame = true;
            break;
          }

          framesRef.current[frameNumber] = img;
          loadedCount++;
        }

        if (foundMissingFrame) break;

        ordinal += batchOrdinals.length;
      }

      if (!cancelled) {
        setFrameCount(loadedCount);
      }
    }

    void loadAllFrames();

    return () => {
      cancelled = true;
    };
  }, []);

  /**
   * STEP 2:
   * Set up the Canvas renderer.
   *
   * Scroll position directly determines the frame.
   * No artificial easing or React state updates per frame.
   */
  useEffect(() => {
    if (frameCount === 0) return;

    const section = sectionRef.current;
    const canvas = canvasRef.current;

    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d", {
      alpha: false,
    });

    if (!ctx) return;

    let raf = 0;

    /**
     * Resize canvas according to display dimensions.
     * Device pixel ratio is capped at 2 for performance.
     */
    const resizeCanvas = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (!width || !height) return;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);

      if (
        canvas.width !== pixelWidth ||
        canvas.height !== pixelHeight
      ) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Redraw current frame after resizing.
      const img = framesRef.current[currentFrameRef.current];

      if (img) {
        drawCover(ctx, img, width, height);
        lastDrawnRef.current = currentFrameRef.current;
      }
    };

    /**
     * Draw the currently selected frame.
     */
    const renderFrame = (frame: number) => {
      if (frame === lastDrawnRef.current) return;

      const img = framesRef.current[frame];

      // Never replace a good frame with a missing image.
      if (!img) return;

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (!width || !height) return;

      drawCover(ctx, img, width, height);

      lastDrawnRef.current = frame;
    };

    /**
     * Calculate the correct frame from scroll position.
     *
     * Top of section = first frame.
     * Bottom of section = last frame.
     */
    const updateScrollFrame = () => {
      const rect = section.getBoundingClientRect();

      const scrollableDistance =
        rect.height - window.innerHeight;

      const progress =
        scrollableDistance > 0
          ? Math.min(
              1,
              Math.max(0, -rect.top / scrollableDistance)
            )
          : 0;

      const frame =
        1 + Math.round(progress * (frameCount - 1));

      currentFrameRef.current = Math.min(
        frameCount,
        Math.max(1, frame)
      );

      renderFrame(currentFrameRef.current);
    };

    /**
     * Synchronize updates with the browser refresh cycle.
     * Multiple scroll events are grouped into one render.
     */
    const scheduleUpdate = () => {
      if (raf) return;

      raf = requestAnimationFrame(() => {
        raf = 0;
        updateScrollFrame();
      });
    };

    // Initial canvas setup.
    resizeCanvas();
    updateScrollFrame();

    // Passive scrolling listener.
    window.addEventListener(
      "scroll",
      scheduleUpdate,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      resizeCanvas,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        scheduleUpdate
      );

      window.removeEventListener(
        "resize",
        resizeCanvas
      );

      if (raf) {
        cancelAnimationFrame(raf);
      }
    };
  }, [frameCount]);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: "280vh" }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">

        {/* Canvas-based scrolling animation */}
        {frameCount > 0 ? (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, var(--color-turquoise), var(--color-ink))",
            }}
          />
        )}

        {/* Soft scrim for text readability */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-ink/30"
        />

        {/* Hero content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">

          <h1 className="font-display text-5xl font-bold text-mustard sm:text-6xl md:text-7xl">
            Slow mornings, strong coffee.
          </h1>

          <p className="mt-4 max-w-xl text-lg text-paper">
            Freshly baked, honestly brewed — your neighbourhood
            corner for unhurried cups and warm plates.
          </p>

          <Link
            to="/menu"
            className="mt-8 rounded-full bg-mustard px-8 py-3 font-semibold text-ink shadow-lg transition-colors hover:bg-mustard/90"
          >
            See the menu
          </Link>

          {frameCount === 0 && (
            <p className="mt-8 max-w-md rounded-lg bg-ink/40 px-4 py-2 text-xs text-paper/90">
              Preparing hero animation...
            </p>
          )}
        </div>

        {/* Thin magenta line */}
        <div className="absolute bottom-6 left-0 right-0 h-[3px] bg-magenta" />

      </div>
    </section>
  );
}
