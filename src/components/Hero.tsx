// ============= Full file contents =============
import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { heroFramesConfig, frameAt } from "@/data/heroFrames";

/**
 * Counts how many consecutive frames exist starting at frame 1 of the animation
 * (i.e. heroFramesConfig.firstFrame). Probes in small parallel batches and
 * stops at the first missing frame.
 */
async function probeFrameCount(): Promise<number> {
  const loadOne = (n: number) =>
    new Promise<boolean>((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = frameAt(n);
    });

  let cursor = 1;
  let found = 0;
  while (cursor <= heroFramesConfig.maxFrames) {
    const batch: Promise<{ ok: boolean }>[] = [];
    for (let k = 0; k < 8 && cursor <= heroFramesConfig.maxFrames; k++, cursor++) {
      batch.push(loadOne(cursor).then((ok) => ({ ok })));
    }
    const results = await Promise.all(batch);
    for (const r of results) {
      if (!r.ok) return found;
      found++;
    }
  }
  return found;
}

/**
 * Preloads frames in order with limited concurrency so early frames are
 * ready for scrubbing while later ones stream in the background.
 * Returns a cancel function.
 */
function preloadFrames(
  count: number,
  onLoaded: (n: number) => void,
): () => void {
  let cancelled = false;
  let next = 2; // frame 1 is already loaded by the probe
  const loadOne = (n: number) =>
    new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = frameAt(n);
    });
  const worker = async () => {
    while (!cancelled) {
      const n = next++;
      if (n > count) return;
      await loadOne(n);
      if (!cancelled) onLoaded(n);
    }
  };
  void worker();
  void worker();
  void worker();
  void worker();
  return () => {
    cancelled = true;
  };
}

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [frameCount, setFrameCount] = useState(0);
  const [renderFrame, setRenderFrame] = useState(1);

  const displayRef = useRef(1); // fractional frame currently displayed
  const targetRef = useRef(1); // frame the scroll position maps to
  const renderedRef = useRef(1);
  const loadedUpToRef = useRef(1); // highest frame fully loaded, in order
  const loadedSetRef = useRef<Set<number>>(new Set([1]));

  // Detect frames on mount (browser only), then stream them in order
  useEffect(() => {
    let cancelled = false;
    let cancelPreload: (() => void) | undefined;
    probeFrameCount().then((count) => {
      if (cancelled || count === 0) return;
      setFrameCount(count);
      cancelPreload = preloadFrames(count, (n) => {
        loadedSetRef.current.add(n);
        let next = loadedUpToRef.current;
        while (loadedSetRef.current.has(next + 1)) next++;
        loadedUpToRef.current = next;
      });
    });
    return () => {
      cancelled = true;
      cancelPreload?.();
    };
  }, []);

  // Smooth scrub: every animation frame, ease the displayed frame toward
  // the scroll target and only ever show frames that finished loading.
  useEffect(() => {
    if (frameCount === 0) return;

    const ease = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 1
      : 0.22;
    let raf = 0;
    const tick = () => {
      const el = sectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        const progress =
          scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
        targetRef.current = 1 + progress * (frameCount - 1);
      }
      const target = targetRef.current;
      let next = displayRef.current + (target - displayRef.current) * ease;
      if (Math.abs(target - next) < 0.02) next = target;
      if (next > loadedUpToRef.current) next = loadedUpToRef.current;
      displayRef.current = next;

      const rounded = Math.round(next);
      if (rounded !== renderedRef.current) {
        renderedRef.current = rounded;
        setRenderFrame(rounded);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [frameCount]);

  return (
    <section ref={sectionRef} className="relative" style={{ height: "280vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {frameCount > 0 ? (
          <img
            src={frameAt(renderFrame)}
            alt=""
            aria-hidden="true"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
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

        {/* Soft scrim so the headline stays readable */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-ink/30"
        />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
          <h1 className="font-display text-5xl font-bold text-mustard sm:text-6xl md:text-7xl">
            Slow mornings, strong coffee.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-paper">
            Freshly baked, honestly brewed — your neighbourhood corner for
            unhurried cups and warm plates.
          </p>
          <Link
            to="/menu"
            className="mt-8 rounded-full bg-mustard px-8 py-3 font-semibold text-ink shadow-lg transition-colors hover:bg-mustard/90"
          >
            See the menu
          </Link>
          {frameCount === 0 && (
            <p className="mt-8 max-w-md rounded-lg bg-ink/40 px-4 py-2 text-xs text-paper/90">
              Hero frames placeholder — drop your JPEG frames into
              /public/assets/hero-frames/ (ezgif-frame-020.jpg, ezgif-frame-021.jpg, …)
              and the video will scrub as you scroll.
            </p>
          )}
        </div>

        {/* Thin magenta line near the bottom of the hero */}
        <div className="absolute bottom-6 left-0 right-0 h-[3px] bg-magenta" />
      </div>
    </section>
  );
}
