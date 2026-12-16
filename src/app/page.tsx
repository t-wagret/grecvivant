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
  tarif,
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
        {/* ===================== HÉROS ===================== */}
        <section id={hero.id}>
          <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-10 pb-16 lg:pt-20 lg:pb-24">
            <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <p className="eyebrow">{hero.eyebrow}</p>
                <h1 className="h-hero mt-5" style={{ color: "var(--color-ink)" }}>
                  {hero.heading}
                </h1>
                <p className="mt-6 text-[1.2rem] leading-relaxed" style={{ color: "var(--color-ink-soft)", maxWidth: "34rem" }}>
                  {hero.subheading}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <BookingLink className="btn btn-primary">{hero.ctaPrimary}</BookingLink>
                  <Link href="#methode" className="btn btn-ghost">
                    {hero.ctaSecondary}
                  </Link>
                </div>
                <dl className="mt-9 grid grid-cols-2 gap-3" style={{ maxWidth: "34rem" }}>
                  {logistique.map((b) => (
                    <div key={b.label} className="card px-4 py-3">
                      <dt className="eyebrow" style={{ fontSize: "0.68rem", letterSpacing: "0.1em" }}>
                        {b.label}
                      </dt>
                      <dd className="mt-1 leading-snug" style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "1.15rem" }}>
                        {b.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Frontispice : photographie du Parthénon */}
              <figure
                className="card relative aspect-[4/3] lg:aspect-[4/5]"
                style={{ overflow: "hidden", borderColor: "var(--color-gold)" }}
              >
                <Image
                  src="/images/parthenon-colonnes.webp"
                  alt="Les colonnes du Parthénon, sur l'Acropole d'Athènes"
                  fill
                  preload
                  sizes="(min-width: 1280px) 430px, (min-width: 1024px) 36vw, 100vw"
                  className="img-warm"
                  style={{ objectFit: "cover" }}
                />
                <figcaption
                  className="absolute inset-x-0 bottom-0"
                  style={{ padding: "2rem 1.5rem 1.25rem", background: "linear-gradient(to top, rgba(20,16,12,0.88), rgba(20,16,12,0))" }}
                >
                  <p className="grec" style={{ color: "var(--color-aegean-ink)", fontSize: "1.4rem" }} lang="grc">
                    Ὅμηρος · Πλάτων · Σοφοκλῆς
                  </p>
                  <p className="italic" style={{ color: "rgba(251,245,230,0.85)", fontSize: "0.95rem" }}>
                    Homère, Platon, Sophocle
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ===================== CE QUE VOUS OBTENEZ ===================== */}
        <section id={inclus.id} style={surface}>
          <div className={WRAP}>
            <SectionHeading eyebrow={inclus.eyebrow} title={inclus.heading} subheading={inclus.subheading} />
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
            <SectionHeading eyebrow={publicCible.eyebrow} title={publicCible.heading} align="center" />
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
            <div className="mx-auto max-w-3xl text-center">
              <p className="grec" lang="grc" style={{ color: "var(--color-gold)", fontSize: "1.5rem" }}>
                {greekTitles.methode.greek}
                <span lang="fr" className="italic" style={{ color: "rgba(251,245,230,0.72)", fontFamily: "var(--font-body)", fontSize: "0.95rem" }}>
                  {"  · "}
                  {greekTitles.methode.gloss}
                </span>
              </p>
              <p className="eyebrow mt-2" style={{ color: "var(--color-gold)" }}>
                {solution.eyebrow}
              </p>
              <h2 className="h-section mt-3">{solution.heading}</h2>
              <p className="mt-5 text-[1.15rem] leading-relaxed" style={{ color: "rgba(251,245,230,0.92)" }}>
                {solution.subheading}
              </p>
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
        <Testimonials id={temoignages.id} eyebrow={temoignages.eyebrow} heading={temoignages.heading} quotes={temoignages.quotes} />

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
              <p className="grec" lang="grc" style={{ color: "var(--color-gold)", fontSize: "1.5rem" }}>
                {greekTitles.professeur.greek}
                <span lang="fr" className="italic" style={{ color: "rgba(251,245,230,0.72)", fontFamily: "var(--font-body)", fontSize: "0.95rem" }}>
                  {"  · "}
                  {greekTitles.professeur.gloss}
                </span>
              </p>
              <p className="eyebrow mt-2" style={{ color: "var(--color-gold)" }}>
                {apropos.eyebrow}
              </p>
              <h2 className="h-section mt-3">{apropos.heading}</h2>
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

        {/* ===================== COMMENT S'INSCRIRE ===================== */}
        <section id={inscription.id}>
          <div className={WRAP}>
            <SectionHeading eyebrow={inscription.eyebrow} title={inscription.heading} subheading={inscription.subheading} align="center" />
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

        {/* ===================== TARIF ===================== */}
        <section id={tarif.id} style={surface}>
          <div className="mx-auto max-w-2xl px-5 sm:px-6 py-14 text-center">
            <p className="grec" lang="grc" style={{ color: "var(--color-accent-dark)", fontSize: "1.3rem" }}>
              {greekTitles.tarif.greek}
              <span lang="fr" className="italic" style={{ color: "var(--color-ink-soft)", fontFamily: "var(--font-body)", fontSize: "0.95rem" }}>
                {"  · "}
                {greekTitles.tarif.gloss}
              </span>
            </p>
            <h2 className="eyebrow mt-2">{tarif.eyebrow}</h2>
            <p className="mt-3">
              <span style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", fontWeight: 600, color: "var(--color-ink)" }}>
                {tarif.price}
              </span>
              <span style={{ color: "var(--color-ink-soft)", fontSize: "1.05rem" }}> {tarif.period}</span>
            </p>
            <p className="mt-4" style={{ color: "var(--color-ink-soft)" }}>
              {tarif.note}
            </p>
          </div>
        </section>

        {/* ===================== FAQ ===================== */}
        <section id={faq.id}>
          <div className="mx-auto max-w-3xl px-5 sm:px-6 py-16 lg:py-20">
            <SectionHeading eyebrow={faq.eyebrow} title={faq.heading} align="center" />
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
            <p className="grec" lang="grc" style={{ color: "var(--color-gold)", fontSize: "1.5rem" }}>
              {greekTitles.reservation.greek}
              <span lang="fr" className="italic" style={{ color: "rgba(251,245,230,0.72)", fontFamily: "var(--font-body)", fontSize: "0.95rem" }}>
                {"  · "}
                {greekTitles.reservation.gloss}
              </span>
            </p>
            <p className="eyebrow mt-2" style={{ color: "var(--color-gold)" }}>
              {reservation.eyebrow}
            </p>
            <h2 className="h-section mt-3">{reservation.heading}</h2>
            <p className="mt-5 mb-10 text-[1.15rem] leading-relaxed" style={{ color: "rgba(251,245,230,0.9)" }}>
              {reservation.subheading}
            </p>
            <BookingCTA />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
