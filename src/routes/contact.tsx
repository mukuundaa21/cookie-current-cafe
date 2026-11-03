import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { cafe } from "@/data/cafe";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Garuda Cafe" },
      {
        name: "description",
        content:
          "Find Garuda Cafe in Vijayanagar, Mysuru. Address, opening hours, email, phone and how to reach us.",
      },
      { property: "og:title", content: "Contact — Garuda Cafe" },
      {
        property: "og:description",
        content: "Address, opening hours, email and phone for Garuda Cafe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contact — Garuda Cafe" },
      {
        name: "twitter:description",
        content: "Address, opening hours, email and phone for Garuda Cafe.",
      },
    ],
  }),
  component: ContactPage,
});

const EMAIL = cafe.email;

function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website enquiry from ${name || "a guest"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const inputClass =
    "w-full rounded-lg border border-ink/20 bg-paper/85 px-4 py-2.5 text-sm text-ink placeholder:text-ink/40 focus:border-turquoise focus:outline-none";

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
      <h1 className="font-display text-5xl font-bold text-ink md:text-6xl">
        Contact
      </h1>
      <div className="mt-2 h-[3px] w-24 bg-magenta" aria-hidden="true" />

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        {/* Left: details */}
        <div className="space-y-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">
              Visit us
            </h2>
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
            <h2 className="font-display text-2xl font-bold text-ink">
              Opening hours
            </h2>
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
            <h2 className="font-display text-2xl font-bold text-ink">
              Email &amp; phone
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/80">
              <a className="underline hover:text-magenta" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
              <br />
              <a className="underline hover:text-magenta" href={`tel:${cafe.mobileHref}`}>
                {cafe.mobileDisplay}
              </a>
              <br />
              <a className="underline hover:text-magenta" href={`tel:${cafe.phoneHref}`}>
                {cafe.phoneDisplay}
              </a>
            </p>
          </div>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-block rounded-full bg-mustard px-8 py-3 font-semibold text-ink transition-colors hover:bg-mustard/90"
          >
            Send an email
          </a>

          {/* Simple contact form */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <h2 className="font-display text-2xl font-bold text-ink">
              Drop us a line
            </h2>
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium text-ink">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium text-ink">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium text-ink">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Say hello, book a table, or ask anything…"
                className={inputClass}
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-turquoise px-8 py-3 font-semibold text-paper transition-colors hover:bg-turquoise/90"
            >
              Send message
            </button>
          </form>
        </div>

        {/* Right: map */}
        <div>
          <h2 className="font-display text-2xl font-bold text-ink">Find us</h2>
          <iframe
            title="Map showing Garuda Cafe's location"
            src="https://www.google.com/maps?q=Vidyavardhaka%20Engineering%20College%2C%20Vijayanagar%2C%20Mysuru%2C%20Karnataka&z=15&output=embed"
            width="100%"
            height="450"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-4 w-full rounded-[18px] border-0 shadow-[10px_10px_0_var(--color-magenta)]"
          />
        </div>
      </div>
    </div>
  );
}
