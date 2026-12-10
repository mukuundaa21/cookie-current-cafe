import { Link } from "@tanstack/react-router";

// Gallery photos live in public/assets/gallery/ (served from /assets/gallery/...).
// To add or swap a photo: drop the JPG in that folder and add/edit a line below.
// `position` is the CSS object-position used when the photo is cropped to the 4:3 frame
// ("50% 0%" = keep the top, "50% 100%" = keep the bottom).

type GalleryImage = { src: string; alt: string; position?: string };

const galleryUrl = (file: string) => `/assets/gallery/${file}`;

const row1: GalleryImage[] = [
  { src: galleryUrl("gallery-pizza.jpg"), alt: "Farmhouse pizza fresh out of the oven", position: "50% 13%" },
  { src: galleryUrl("gallery-nachos.jpg"), alt: "Mexican cheese nachos with salsa", position: "50% 47%" },
  { src: galleryUrl("gallery-burger.jpg"), alt: "Veg burger served with dip", position: "50% 58%" },
  { src: galleryUrl("gallery-gobi-manchurian.jpg"), alt: "Gobi Manchurian tossed in sauce", position: "50% 51%" },
  { src: galleryUrl("gallery-fries.jpg"), alt: "Golden french fries", position: "50% 62%" },
  { src: galleryUrl("gallery-pool-table.jpg"), alt: "Pool table game night at the cafe", position: "50% 79%" },
];

const row2: GalleryImage[] = [
  { src: galleryUrl("gallery-soup.jpg"), alt: "Hot soup served with greens", position: "50% 58%" },
  { src: galleryUrl("gallery-sandwich.jpg"), alt: "Grilled sandwich loaded with veggies", position: "50% 54%" },
  { src: galleryUrl("gallery-paneer-momos.jpg"), alt: "Steamed paneer momos with dips", position: "50% 65%" },
  { src: galleryUrl("gallery-kitkat-shake.jpg"), alt: "KitKat shake topped with ice cream", position: "50% 37%" },
  { src: galleryUrl("gallery-choco-frappe.jpg"), alt: "Chocolate drizzled frappe", position: "50% 24%" },
  { src: galleryUrl("gallery-blueberry-shake.jpg"), alt: "Blueberry milkshake with fresh mint", position: "50% 19%" },
];

// Ambience photos live in public/assets/ambience/ (served from /assets/ambience/...).
// Same rules as above: add/swap a JPG in that folder, then edit a line below.
const ambienceUrl = (file: string) => `/assets/ambience/${file}`;

const ambienceRow1: GalleryImage[] = [
  { src: ambienceUrl("ambience-upper-floor-chandelier.jpg"), alt: "Upper floor with a ring chandelier and yellow walls", position: "62% 50%" },
  { src: ambienceUrl("ambience-terrace-pool-table.jpg"), alt: "Terrace with a pool table and high seating", position: "41% 50%" },
  { src: ambienceUrl("ambience-reading-nook.jpg"), alt: "Reading nook with a bookshelf and floor cushions", position: "50% 34%" },
  { src: ambienceUrl("ambience-terrace-sunset-seating.jpg"), alt: "Terrace tables under rope lamps at sunset", position: "50% 33%" },
  { src: ambienceUrl("ambience-arch-counter.jpg"), alt: "Yellow arch with the cafe counter and curtains", position: "50% 91%" },
  { src: ambienceUrl("ambience-rope-lights-night.jpg"), alt: "Rope pendant lamps over the terrace at night", position: "50% 14%" },
  { src: ambienceUrl("ambience-signboard.jpg"), alt: "Garuda Cafe signboard on the street", position: "50% 79%" },
];

const ambienceRow2: GalleryImage[] = [
  { src: ambienceUrl("ambience-dining-area.jpg"), alt: "Dining area with a world map wall and tall curtains", position: "50% 57%" },
  { src: ambienceUrl("ambience-pool-balls-closeup.jpg"), alt: "Pool balls on green felt", position: "38% 50%" },
  { src: ambienceUrl("ambience-cozy-corner.jpg"), alt: "Cozy corner table with warm strip lighting", position: "50% 80%" },
  { src: ambienceUrl("ambience-pool-game-night.jpg"), alt: "Friends playing pool at night", position: "50% 45%" },
  { src: ambienceUrl("ambience-world-map-wall.jpg"), alt: "Wooden world map on the yellow wall", position: "50% 50%" },
  { src: ambienceUrl("ambience-buddha-cushion.jpg"), alt: "Velvet cushion with an embroidered Buddha face", position: "50% 25%" },
  { src: ambienceUrl("ambience-pool-table-lamps.jpg"), alt: "Pool table under green hanging lamps", position: "50% 57%" },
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
            style={image.position ? { objectPosition: image.position } : undefined}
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

      {/* Ambience */}
      <div className="mt-14 text-center md:mt-20">
        <h2 className="font-display text-3xl font-bold text-mustard md:text-4xl">
          Ambience
        </h2>
        <div
          className="mx-auto mt-3 h-1 w-16 rounded-full bg-magenta"
          aria-hidden="true"
        />
      </div>
      <div className="mt-8">
        <MarqueeRow images={ambienceRow1} direction="left" />
        <div className="h-4" aria-hidden="true" />
        <MarqueeRow images={ambienceRow2} direction="right" />
      </div>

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
