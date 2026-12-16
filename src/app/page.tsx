import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SectionHeading } from "@/components/site/SectionHeading";
import { GreekExergue } from "@/components/site/GreekExergue";
import { BookingLink } from "@/components/site/BookingLink";
import { BookingCTA } from "@/components/site/BookingCTA";
import { Testimonials } from "@/components/site/Testimonials";
import { MobileCTA } from "@/components/site/MobileCTA";
import { StructuredData } from "@/components/seo/StructuredData";
import { SITE_URL } from "@/lib/site-url";
import {
  site,
  hero,
  logistique,
  inclus,
  publicCible,
  solution,
  programme,
  temoignages,
  apropos,
  inscription,
  faq,
  reservation,
  greekTitles,
} from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: site.title,
      description: site.metaDescription,
      inLanguage: "fr-FR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#course` },
      author: { "@id": `${SITE_URL}/#person` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/parthenon-colonnes.webp`,
      },
    },
    {
      "@type": "Course",
      "@id": `${SITE_URL}/#course`,
      name: "Cours de grec ancien par la méthode active",
      description: site.metaDescription,
      url: SITE_URL,
      inLanguage: "fr-FR",
      teaches: [
        "compréhension du grec ancien",
        "lecture directe des auteurs grecs",
        "expression orale en grec ancien",
      ],
      provider: { "@id": `${SITE_URL}/#person` },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "online",
        instructor: { "@id": `${SITE_URL}/#person` },
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: faq.items.map((item) => ({
        "@type": "Question",
        name: item.title,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.text,
        },
      })),
    },
  ],
};

const surface = {
  background: "var(--color-surface)",
  borderTop: "1px solid var(--color-line)",
  borderBottom: "1px solid var(--color-line)",
} as const;

const cardTitle = {
  fontFamily: "var(--font-display)",
  color: "var(--color-ink)",
  fontSize: "1.25rem",
  fontWeight: 600,
} as const;

const WRAP = "mx-auto max-w-6xl px-5 sm:px-6 py-16 lg:py-20";

export default function Home() {
  return (
    <>
      <StructuredData data={homeJsonLd} />
      <SiteHeader />
      <MobileCTA />
      <main id="contenu">
        {/* ===================== HÉROS — Parthénon plein cadre ===================== */}
        <section
          id={hero.id}
          className="relative isolate overflow-hidden"
          style={{ color: "var(--color-aegean-ink)" }}
        >
          <Image
            src="/images/parthenon-colonnes.webp"
            alt=""
            aria-hidden
            fill
            preload
            quality={90}
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "center 32%", zIndex: -2 }}
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              zIndex: -1,
              background:
                "linear-gradient(180deg, rgba(13,18,24,0.72) 0%, rgba(13,18,24,0.5) 40%, rgba(13,18,24,0.84) 100%), linear-gradient(90deg, rgba(13,18,24,0.8) 0%, rgba(13,18,24,0.45) 55%, rgba(13,18,24,0.15) 100%)",
            }}
          />
          <div className="mx-auto flex min-h-[calc(100svh-7.5rem)] max-w-6xl flex-col justify-center px-5 pb-14 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:pb-16 lg:pt-16">
            <div className="max-w-3xl">
              <p className="eyebrow" style={{ color: "var(--color-gold)" }}>
                {hero.eyebrow}
              </p>
              <h1
                className="h-hero mt-5"
                style={{ color: "var(--color-surface)", textShadow: "0 1px 24px rgba(0,0,0,0.35)" }}
              >
                {hero.heading}
              </h1>
              <p
                className="mt-6 text-[1.2rem] leading-relaxed"
                style={{ color: "rgba(251,245,230,0.93)", maxWidth: "34rem" }}
              >
                {hero.subheading}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <BookingLink className="btn btn-primary">{hero.ctaPrimary}</BookingLink>
                <Link href="#methode" className="btn btn-hero-ghost">
                  {hero.ctaSecondary}
                </Link>
              </div>
              <p
                className="mt-6 border-l-2 pl-3 text-[1rem] leading-snug"
                style={{
                  borderColor: "var(--color-gold)",
                  color: "var(--color-surface)",
                  fontFamily: "var(--font-ui)",
                  maxWidth: "34rem",
                }}
              >
                {hero.urgency}
              </p>
              <dl
                className="mt-9 grid max-w-[36rem] grid-cols-2 gap-x-8 gap-y-4 border-t pt-5"
                style={{ borderColor: "rgba(251,245,230,0.28)" }}
              >
                {logistique.map((b) => (
                  <div key={b.label}>
                    <dt
                      className="eyebrow"
                      style={{ color: "var(--color-gold)", fontSize: "0.66rem", letterSpacing: "0.12em" }}
                    >
                      {b.label}
                    </dt>
                    <dd
                      className="mt-1 leading-snug"
                      style={{
                        color: "var(--color-surface)",
                        fontFamily: "var(--font-display)",
                        fontWeight: 600,
                        fontSize: "1.1rem",
                      }}
                    >
                      {b.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ===================== LE PROFESSEUR (Égée) ===================== */}
        <section id={apropos.id} style={{ background: "var(--color-aegean)", color: "var(--color-aegean-ink)" }}>
          <div className="mx-auto grid max-w-5xl gap-8 px-5 py-16 sm:px-6 md:grid-cols-[auto_1fr] md:items-center md:gap-14 lg:py-20">
            <Image
              src="/images/thibault.webp"
              alt="Portrait de Thibault Wagret"
              width={236}
              height={236}
              sizes="236px"
              className="rounded-full"
              style={{ border: "2px solid var(--color-gold)", width: "clamp(160px, 42vw, 236px)", aspectRatio: "1 / 1", objectFit: "cover" }}
            />
            <div>
              <SectionHeading
                tone="dark"
                greek={greekTitles.professeur.greek}
                gloss={greekTitles.professeur.gloss}
                eyebrow={apropos.eyebrow}
                title={apropos.heading}
              />
              <p className="mt-4 text-[1.1rem] leading-relaxed" style={{ color: "rgba(251,245,230,0.92)" }}>
                {apropos.body}
              </p>
              <ul className="mt-5 flex list-disc flex-col gap-1.5 pl-5 marker:text-[var(--color-gold)]">
                {apropos.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="mt-4">
                <Link href="/thibault-wagret" className="inline-flex min-h-11 items-center underline underline-offset-4" style={{ color: "var(--color-gold)" }}>
                  Voir son parcours et ses publications
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* ===================== CE QUE VOUS OBTENEZ ===================== */}
        <section id={inclus.id} style={surface}>
          <div className={WRAP}>
            <SectionHeading greek={greekTitles.inclus.greek} gloss={greekTitles.inclus.gloss} eyebrow={inclus.eyebrow} title={inclus.heading} subheading={inclus.subheading} />
            <ul className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {inclus.bullets.map((b) => (
                <li key={b.title} style={{ borderLeft: "2px solid var(--color-gold)", paddingLeft: "1rem" }}>
                  <h3 style={cardTitle}>{b.title}</h3>
                  <p className="mt-1" style={{ color: "var(--color-ink-soft)" }}>
                    {b.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===================== POUR QUI ===================== */}
        <section id={publicCible.id}>
          <div className={WRAP}>
            <SectionHeading greek={greekTitles.publicCible.greek} gloss={greekTitles.publicCible.gloss} eyebrow={publicCible.eyebrow} title={publicCible.heading} align="center" />
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {publicCible.bullets.map((b) => (
                <li key={b.title} className="card p-6">
                  <h3 style={cardTitle}>{b.title}</h3>
                  <p className="mt-2" style={{ color: "var(--color-ink-soft)" }}>
                    {b.text}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-[1.15rem]" style={{ color: "var(--color-ink)" }}>
              {publicCible.note}
            </p>
          </div>
        </section>

        {/* ===================== LA MÉTHODE (Égée) ===================== */}
        <section id={solution.id} style={{ background: "var(--color-aegean)", color: "var(--color-aegean-ink)" }}>
          <div className={WRAP}>
            <div className="mx-auto max-w-3xl">
              <SectionHeading
                tone="dark"
                align="center"
                greek={greekTitles.methode.greek}
                gloss={greekTitles.methode.gloss}
                eyebrow={solution.eyebrow}
                title={solution.heading}
                subheading={solution.subheading}
              />
            </div>
            <ol className="mt-10 grid gap-4 lg:grid-cols-5">
              {solution.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4 rounded p-5 lg:flex-col lg:gap-2" style={{ border: "1px solid rgba(198,162,74,0.35)" }}>
                  <span aria-hidden style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", lineHeight: 1, fontWeight: 600, color: "var(--color-gold)", minWidth: "1.5rem" }}>
                    {i + 1}
                  </span>
                  <div>
                    <h3 style={{ ...cardTitle, color: "var(--color-gold)" }}>{s.title}</h3>
                    <p className="mt-1 text-[1.02rem] leading-normal" style={{ color: "rgba(251,245,230,0.9)" }}>
                      {s.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-center">
              <Link href="/methode-active-grec-ancien" className="inline-flex min-h-11 items-center underline underline-offset-4" style={{ color: "var(--color-gold)" }}>
                Lire le guide complet de la méthode active
              </Link>
            </p>
          </div>
        </section>

        {/* ===================== LE PARCOURS ===================== */}
        <section id={programme.id}>
          <div className={WRAP}>
            <SectionHeading
              greek={greekTitles.programme.greek}
              gloss={greekTitles.programme.gloss}
              eyebrow={programme.eyebrow}
              title={programme.heading}
              subheading={programme.subheading}
              align="center"
            />
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {programme.levels.map((lv) => (
                <li key={lv.numeral} className="card p-6">
                  <p className="eyebrow">Niveau {lv.numeral}</p>
                  <h3 className="h-card mt-2" style={{ color: "var(--color-ink)" }}>
                    {lv.title}
                  </h3>
                  <p className="mt-2" style={{ color: "var(--color-ink-soft)" }}>
                    {lv.text}
                  </p>
                </li>
              ))}
            </ol>
            <GreekExergue greek={programme.greek} gloss={programme.greekGloss} align="center" className="mt-10" />
          </div>
        </section>

        {/* ===================== TÉMOIGNAGES ===================== */}
        <Testimonials id={temoignages.id} eyebrow={temoignages.eyebrow} greek={greekTitles.temoignages.greek} gloss={greekTitles.temoignages.gloss} heading={temoignages.heading} quotes={temoignages.quotes} />


        {/* ===================== COMMENT S'INSCRIRE ===================== */}
        <section id={inscription.id}>
          <div className={WRAP}>
            <SectionHeading greek={greekTitles.inscription.greek} gloss={greekTitles.inscription.gloss} eyebrow={inscription.eyebrow} title={inscription.heading} subheading={inscription.subheading} align="center" />
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {inscription.steps.map((s, i) => (
                <li key={s.title} className="card p-6">
                  <span aria-hidden style={{ fontFamily: "var(--font-display)", fontSize: "2.4rem", lineHeight: 1, color: "var(--color-accent)", fontWeight: 600 }}>
                    {i + 1}
                  </span>
                  <h3 className="mt-3" style={cardTitle}>
                    {s.title}
                  </h3>
                  <p className="mt-2" style={{ color: "var(--color-ink-soft)" }}>
                    {s.text}
                  </p>
                </li>
              ))}
            </ol>
            <div className="mt-10 text-center">
              <BookingLink className="btn btn-primary w-full sm:w-auto" style={{ fontSize: "1.1rem", padding: "1.1rem 2rem" }}>
                {inscription.ctaPrimary}
              </BookingLink>
              <ul className="mt-4 flex flex-col justify-center gap-x-8 gap-y-1 sm:flex-row" style={{ color: "var(--color-ink-soft)" }}>
                {inscription.reassurance.map((r) => (
                  <li key={r}>
                    <span aria-hidden style={{ color: "var(--color-accent)" }}>✓ </span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ===================== FAQ ===================== */}
        <section id={faq.id}>
          <div className="mx-auto max-w-3xl px-5 sm:px-6 py-16 lg:py-20">
            <SectionHeading greek={greekTitles.faq.greek} gloss={greekTitles.faq.gloss} eyebrow={faq.eyebrow} title={faq.heading} align="center" />
            <div className="mt-10 flex flex-col">
              {faq.items.map((item, i) => (
                <details key={item.title} className="group" style={{ borderTop: i === 0 ? "1px solid var(--color-line)" : undefined, borderBottom: "1px solid var(--color-line)" }}>
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none py-5" style={{ ...cardTitle, fontSize: "1.2rem" }}>
                    {item.title}
                    <span aria-hidden className="shrink-0 transition-transform group-open:rotate-45" style={{ color: "var(--color-accent)", fontSize: "1.5rem", lineHeight: 1 }}>
                      +
                    </span>
                  </summary>
                  <p className="pb-5 -mt-1" style={{ color: "var(--color-ink-soft)" }}>
                    {item.text}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============ RÉSERVATION ET CONTACT (Égée + Sounion) ============ */}
        <section id={reservation.id} className="relative overflow-hidden" style={{ color: "var(--color-aegean-ink)" }}>
          <Image
            src="/images/sounion-coucher.webp"
            alt=""
            fill
            sizes="100vw"
            className="img-warm"
            style={{ objectFit: "cover", zIndex: 0 }}
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: "linear-gradient(rgba(36,59,69,0.9), rgba(36,59,69,0.92))" }}
          />
          <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-6 py-16 lg:py-24 text-center">
            <SectionHeading
              tone="dark"
              align="center"
              greek={greekTitles.reservation.greek}
              gloss={greekTitles.reservation.gloss}
              eyebrow={reservation.eyebrow}
              title={reservation.heading}
              subheading={reservation.subheading}
            />
            <p
              className="mt-8"
              style={{ color: "var(--color-gold)", fontFamily: "var(--font-ui)", fontWeight: 600, fontSize: "1.02rem" }}
            >
              {reservation.urgency}
            </p>
            <div className="mt-6">
              <BookingCTA />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
