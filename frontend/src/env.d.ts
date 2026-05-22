interface ImportMetaEnv {
  readonly VITE_BACKEND_API_URL?: string;
  readonly VITE_DIRECTUS_BASE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
