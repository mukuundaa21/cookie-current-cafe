import { Link } from "@tanstack/react-router";
import { navLinks } from "@/components/Navbar";

export function Footer() {
  return (
    <footer className="border-t-[3px] border-magenta bg-turquoise">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-center sm:px-6 md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-display text-lg font-bold text-mustard">
            GARUDA CAFE
          </p>
          <p className="mt-1 text-sm text-paper/80">
            Slow mornings, strong coffee.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-6">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  activeProps={{ className: "text-mustard underline" }}
                  className="text-sm font-medium text-paper transition-colors hover:text-mustard"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-paper/15 py-4 text-center text-xs text-paper/70">
        © {new Date().getFullYear()} Garuda Cafe. All rights reserved.
      </div>
    </footer>
  );
}
