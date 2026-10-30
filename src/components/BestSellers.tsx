type Seller = {
  name: string;
  description: string;
  image: string;
  featured?: boolean;
};

const sellers: Seller[] = [
  {
    name: "Honey Chilly Potatoes",
    description: "Crispy fries glazed in honey and fiery chilli sauce, topped with sesame.",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900&q=80&auto=format&fit=crop",
    featured: true,
  },
  {
    name: "Steamed Momos",
    description: "Soft, fluffy dumplings steamed to perfection, with savoury fillings.",
    image:
      "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=900&q=80&auto=format&fit=crop",
  },
  {
    name: "Margherita Pizza",
    description: "Crispy crust with tangy tomato sauce, fresh mozzarella and aromatic basil.",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=80&auto=format&fit=crop",
  },
];

export function BestSellers() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <h2 className="font-display text-4xl font-bold text-ink md:text-5xl">
        Our best sellers
      </h2>
      <div className="mt-2 h-[3px] w-24 bg-magenta" aria-hidden="true" />

      <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
        {sellers.map((s) => (
          <article key={s.name}>
            <img
              src={s.image}
              alt={`${s.name} — ${s.description}`}
              loading="lazy"
              width={900}
              height={600}
              className={`aspect-[3/2] w-full rounded-[18px] object-cover ${
                s.featured
                  ? "shadow-[10px_10px_0_var(--color-magenta)]"
                  : ""
              }`}
            />
            <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
              {s.name}
            </h3>
            <p className="mt-1 text-sm text-ink/75">{s.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
