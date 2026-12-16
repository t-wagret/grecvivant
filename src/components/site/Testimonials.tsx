import { SectionHeading } from "./SectionHeading";
import type { Quote } from "@/content/site";

/**
 * Section témoignages RÉUTILISABLE.
 * Ne rend RIEN si `temoignages.quotes` (src/content/site.ts) est vide.
 */
export function Testimonials({
  id,
  eyebrow,
  greek,
  gloss,
  heading,
  quotes,
}: {
  id?: string;
  eyebrow?: string;
  greek?: string;
  gloss?: string;
  heading: string;
  quotes: Quote[];
}) {
  if (!quotes || quotes.length === 0) return null;

  return (
    <section
      id={id}
      className="reveal"
      style={{
        background: "var(--color-surface)",
        borderTop: "1px solid var(--color-line)",
        borderBottom: "1px solid var(--color-line)",
      }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 py-16 lg:py-20">
        <SectionHeading greek={greek} gloss={gloss} eyebrow={eyebrow} title={heading} align="center" />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          {quotes.map((q, i) => (
            <figure
              key={i}
              className="card flex flex-col p-7"
              style={{ borderTop: "2px solid var(--color-gold)" }}
            >
              <blockquote className="flex-1 text-[1.05rem] leading-relaxed" style={{ color: "var(--color-ink)" }}>
                <p>«&nbsp;{q.text}&nbsp;»</p>
              </blockquote>
              <figcaption className="mt-5 pt-4" style={{ borderTop: "1px solid var(--color-line)" }}>
                <p style={{ fontFamily: "var(--font-ui)", fontWeight: 600, fontSize: "0.95rem", color: "var(--color-ink)" }}>
                  {q.author}
                </p>
                {q.role && (
                  <p className="text-[0.9rem]" style={{ color: "var(--color-ink-soft)" }}>
                    {q.role}
                  </p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
