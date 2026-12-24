export const site = {
  name: "Téranga Blues",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://terangablues.netlify.app").replace(/\/+$/, ""),
  description:
    "Essais et chroniques sur la société sénégalaise, la jeunesse et l'intime. Écrit à Dakar par Traffy (#221).",
  author: "Papa Daouda Ndiaye (Traffy)",
  email: "contact@221blog.com",
  socials: [
    { label: "X / Twitter", href: "https://twitter.com/traffy_c" },
    { label: "Instagram", href: "https://www.instagram.com/traffy_c/" },
    { label: "Facebook", href: "https://www.facebook.com/TraffyLaw.97" },
    { label: "Portfolio", href: "https://traffy-portfolio.netlify.app" },
  ],
} as const;

export const postPath = (slug: string) => `/blog/${encodeURIComponent(slug)}`;
export const postUrl = (slug: string) => `${site.url}${postPath(slug)}`;
