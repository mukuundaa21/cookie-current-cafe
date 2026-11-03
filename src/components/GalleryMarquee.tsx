import { Link } from "@tanstack/react-router";

// Gallery photos — Garuda Cafe originals served from the CDN.
// To add a photo: upload it via chat and point a new .asset.json here.
import galleryPizza from "@/assets/gallery-pizza.jpg.asset.json";
import galleryNachos from "@/assets/gallery-nachos.jpg.asset.json";
import galleryBurger from "@/assets/gallery-burger.jpg.asset.json";
import galleryGobi from "@/assets/gallery-gobi-manchurian.jpg.asset.json";
import galleryFries from "@/assets/gallery-fries.jpg.asset.json";
import gallerySoup from "@/assets/gallery-soup.jpg.asset.json";
import gallerySandwich from "@/assets/gallery-sandwich.jpg.asset.json";
import galleryMomos from "@/assets/gallery-paneer-momos.jpg.asset.json";
import galleryKitkat from "@/assets/gallery-kitkat-shake.jpg.asset.json";
import galleryFrappe from "@/assets/gallery-choco-frappe.jpg.asset.json";
import galleryShake from "@/assets/gallery-blueberry-shake.jpg.asset.json";
import galleryPool from "@/assets/gallery-pool-table.jpg.asset.json";

type GalleryImage = { src: string; alt: string };

const row1: GalleryImage[] = [
  { src: galleryPizza.url, alt: "Farmhouse pizza fresh out of the oven" },
  { src: galleryNachos.url, alt: "Mexican cheese nachos with salsa" },
  { src: galleryBurger.url, alt: "Veg burger served with dip" },
  { src: galleryGobi.url, alt: "Gobi Manchurian tossed in sauce" },
  { src: galleryFries.url, alt: "Golden french fries" },
  { src: galleryPool.url, alt: "Pool table game night at the cafe" },
];

const row2: GalleryImage[] = [
  { src: gallerySoup.url, alt: "Hot soup served with greens" },
  { src: gallerySandwich.url, alt: "Grilled sandwich loaded with veggies" },
  { src: galleryMomos.url, alt: "Steamed paneer momos with dips" },
  { src: galleryKitkat.url, alt: "KitKat shake topped with ice cream" },
  { src: galleryFrappe.url, alt: "Chocolate drizzled frappe" },
  { src: galleryShake.url, alt: "Blueberry milkshake with fresh mint" },
];

function MarqueeRow({
  images,
  direction,
}: {
  images: GalleryImage[];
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
        {doubled.map((image, i) => (
          <img
            key={`${image.src}-${i}`}
            src={image.src}
            alt={image.alt}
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
