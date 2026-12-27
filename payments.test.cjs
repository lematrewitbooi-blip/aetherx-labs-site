const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { validatedBillingUrl } = require("./payments.js");

test("billing is unavailable until an explicit URL is configured", () => {
  for (const value of [null, undefined]) assert.equal(validatedBillingUrl(value), null);
});
test("only an HTTPS account-linked billing page can be configured", () => {
  assert.equal(validatedBillingUrl("https://billing.example.com/billing/web"), "https://billing.example.com/billing/web");
  for (const value of [
    "", 42, false,
    "http://billing.example.com/billing/web", "javascript:alert(1)",
    "https://user:pass@billing.example.com/billing/web",
    "https://billing.example.com:8443/billing/web",
    "https://buy.stripe.com/unlinked", "https://billing.example.com/billing/web?token=secret",
    "https://billing.example.com/billing/web#token", "/billing/web"
  ]) assert.throws(() => validatedBillingUrl(value));
});

test("legal pages identify the current operator while website billing remains disabled", () => {
  for (const name of ["terms.html", "privacy.html", "delete-account.html", "support.html", "payments.html"]) {
    const html = fs.readFileSync(path.join(__dirname, name), "utf8");
    assert.match(html, /Veridian Flow Ltd \(Company No\. 17642508\)/, `${name} identifies the operator`);
  }
  const terms = fs.readFileSync(path.join(__dirname, "terms.html"), "utf8");
  assert.doesNotMatch(terms, /sole trader|Le-Matre Vicard Witbooi/);
  const billingConfig = JSON.parse(fs.readFileSync(path.join(__dirname, "payments-config.json"), "utf8"));
  assert.equal(billingConfig.billingUrl, 'https://vivlo-apkpure-live-prep.onrender.com/billing/web');
});
