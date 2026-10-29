export function ContactStrip() {
  return (
    <section className="border-t-[3px] border-magenta">
      {/* Transparent so the page background artwork shows through */}
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 text-center sm:px-6 md:grid-cols-3 md:text-left">
        <div>
          <h3 className="font-display text-xl font-bold text-ink">Address</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            12, Brick Lane, Indiranagar
            <br />
            Bengaluru 560038
          </p>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-ink">
            Opening hours
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            Mon–Fri: 7:30 am – 9:00 pm
            <br />
            Sat–Sun: 8:00 am – 10:30 pm
          </p>
        </div>
        <div>
          <h3 className="font-display text-xl font-bold text-ink">
            Email &amp; phone
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            <a
              className="underline transition-colors hover:text-magenta"
              href="mailto:hello@garudacafe.in"
            >
              hello@garudacafe.in
            </a>
            <br />
            <a
              className="underline transition-colors hover:text-magenta"
              href="tel:+919876543210"
            >
              +91 98765 43210
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
