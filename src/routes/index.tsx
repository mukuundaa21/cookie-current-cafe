import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/Hero";
import { BestSellers } from "@/components/BestSellers";
import { OwnerStory } from "@/components/OwnerStory";
import { ContactStrip } from "@/components/ContactStrip";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Garuda Cafe — Slow mornings, strong coffee",
      },
      {
        name: "description",
        content:
          "Garuda Cafe: freshly baked, honestly brewed. See our best sellers, our story, and drop by in Indiranagar, Bengaluru.",
      },
      { property: "og:title", content: "Garuda Cafe — Slow mornings, strong coffee" },
      {
        property: "og:description",
        content:
          "Freshly baked, honestly brewed. Best sellers, our story and how to find us.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Garuda Cafe — Slow mornings, strong coffee" },
      {
        name: "twitter:description",
        content: "Freshly baked, honestly brewed. Best sellers, our story and how to find us.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <BestSellers />
      <OwnerStory />
      <ContactStrip />
    </>
  );
}
