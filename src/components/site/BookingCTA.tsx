import { reservation, site } from "@/content/site";
import { telHref } from "@/lib/tel-href";
import { BookingLink } from "./BookingLink";

const linkCls =
  "inline-flex min-h-11 items-center break-all underline underline-offset-4";
const linkStyle = { color: "var(--color-accent-dark)" } as const;

/** Bloc final : bouton Calendly et coordonnées directes. */
export function BookingCTA() {
  return (
    <div className="card mx-auto p-6 text-center sm:p-9" style={{ maxWidth: "36rem" }}>
      <BookingLink className="btn btn-primary w-full sm:w-auto">
        {reservation.ctaPrimary}
      </BookingLink>
      <p className="mt-3 text-[0.95rem]" style={{ color: "var(--color-ink-soft)" }}>
        {reservation.note}
      </p>
      <hr className="rule-gold my-6" />
      <dl className="grid gap-3">
        <div>
          <dt className="eyebrow">E-mail</dt>
          <dd>
            <a href={`mailto:${site.email}`} className={linkCls} style={linkStyle}>
              {site.email}
            </a>
          </dd>
        </div>
        {site.phone && (
          <div>
            <dt className="eyebrow">Téléphone</dt>
            <dd>
              <a href={telHref(site.phone)} className={linkCls} style={linkStyle}>
                {site.phone}
              </a>
            </dd>
          </div>
        )}
        <div>
          <dt className="eyebrow">Rendez-vous</dt>
          <dd>
            <BookingLink className={linkCls} style={linkStyle}>
              {site.bookingUrl.replace("https://", "")}
            </BookingLink>
          </dd>
        </div>
      </dl>
    </div>
  );
}
