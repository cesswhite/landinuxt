# Visit analytics

Production pages load one Cloudflare Web Analytics beacon. Development does not load it. Cloudflare handles page loads and SPA navigation; no custom event or form values are sent.

The public beacon token defaults to the existing **landinuxt.com** property. In Cloudflare Web Analytics, filter by **Hostname** to inspect this tool separately. The token identifies a public site and is not an API credential.

Set `NUXT_PUBLIC_CLOUDFLARE_BEACON_TOKEN` at build time to override the property; an empty value disables the beacon. Rebuild and deploy after changing it.

Verify a production page contains exactly one `static.cloudflareinsights.com/beacon.min.js` script, then open the app in a browser and confirm the hostname appears in Web Analytics after ingestion. Browser blocking and bot filtering can affect counts.

Reference: https://developers.cloudflare.com/web-analytics/faq/
