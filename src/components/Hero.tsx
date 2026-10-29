import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  heroFramesConfig,
  heroFrameUrl,
} from "@/data/heroFrames";

/**
 * Counts how many consecutive frames exist starting at heroFramesConfig.firstFrame.
 * Probes in small parallel batches and stops at the first missing frame.
 */
async function probeFrameCount(): Promise<number> {
  const loadOne = (n: number) =>
    new Promise<boolean>((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = heroFrameUrl(n);
    });

  let cursor = heroFramesConfig.firstFrame;
  while (cursor <= heroFramesConfig.maxFrames) {
    const batch: Promise<{ n: number; ok: boolean }>[] = [];
    for (let k = 0; k < 8 && cursor <= heroFramesConfig.maxFrames; k++, cursor++) {
      const n = cursor;
      batch.push(loadOne(n).then((ok) => ({ n, ok })));
    }
    const results = await Promise.all(batch);
    for (const r of results) {
      if (!r.ok) return r.n - heroFramesConfig.firstFrame;
    }
  }
  return heroFramesConfig.maxFrames - heroFramesConfig.firstFrame + 1;
}

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [frameCount, setFrameCount] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(0);

  // Detect frames on mount (browser only)
  useEffect(() => {
    let cancelled = false;
    probeFrameCount().then((count) => {
      if (cancelled || count === 0) return;
      setFrameCount(count);
      setCurrentFrame(1);
      // Warm the browser cache so scrubbing stays smooth
      for (let i = 2; i <= count; i++) {
        const img = new Image();
        img.src = heroFrameUrl(i);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Scrub frames with scroll position
  useEffect(() => {
    if (frameCount === 0) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const progress =
        scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
      setCurrentFrame(
        1 + Math.round(progress * (frameCount - heroFramesConfig.firstFrame)),
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      update();
      return;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [frameCount]);

  return (
    <section ref={sectionRef} className="relative" style={{ height: "280vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {frameCount > 0 ? (
          <img
            src={heroFrameUrl(currentFrame)}
            alt=""
            aria-hidden="true"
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
              /public/assets/hero-frames/ (frame_001.jpg, frame_002.jpg, …)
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
