# BeaconTrace — Free Shopify Meta Pixel / CAPI Log Checker

Spot duplicate Meta Pixel events, missing `event_id` deduplication parameters, and silent `HTTP 400/401/404/5xx` upsell/analytics beacon failures (with `403/429` datacenter noise stripped automatically).

## Live Free Browser Checker (Zero Backend)
Open: **https://meabhisheksoni.github.io/shopify-tracking-audit/#checker**

Paste any `facebook.com/tr` URLs or DevTools network lines — nothing leaves your browser.

## Free Local CLI (`pixel-check.mjs`, Node >= 20, Zero Dependencies)
```bash
node pixel-check.mjs sample.log
cat network.txt | node pixel-check.mjs
```

## Full Remediation Kit (`$149` One-Time, Instant Download)
Need the full Shopify Meta Pixel / CAPI deduplication checklist, cookie-consent gating guide, theme rollback steps, anonymized 10-store benchmark PDF, and Playwright tracer script?

- **Get the `$149` Audit Kit v2.0:** https://buy.polar.sh/polar_cl_wuF7eMD0EfTrCEb1rU16zIHcPsZUAfWl4oYMR2Pzt8T
