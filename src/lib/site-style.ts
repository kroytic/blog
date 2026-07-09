// Plain (non "use client") module: values exported from a client module
// resolve to `undefined` when imported into a Server Component, so anything
// a server component needs to read (like the cookie name/default) lives here.
export type SiteStyle = "terminal" | "editorial";

export const SITE_STYLE_COOKIE = "site-style";
export const DEFAULT_SITE_STYLE: SiteStyle = "terminal";
