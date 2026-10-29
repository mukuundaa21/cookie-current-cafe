import { createFileRoute } from "@tanstack/react-router";

import { GalleryMarquee } from "@/components/GalleryMarquee";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Garuda Cafe" },
      {
        name: "description",
        content:
          "Moments from Garuda Cafe — the coffee, the bakes, the people and the corner seat by the window.",
      },
      { property: "og:title", content: "Gallery — Garuda Cafe" },
      {
        property: "og:description",
        content: "Moments from Garuda Cafe — coffee, bakes, people and the window seat.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Gallery — Garuda Cafe" },
      {
        name: "twitter:description",
        content: "Moments from Garuda Cafe — coffee, bakes, people and the window seat.",
      },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      {/* Header sits on the page's background artwork */}
      <header className="py-14 text-center md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-display text-5xl font-bold text-ink md:text-6xl">
            Gallery
          </h1>
          <p className="mt-3 text-ink/75">
            A slow scroll through our mornings.
          </p>
        </div>
      </header>
      <GalleryMarquee />
    </>
  );
}
