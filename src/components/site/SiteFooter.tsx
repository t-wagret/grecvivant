import Link from "next/link";
import { site, nav } from "@/content/site";
import { telHref } from "@/lib/tel-href";
import { BookingLink } from "./BookingLink";
import { Monogram } from "./Monogram";

export function SiteFooter() {
  return (
    <footer
      className="mt-auto"
      style={{
        background: "var(--color-aegean)",
        color: "var(--color-aegean-ink)",
      }}
    >
      {/* méandre grec ultra-discret */}
      <div
        aria-hidden
        style={{
          height: "3px",
          background:
            "repeating-linear-gradient(90deg, var(--color-gold) 0 10px, transparent 10px 14px, var(--color-gold) 14px 17px, transparent 17px 27px)",
          opacity: 0.35,
        }}
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
          <div style={{ maxWidth: "30rem" }}>
            <div className="flex items-center gap-3">
              <Monogram tone="light" />
              <span
                className="font-display"
                style={{ fontSize: "1.4rem", fontWeight: 600 }}
              >
                {site.shortTitle}
              </span>
            </div>
            <p
              className="mt-4 text-[0.98rem] leading-relaxed"
              style={{ color: "rgba(251,245,230,0.78)" }}
            >
              {site.footerBlurb}
            </p>
            <p className="mt-4 text-[0.78rem]" style={{ color: "rgba(251,245,230,0.5)" }}>
              Photographies&nbsp;: Thermos, A.&nbsp;Savin, Petroskaz — Wikimedia
              Commons, CC&nbsp;BY-SA.
            </p>
          </div>

          <nav className="flex flex-col" aria-label="Guides et auteur">
            <p className="eyebrow" style={{ color: "var(--color-gold)" }}>
              Approfondir
            </p>
            <Link
              href="/methode-active-grec-ancien"
              className="inline-flex min-h-11 items-center text-[0.98rem] hover:underline"
              style={{ color: "rgba(251,245,230,0.9)" }}
            >
              Méthode active et grec ancien
            </Link>
            <Link
              href="/thibault-wagret"
              rel="author"
              className="inline-flex min-h-11 items-center text-[0.98rem] hover:underline"
              style={{ color: "rgba(251,245,230,0.9)" }}
            >
              Thibault Wagret
            </Link>
            <Link
              href="/ressources"
              className="inline-flex min-h-11 items-center text-[0.98rem] hover:underline"
              style={{ color: "rgba(251,245,230,0.9)" }}
            >
              Ressources à venir
            </Link>
          </nav>

          <nav className="flex flex-col" aria-label="Pied de page">
            <p className="eyebrow" style={{ color: "var(--color-gold)" }}>
              Naviguer
            </p>
            {nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="inline-flex min-h-11 items-center text-[0.98rem] hover:underline"
                style={{ color: "rgba(251,245,230,0.9)" }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/communaute"
              className="inline-flex min-h-11 items-center text-[0.98rem] hover:underline"
              style={{ color: "rgba(251,245,230,0.9)" }}
            >
              Communauté
            </Link>
            <Link
              href="/connexion"
              className="inline-flex min-h-11 items-center text-[0.98rem] hover:underline"
              style={{ color: "rgba(251,245,230,0.9)" }}
            >
              Connexion
            </Link>
          </nav>

          <div className="flex flex-col">
            <p className="eyebrow" style={{ color: "var(--color-gold)" }}>
              Contact
            </p>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center text-[0.98rem] hover:underline"
              style={{ color: "rgba(251,245,230,0.9)" }}
            >
              {site.email}
            </a>
            {site.phone && (
              <a
                href={telHref(site.phone)}
                className="inline-flex min-h-11 items-center text-[0.98rem] hover:underline"
                style={{ color: "rgba(251,245,230,0.9)" }}
              >
                {site.phone}
              </a>
            )}
            <BookingLink
              className="inline-flex min-h-11 items-center text-[0.98rem] hover:underline"
              style={{ color: "rgba(251,245,230,0.9)" }}
            >
              Prendre rendez-vous
            </BookingLink>
          </div>
        </div>

        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          style={{ borderTop: "1px solid rgba(176,138,56,0.3)" }}
        >
          <p style={{ color: "rgba(251,245,230,0.6)", fontSize: "0.85rem" }}>
            {site.legal}
          </p>
          <p
            className="grec"
            style={{ color: "var(--color-gold)", fontSize: "1rem" }}
            lang="grc"
          >
            ζῇ καὶ βασιλεύει
          </p>
        </div>
      </div>
    </footer>
  );
}
