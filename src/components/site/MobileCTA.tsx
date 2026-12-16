"use client";

import { useEffect, useState } from "react";
import { BookingLink } from "./BookingLink";

/**
 * Bouton flottant « Prendre rendez-vous » (Calendly) sur mobile uniquement.
 * (N'utilise PAS la classe .btn : sa règle display écraserait le masquage
 *  desktop. Le masquage ≥1024px est géré par la classe .mobile-cta en CSS.)
 * Apparaît après le héros, se masque dès que la réservation est à l'écran
 * et jusqu'au pied de page, qui affichent déjà le lien et les coordonnées.
 */
export function MobileCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("reservation");
    const onScroll = () => {
      const reached =
        !!target &&
        target.getBoundingClientRect().top < window.innerHeight * 0.7;
      setVisible(window.scrollY > 600 && !reached);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <BookingLink
      className="mobile-cta"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      style={{
        position: "fixed",
        left: "1rem",
        right: "1rem",
        bottom: "max(1rem, env(safe-area-inset-bottom))",
        zIndex: 45,
        background: "var(--color-accent)",
        color: "var(--color-surface)",
        fontFamily: "var(--font-ui)",
        fontWeight: 500,
        fontSize: "0.97rem",
        padding: "0.95rem 1.4rem",
        borderRadius: "3px",
        boxShadow: "0 10px 30px -8px rgba(122,30,26,0.55)",
        transition: "opacity .25s ease, transform .25s ease",
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(120%)",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      Prendre rendez-vous
    </BookingLink>
  );
}
