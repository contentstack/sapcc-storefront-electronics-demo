// `npm start` proxies the storefront's OCC and media calls to the SAP Commerce
// server, so they stay same-origin in the browser and in the Visual Builder
// iframe. The server comes from OCC_BASE_URL (see scripts/occ-base-url.js),
// and its TLS certificate is verified.
const { occBaseUrl } = require('./scripts/occ-base-url');

const target = occBaseUrl();

module.exports = {
  '/occ': { target, secure: true, changeOrigin: true },
  '^/+medias': { target, secure: true, changeOrigin: true },
};
