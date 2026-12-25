import type { Metadata, Viewport } from "next";
// Generated AORMS-UI CSS, pinned to 443e68129f9e313065057254e38d41cb380e7631.
import "./aorms-tokens.css";
import "./globals.scss";
import { PwaServiceWorker } from "../components/aorms/PwaServiceWorker";

/**
 * AORMS-Hub is in development (owner, 2026-12-01): no public site, so no marketing description, social cards or indexing.
 */
export const metadata: Metadata = {
  title: { default: "AORMS-Hub", template: "%s — AORMS-Hub" },
  applicationName: "AORMS-Hub",
  robots: { index: false, follow: false },
};

/**
 * 2026-09-19 — PWA installability (app/manifest.ts). themeColor matches
 * the manifest's own (Carbon Blue 60, #0f62fe) so the installed app's
 * Android status bar and this same color agree; Next injects both the
 * `<meta name="theme-color">` tag and the manifest `<link>` from these
 * two exports automatically — neither needs a manual <head> tag.
 */
export const viewport: Viewport = {
  themeColor: "#0f62fe",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-aorms-theme="light">
      <head>
        {/* Preload the one font weight nearly every element on first
            paint needs (body text renders at 400) — self-hosted
            IBM Plex Sans, see globals.scss's @font-face block for why
            this exists at all (2026-09-14 CWV/SEO audit). SemiBold/Bold/
            mono aren't preloaded: they're each used on a smaller share
            of first-paint content, so preloading them too would compete
            with this one for bandwidth rather than help LCP. */}
        <link rel="preload" href="/fonts/plex-sans/IBMPlexSans-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <PwaServiceWorker />
        {children}
      </body>
    </html>
  );
}
