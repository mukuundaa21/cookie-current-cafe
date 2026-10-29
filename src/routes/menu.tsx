import { createFileRoute } from "@tanstack/react-router";

import { MenuSection } from "@/components/MenuSection";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Garuda Cafe" },
      {
        name: "description",
        content:
          "Coffee, cold drinks, bakes and bites at Garuda Cafe — freshly baked and honestly brewed.",
      },
      { property: "og:title", content: "Menu — Garuda Cafe" },
      {
        property: "og:description",
        content: "Coffee, cold drinks, bakes and bites at Garuda Cafe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Menu — Garuda Cafe" },
      {
        name: "twitter:description",
        content: "Coffee, cold drinks, bakes and bites at Garuda Cafe.",
      },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <>
      <header className="border-b-[3px] border-magenta bg-turquoise py-14 text-center md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="font-display text-5xl font-bold text-mustard md:text-6xl">
            Menu
          </h1>
          <p className="mt-3 text-paper">
            Everything is baked and brewed fresh through the day.
          </p>
        </div>
      </header>
      <MenuSection />
    </>
  );
}
