import Link from "next/link";
import { award } from "@/content/site";

/**
 * Bandeau de distinction, tout en haut du site (rendu dans le layout racine).
 * Non collant : il défile avec la page ; le header reste collant en dessous.
 */
export function AwardBanner() {
  return (
    <div
      className="no-print w-full"
      style={{ background: "var(--color-aegean)", color: "var(--color-aegean-ink)" }}
    >
      <Link
        href="/#professeur"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2 gap-y-0 px-4 py-1.5 text-center sm:py-2"
        style={{
          fontFamily: "var(--font-ui)",
          fontSize: "0.78rem",
          lineHeight: 1.4,
          letterSpacing: "0.01em",
        }}
      >
        <span style={{ color: "var(--color-gold)", fontWeight: 600 }}>
          {award.bannerLabel}
        </span>
        <span aria-hidden style={{ color: "var(--color-gold)", opacity: 0.8 }}>
          ·
        </span>
        <span>{award.bannerDetail}</span>
      </Link>
    </div>
  );
}
