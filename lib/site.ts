// Where the site lives, for canonical URLs, Open Graph and the sitemap.
// Set NEXT_PUBLIC_SITE_URL when deploying somewhere else (e.g. a custom domain on Vercel).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://donkorbn.github.io/lovemathagain").replace(/\/$/, "");
export const SITE_NAME = "Love Math Again";
export const SITE_DESCRIPTION = "Learn maths from counting to calculus, one short interactive lesson a day. Free, self-paced and built for adults who want to understand it this time.";

/** Absolute URL for a site path like "/learn/numbers/". */
export const abs = (path: string) => SITE_URL + (path.startsWith("/") ? path : `/${path}`);

/** Plain text from lesson markup, for descriptions. */
export const plain = (s: string, max = 158) => {
  const t = s.replace(/\$\$?([^$]+)\$\$?/g, "$1").replace(/\\[a-z]+\{?/gi, "").replace(/[{}*]/g, "").replace(/\s+/g, " ").trim();
  return t.length > max ? t.slice(0, max - 1).replace(/\s+\S*$/, "") + "…" : t;
};

export const slugify = (s: string) => s.toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
