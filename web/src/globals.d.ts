/** App version baked in at build time (from package.json, kept in sync by scripts/check-versions.mjs). */
declare const __APP_VERSION__: string;

/** Vite returns the URL of an imported image file. */
declare module "*.svg" {
  const src: string;
  export default src;
}
