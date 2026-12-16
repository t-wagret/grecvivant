import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ressources, site } from "@/content/site";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: ressources.metaTitle,
  description: ressources.metaDescription,
  alternates: { canonical: "/ressources" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.shortTitle,
    title: ressources.metaTitle,
    description: ressources.metaDescription,
    url: `${SITE_URL}/ressources`,
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Le Grec Vivant — apprendre le grec ancien comme une langue vivante",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ressources.metaTitle,
    description: ressources.metaDescription,
    images: [`${SITE_URL}/opengraph-image`],
  },
};

/** Petite étiquette de format, discrète (texte seul, pas de pastille). */
function Kind({ kind }: { kind: string }) {
  return (
    <span
      className="text-[0.68rem] uppercase"
      style={{
        fontFamily: "var(--font-ui)",
        fontWeight: 600,
        letterSpacing: "0.14em",
        color: "var(--color-accent-dark)",
      }}
    >
      {kind}
    </span>
  );
}

export default function RessourcesPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenu">
        {/* Hero */}
        <section>
          <div className="mx-auto max-w-4xl px-5 sm:px-6 pt-16 pb-10 lg:pt-24 text-center">
            <p className="grec" lang="grc" style={{ color: "var(--color-accent-dark)", fontSize: "1.5rem", lineHeight: 1.2 }}>
              {ressources.greek}
              <span lang="fr" className="italic" style={{ color: "var(--color-ink-soft)", fontFamily: "var(--font-body)", fontSize: "0.95rem" }}>
                {"  · "}
                {ressources.greekGloss}
              </span>
            </p>
            <p className="eyebrow mt-2">{ressources.heroEyebrow}</p>
            <h1 className="h-section mt-3" style={{ color: "var(--color-ink)", fontSize: "clamp(2rem,4vw,3rem)" }}>
              {ressources.heroHeading}
            </h1>
            <p className="mt-5 mx-auto text-[1.12rem] leading-relaxed" style={{ color: "var(--color-ink-soft)", maxWidth: "44rem" }}>
              {ressources.heroIntro}
            </p>
          </div>
        </section>

        {/* Catégories */}
        {ressources.categories.map((cat, ci) => (
          <section key={ci}>
            <div className="mx-auto max-w-5xl px-5 sm:px-6 py-12 lg:py-16" style={ci > 0 ? { borderTop: "1px solid var(--color-line)" } : undefined}>
              <SectionHeading as="h2" title={cat.title} subheading={cat.description} />
              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {cat.items.map((item) => {
                  const external = item.href.startsWith("http");
                  const body = (
                    <>
                      <Kind kind={item.kind} />
                      <h3
                        className="mt-2"
                        style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, color: "var(--color-ink)" }}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-2 flex-1 text-[0.97rem]" style={{ color: "var(--color-ink-soft)" }}>
                        {item.note}
                      </p>
                      <span
                        className="mt-4 inline-block text-[0.9rem]"
                        style={{ color: "var(--color-accent-dark)", fontFamily: "var(--font-ui)", fontWeight: 600 }}
                      >
                        {external ? "Consulter le site ↗" : "Ouvrir →"}
                      </span>
                    </>
                  );
                  const cardStyle = { borderTop: "2px solid var(--color-gold)" } as const;
                  return external ? (
                    <a
                      key={item.title}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card flex flex-col p-6"
                      style={cardStyle}
                    >
                      {body}
                      <span className="sr-only"> (nouvel onglet)</span>
                    </a>
                  ) : (
                    <Link key={item.title} href={item.href} className="card flex flex-col p-6" style={cardStyle}>
                      {body}
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        ))}

        {/* CTA contribution */}
        <section style={{ background: "var(--color-aegean)", color: "var(--color-aegean-ink)" }}>
          <div className="mx-auto max-w-3xl px-5 sm:px-6 py-16 lg:py-20 text-center">
            <h2 className="h-section" style={{ color: "var(--color-aegean-ink)" }}>
              {ressources.ctaHeading}
            </h2>
            <p className="mt-4 mx-auto text-[1.08rem] leading-relaxed" style={{ color: "rgba(251,245,230,0.9)", maxWidth: "42rem" }}>
              {ressources.ctaText}
            </p>
            <a href={`mailto:${site.email}`} className="btn btn-on-dark mt-7">
              Écrire à Thibault
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
