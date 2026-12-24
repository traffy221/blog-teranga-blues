import type { Metadata, Viewport } from "next";
import { Figtree, Source_Serif_4, Young_Serif } from "next/font/google";
import "./globals.css";
import CommandPalette from "@/components/CommandPalette";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Analytics from "@/components/Analytics";
import IdentityRedirect from "@/components/IdentityRedirect";
import { site } from "@/lib/site";

const titre = Young_Serif({
  variable: "--font-titre",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
});
const ui = Figtree({
  variable: "--font-ui",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});
const lecture = Source_Serif_4({
  variable: "--font-lecture",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Téranga Blues : essais et chroniques depuis Dakar",
    template: "%s | Téranga Blues",
  },
  description: site.description,
  authors: [{ name: site.author }],
  alternates: {
    types: { "application/rss+xml": [{ url: "/feed.xml", title: site.name }] },
  },
  openGraph: { type: "website", locale: "fr_SN", siteName: site.name },
  twitter: { card: "summary_large_image", creator: "@traffy_c" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f9f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0b2a20" },
  ],
};

// Applique le choix du lecteur avant le premier affichage (évite un flash de couleur).
// Dans <body> et non <head> : Netlify insère un commentaire et un saut de ligne dans <head>,
// ce qui fait échouer l’hydratation de React dès que <head> contient un élément à nous.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${titre.variable} ${ui.variable} ${lecture.variable}`}
    >
      <body className="flex min-h-svh flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a
          href="#contenu"
          className="key sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:px-5 focus:py-3"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer />
        <CommandPalette />
        <Analytics gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS} />
        <IdentityRedirect />
      </body>
    </html>
  );
}
