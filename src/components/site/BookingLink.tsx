import type { CSSProperties, MouseEventHandler, ReactNode } from "react";
import { site } from "@/content/site";

type Props = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  tabIndex?: number;
  "aria-hidden"?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

/** Lien vers la prise de rendez-vous Calendly, toujours dans un nouvel onglet. */
export function BookingLink({ children, ...props }: Props) {
  return (
    <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (nouvel onglet)</span>
    </a>
  );
}
