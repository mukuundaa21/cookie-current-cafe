import { Link } from "@tanstack/react-router";

const row1 = [
  "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&q=80&auto=format&fit=crop",
];

const row2 = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=800&q=80&auto=format&fit=crop",
];

function MarqueeRow({
  images,
  direction,
}: {
  images: string[];
  direction: "left" | "right";
}) {
  const doubled = [...images, ...images];
  return (
    <div className="marquee-row py-2">
      <div
        className={`marquee-track gap-4 pr-4 ${
          direction === "left" ? "marquee-track-left" : "marquee-track-right"
        }`}
      >
        {doubled.map((src, i) => (
          <img
            key={`${src}-${i}`}
            src={src}
            alt={`Cafe moment ${(i % images.length) + 1}`}
            loading="lazy"
            width={480}
            height={360}
            className="aspect-[4/3] w-64 shrink-0 rounded-[18px] object-cover sm:w-80"
          />
        ))}
      </div>
    </div>
  );
}

export function GalleryMarquee() {
  return (
    <section className="bg-turquoise py-10 md:py-16">
      <MarqueeRow images={row1} direction="left" />
      <div className="h-4" aria-hidden="true" />
      <MarqueeRow images={row2} direction="right" />

      <div className="mt-12 text-center">
        <p className="font-display text-2xl font-semibold text-mustard">
          Come see it in person.
        </p>
        <Link
          to="/contact"
          className="mt-4 inline-block rounded-full bg-mustard px-8 py-3 font-semibold text-ink transition-colors hover:bg-mustard/90"
        >
          Contact us
        </Link>
      </div>
    </section>
  );
}
