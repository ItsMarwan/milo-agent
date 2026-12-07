# Getting Started with ItsMarwan

## What It Is

ItsMarwan sells and delivers UEFN / Fortnite digital assets. The website combines a storefront, account library, subscriptions, checkout claims, support tickets, contracts, gifts and a public API.

## Official areas

- **Portfolio:** `https://itsmarwan.xyz` — main portfolio and discovery landing page.
- **Store:** `https://store.itsmarwan.xyz` — catalog, cart, assets, bundles, subscriptions and account services.
- **Public API:** `api.itsmarwan.xyz/v1` — optional developer access to public catalog data and account operations.

## What customers can do

Confirmed customer-facing features include:

- Browse assets, bundles and public reviews.
- Search, filter and switch display currency or language.
- Add assets or bundles to a browser cart.
- Save favorites and view recently viewed assets.
- Buy, claim or redeem assets and bundles.
- Create or claim gifts.
- Purchase or link subscription access.
- Download owned files and view download history.
- Submit item reviews and feedback.
- Open support tickets and project contracts.

## Accounts and access

Most browsing is public. Account sign-in is required for purchases, licenses, the library, favorites, wallet credit, gifts, subscriptions and private support tickets. The site supports Discord, GitHub and Patreon sign-in, plus a Discord-DM quick-login session.

See [Authentication](../account/authentication.md) and [Library](../account/library.md).

## Feature availability

- Asset testing is currently disabled in the source code.
- Subscriptions depend on a feature setting and the Supabase subscription tables.
- The public API can be switched off or rate-limited.
- Maintenance mode can temporarily limit normal site use.
- Live plan names, plan prices and included assets are database-configured and may change.

See [Website features](../technical/website-features.md).

## What Milo should say

Milo should describe the website simply and direct customers to the most relevant page. Milo should not claim a feature is available if it is disabled, not connected, or not shown in the customer’s live account. When current pricing or plan information is required, Milo should ask the customer to consult the live `/subscribe` or item page unless account-specific live data is available through the user interface.

## Exact facts and purchase flow

### What you can do on the site

| Area | What it does |
| --- | --- |
| **Storefront** | Catalog with search, filters and categories; item pages and bundle pages; sales and seasonal events; "What's new"; reviews; a live "people are viewing this now" counter; "You might like" suggestions computed in your own browser; favorites and cart. |
| **Checkout** | Card payment through Buy Me a Coffee's checkout using a payment code (Direct Payment), Buy Me a Coffee transaction claim, Patreon (manual approval), wallet balance, vouchers, subscriber discount, gifts, redeem codes. |
| **Library** | Every license you own: one-time download links, password-protected zips, version history, changelogs, bundle contents, the **Subscription** tab. |
| **Subscriptions** | Plans (the project README names *Exclusive*, *Store Pass* and *Full Access*) for a month or a year; download pace of "new assets every 2 weeks"; Discord roles; Patreon / Buy Me a Coffee memberships can unlock plans. |
| **Languages** | English plus French, Spanish and Arabic via URL prefix (`/fr/...`, `/es/...`, `/ar/...`), machine-translated; Arabic is read right-to-left. |
| **Currencies** | Prices can be *displayed* in 47 currencies with live exchange rates. **Charging is always in the item's own currency** (USD, EUR or GBP). |
| **Support** | Help page (guides + FAQ), Help Center with tickets, commission requests, contracts, contact and feedback forms. |
| **Public API** | `api.itsmarwan.xyz/v1`: asset search, item/bundle details, reviews, plans, plus read-only account endpoints and a redeem endpoint behind a temporary token. |
| **Discord bot** | Sends DMs (order messages, update notices, login codes, stock alerts, ticket replies), gives subscriber roles, serves Discord-delivered free assets. |

### Free vs paid

* **Free items**: signed-in users click **Claim asset**; the item goes to the Library. **Permanently free** items are the *original zip,
  un-watermarked and un-passworded*; an item that is only free during a 0-price sale keeps the paid protections. Some free items are delivered through the Discord server instead; the item page
  says which. A free claim can **stop being downloadable when the free period ends** (see `store/assets.md`).
* **Paid items**: need a completed purchase and claim. Downloads are **fingerprinted to your license** and delivered as a
  **password-protected AES-256 zip**.

### The purchase flow in one minute

1. **Sign in** with Discord (OAuth), GitHub, Patreon, or **Quick login** (a 6-digit code sent to your Discord DMs).
   You must agree to the Terms, Privacy Policy and License checkbox first.
2. Open the item and click **Pay with Card**. You get an **8-digit payment code** (valid **2 hours**).
3. Click **Copy code & pay**: this opens Buy Me a Coffee. Enter the **Total due** (tax included), paste the code in the
   message field and tick **Make this message private**.
4. The payment is matched automatically (about a minute). The receipt stamp turns **Success** and the license appears in the
   **Library**. If it does not, click **Already paid? Check now**.
5. In **Library**, click **Generate link**, copy the **Encrypted zip password**, click **Download now**.
6. Open the zip with **7-Zip** (Windows) or **Keka** (macOS) and paste the password.

Alternative routes: pay on the item's Buy Me a Coffee page and claim with the `pi_...` transaction ID (instant), or pay on
Patreon and submit your handle (approved by hand), or use **Redeem** if you paid before creating an account.

### Facts about the operator

* Operated by **ItsMarwan**, an individual creator trading as ItsMarwan, based in **Egypt**. Governing law: **Egypt**;
  courts: **Cairo** (unless mandatory consumer law gives you home-country rights).
* Contact: Discord **itsmarwan**, `contact@itsmarwan.xyz`, Help Center tickets.
* Official shops: `buymeacoffee.com/itsmarwan` and `patreon.com/itsmarwan`.
* You must be **at least 16** to use the site or buy anything.

### What the site never does

* It never sees or stores **card details** (Buy Me a Coffee / Patreon process payments).
* It never **auto-renews** a subscription.
* It does not sell your data or use advertising cookies.

## Related documents

- [Navigation](navigation.md)
- [Store overview](../store/overview.md)
- [Authentication](../account/authentication.md)
