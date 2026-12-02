const APP_ORIGINS = new Set([
  "https://1ahmednyx-spec.github.io",
  "https://sparkling-disk-d582ahmed-study-ai.1ahmednyx.workers.dev"
]);
const LOCAL_DEV_ORIGINS = new Set([
  "http://localhost:8787",
  "http://127.0.0.1:8787"
]);
const API_PUBLIC_HEADERS = {
  "access-control-allow-methods": "GET, POST, PUT, DELETE, OPTIONS",
  "access-control-allow-headers": "Authorization, Content-Type",
  "access-control-max-age": "86400",
  "vary": "Origin"
};

export function getApiPublicHeaders(origin = "") {
  const headers = { ...API_PUBLIC_HEADERS };
  if (APP_ORIGINS.has(origin) || LOCAL_DEV_ORIGINS.has(origin)) {
    headers["access-control-allow-origin"] = origin;
  }
  return headers;
}

export function validApiOrigin(origin) {
  return !origin || APP_ORIGINS.has(origin) || LOCAL_DEV_ORIGINS.has(origin);
}
