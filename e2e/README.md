# Contentstack connector sanity checks

Playwright specs that verify the connector is actually wired end-to-end, not just that the
Angular app builds. Run with:

```bash
npm run e2e
```

Requires `.env` filled in (same as `npm start`) and network access to both the SAP Commerce server
(`OCC_BASE_URL`) and `cdn.contentstack.io`. Certificates are verified, so the SAP server needs a
publicly trusted one.

| Spec | Checks |
| --- | --- |
| `contentstack-connectivity.spec.ts` | The app calls the Delivery API, gets 200s with real entry bodies, and a non-CMS page (cart) doesn't fetch page content it doesn't own. |
| `contentstack-content-source.spec.ts` | A CS-owned slot renders the image Contentstack actually returned (not OCC/placeholder data); a non-CMS page still renders its OCC content. |
| `contentstack-live-preview.spec.ts` | No `data-cslp` tags leak into the DOM with Live Preview off (current default). Set `E2E_LIVE_PREVIEW_EXPECTED=true` to instead assert tags appear and match the active locale. |
| `contentstack-locale.spec.ts` | Switching language re-fetches Contentstack content for the mapped locale and drops the previous locale's assets. |

**Live Preview:** the specs run against `npm start`, where the generator writes the preview token
when `CS_LIVE_PREVIEW=true`. The live-preview spec asserts the on-state only when
`E2E_LIVE_PREVIEW_EXPECTED=true`.
