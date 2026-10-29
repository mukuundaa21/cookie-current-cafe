export function OwnerStory() {
  return (
    <section className="bg-turquoise">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <img
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&q=80&auto=format&fit=crop"
          alt="Portrait of the cafe owner behind the counter"
          loading="lazy"
          width={900}
          height={1100}
          className="aspect-[4/5] w-full rounded-[18px] object-cover shadow-[10px_10px_0_var(--color-magenta)]"
        />
        <div>
          <h2 className="font-display text-4xl font-bold text-mustard md:text-5xl">
            "A cafe is a living room with better coffee."
          </h2>
          <p className="mt-6 max-w-prose leading-relaxed text-paper">
            Garuda Cafe started as a single espresso machine on a borrowed
            counter. What grew instead was a habit: regulars who arrived with
            books and stayed through refills, students who split one cookie
            five ways, neighbours who taught us their names before we taught
            them our menu.
          </p>
          <p className="mt-4 max-w-prose leading-relaxed text-paper">
            Every bean we pull and every loaf we bake is still made the way it
            was on day one — slowly, by hand, with people we know. Pull up a
            chair; the corner seat by the window is waiting for you.
          </p>
          <p className="mt-6 font-display text-lg font-semibold text-mustard">
            — Meera, owner &amp; head barista
          </p>
        </div>
      </div>
    </section>
  );
}
