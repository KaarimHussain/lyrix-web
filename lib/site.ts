/** The marketing site's public address (canonical URLs, Open Graph, sitemap). */
export const siteUrl = (process.env.LYRIX_SITE_URL ?? "https://uselyrix.com").replace(/\/$/, "");

/** Shown on the contact, legal and team pages. */
export const supportEmail = "info@uselyrix.com";
/** The seller named in the terms, refund and privacy pages. Must match the name on the Paddle account. */
export const companyName = "Klyron Studio";
