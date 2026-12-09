# AetherX Labs website

Static site for `aetherxlabs.co.uk`.

## Billing

`payments.html` describes the optional Vivlo APKPure subscription and provides an enquiry-only path for other services. It does not collect card details or use an unlinked Stripe payment link.

The account-linked billing UI is served by the separate Vivlo APKPure proxy at `/billing/web`. It reuses Google account verification, hosted Stripe Checkout, customer portal sessions and webhook entitlements. Browser tokens stay in memory, not URLs or local storage.

`payments-config.json` points to the verified HTTPS billing service at `https://vivlo-apkpure-live-prep.onrender.com/billing/web`. Never add keys, account tokens or unlinked payment links here. Changing the config controls the website billing link; it does not change or enable the server.

Run `node --test payments.test.cjs` to validate URL configuration. Preview locally with a static HTTP server. Website publication requires the normal reviewed GitHub Pages commit/push workflow; local edits alone do not update the public site.

The owner approved `terms.html`, including the trading identity/contact disclosures, for publication on 3 November 2026 alongside the Stripe privacy disclosures. This approval is not legal certification. After publishing changes, verify `https://aetherxlabs.co.uk/terms.html` and `https://aetherxlabs.co.uk/privacy.html`; do not treat website copy or configuration as authorization to change server-side billing settings.
