"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";

interface Identity {
  on(event: "login", cb: () => void): void;
}

const noop = () => () => {};
const hasToken = () =>
  /(invite|confirmation|recovery|email_change|access)_token=/.test(window.location.hash);

/**
 * Les emails d'invitation Netlify Identity renvoient vers l'accueil avec un jeton.
 * Le widget n'est chargé que dans ce cas, jamais pour les lecteurs.
 */
export default function IdentityRedirect() {
  const needed = useSyncExternalStore(noop, hasToken, () => false);
  if (!needed) return null;
  return (
    <Script
      src="https://identity.netlify.com/v1/netlify-identity-widget.js"
      onLoad={() => {
        const identity = (window as unknown as { netlifyIdentity?: Identity }).netlifyIdentity;
        identity?.on("login", () => {
          // /admin est une page statique hors de Next : navigation complète voulue
          // eslint-disable-next-line @next/next/no-location-assign-relative-destination
          window.location.href = "/admin/";
        });
      }}
    />
  );
}
