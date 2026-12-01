/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public site origin, used for canonical URLs, Open Graph and the sitemap. */
  readonly VITE_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
