/**
 * The SAP Commerce (OCC) server the storefront talks to, from OCC_BASE_URL.
 *
 * Used by scripts/generate-contentstack-env.js (production builds call the
 * server directly) and by proxy.conf.js (`npm start` proxies /occ and /medias
 * to it). OCC_BASE_URL takes the same value as the import step in the README,
 * with or without the /occ/v2 path: only the origin is kept. It must be https,
 * and its certificate is verified.
 */
require('dotenv').config({ quiet: true });

const DEFAULT_OCC_BASE_URL =
  'https://api.ct8lafaf1m-contentst2-d1-public.model-t.cc.commerce.ondemand.com';

function occBaseUrl() {
  const raw = (process.env.OCC_BASE_URL || DEFAULT_OCC_BASE_URL).trim();
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`OCC_BASE_URL="${raw}" is not a valid URL.`);
  }
  if (url.protocol !== 'https:') {
    throw new Error(`OCC_BASE_URL must start with https:// (got "${raw}").`);
  }
  return url.origin;
}

module.exports = { occBaseUrl };
