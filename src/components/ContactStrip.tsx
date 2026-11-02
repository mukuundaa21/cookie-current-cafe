import { cafe } from "@/data/cafe";

export function ContactStrip() {
  return (
    <section className="border-t-[3px] border-magenta">
      {/* Transparent so the page background artwork shows through */}
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 text-center sm:px-6 md:grid-cols-3 md:text-left">
        <div>
          <h3 className="font-display text-xl font-bold text-ink">Address</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            {cafe.addressLines.map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </p>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-ink">
            Opening hours
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            {cafe.hoursLines.map((line, i) => (
              <span key={line}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </p>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-ink">
            Email &amp; phone
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            <a
              className="underline transition-colors hover:text-magenta"
              href={`mailto:${cafe.email}`}
            >
              {cafe.email}
            </a>
            <br />
            <a
              className="underline transition-colors hover:text-magenta"
              href={`tel:${cafe.mobileHref}`}
            >
              {cafe.mobileDisplay}
            </a>
            <br />
            <a
              className="underline transition-colors hover:text-magenta"
              href={`tel:${cafe.phoneHref}`}
            >
              {cafe.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
