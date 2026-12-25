export const site = {
  name: "Téranga Blues",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://terangablues.netlify.app").replace(/\/+$/, ""),
  description:
    "Je suis Traffy et j'écris depuis Dakar : le Sénégal d'aujourd'hui, la jeunesse, et les coups de blues dont on parle peu.",
  author: "Traffy",
  socials: [
    { label: "X / Twitter", href: "https://twitter.com/traffy_c" },
    { label: "Instagram", href: "https://www.instagram.com/traffy_c/" },
    { label: "Facebook", href: "https://www.facebook.com/TraffyLaw.97" },
    { label: "Portfolio", href: "https://traffy-portfolio.netlify.app" },
  ],
} as const;

export const postPath = (slug: string) => `/blog/${encodeURIComponent(slug)}`;
export const postUrl = (slug: string) => `${site.url}${postPath(slug)}`;
