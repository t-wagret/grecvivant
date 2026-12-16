type Props = {
  eyebrow?: string;
  greek?: string;
  gloss?: string;
  title: string;
  subheading?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  tone?: "light" | "dark";
};

/** Sur-titre grec (avec glose), eyebrow, titre et chapeau — hiérarchie unifiée. */
export function SectionHeading({
  eyebrow,
  greek,
  gloss,
  title,
  subheading,
  align = "left",
  as: Tag = "h2",
  tone = "light",
}: Props) {
  const centered = align === "center";
  const dark = tone === "dark";
  const titleColor = dark ? "var(--color-aegean-ink)" : "var(--color-ink)";
  const subColor = dark ? "rgba(251,245,230,0.88)" : "var(--color-ink-soft)";
  const eyebrowColor = dark ? "var(--color-gold)" : "var(--color-accent-dark)";
  const greekColor = dark ? "var(--color-gold)" : "var(--color-accent-dark)";
  const glossColor = dark ? "rgba(251,245,230,0.72)" : "var(--color-ink-soft)";
  const rule = (
    <span
      aria-hidden
      className="inline-block h-px w-6 shrink-0"
      style={{ background: "var(--color-gold)" }}
    />
  );
  return (
    <header className={centered ? "mx-auto text-center" : ""}>
      {greek && (
        <p
          className="grec"
          lang="grc"
          style={{ color: greekColor, fontSize: "1.45rem", lineHeight: 1.2 }}
        >
          {greek}
          {gloss && (
            <span
              lang="fr"
              className="italic"
              style={{ color: glossColor, fontSize: "0.95rem", fontFamily: "var(--font-body)" }}
            >
              {"  · "}
              {gloss}
            </span>
          )}
        </p>
      )}
      {eyebrow && (
        <p
          className={`eyebrow flex items-center gap-3 ${centered ? "justify-center" : ""}`}
          style={{ color: eyebrowColor, marginTop: greek ? "0.45rem" : undefined }}
        >
          {centered && rule}
          {!centered && rule}
          {eyebrow}
          {centered && rule}
        </p>
      )}
      <Tag className="h-section mt-3" style={{ color: titleColor }}>
        {title}
      </Tag>
      {subheading && (
        <p
          className={`mt-4 text-[1.15rem] leading-relaxed ${centered ? "mx-auto" : ""}`}
          style={{ color: subColor, maxWidth: "42rem" }}
        >
          {subheading}
        </p>
      )}
    </header>
  );
}
