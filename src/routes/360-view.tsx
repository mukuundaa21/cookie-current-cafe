import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/360-view")({
  head: () => ({
    meta: [
      { title: "360° View — Garuda Cafe" },
      {
        name: "description",
        content:
          "Take a 360° look around Garuda Cafe in Mysuru before you visit.",
      },
      { property: "og:title", content: "360° View — Garuda Cafe" },
      {
        property: "og:description",
        content: "Take a 360° look around Garuda Cafe in Mysuru before you visit.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "360° View — Garuda Cafe" },
      {
        name: "twitter:description",
        content: "Take a 360° look around Garuda Cafe in Mysuru before you visit.",
      },
    ],
  }),
  component: View360Page,
});

function View360Page() {
  return (
    <>
      <h1 className="sr-only">360° View of Garuda Cafe</h1>
      {/* Fills the space under the navbar (navbar is about 4rem tall) */}
      <div className="h-[calc(100svh-4rem)] min-h-[420px] w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!4v1796906570123!6m8!1m7!1sCUHd5FT03J1-S42fCzgLyw!2m2!1d12.33796061163285!2d76.61769135211001!3f349.23648!4f0!5f0.7820865974627469"
          title="360° view of Garuda Cafe"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </>
  );
}
