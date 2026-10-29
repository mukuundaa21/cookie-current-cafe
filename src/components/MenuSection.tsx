import { menu } from "@/data/menu";

export function MenuSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
      <div className="grid gap-x-16 gap-y-12 md:grid-cols-2">
        {menu.map((category) => (
          <section key={category.title}>
            <h2 className="font-display text-3xl font-bold text-ink">
              {category.title}
            </h2>
            <div
              className="mt-2 h-[2px] w-full bg-magenta/70"
              aria-hidden="true"
            />
            <ul className="mt-6 space-y-5">
              {category.items.map((item) => (
                <li key={item.name}>
                  <div className="flex items-baseline gap-2">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {item.name}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="mx-1 flex-1 border-b-2 border-dotted border-ink/30"
                    />
                    <span className="font-display text-lg font-semibold text-turquoise">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-1 max-w-prose text-sm text-ink/70">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
