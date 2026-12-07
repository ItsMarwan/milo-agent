# Store Overview

## Store purpose

The storefront presents digital products for UEFN / Fortnite creation. It is hosted at `https://store.itsmarwan.xyz` and uses live Supabase catalog data for items, sales and availability.

## Main workflows

### Browse

Customers can browse from `/`, open categories or search results, and open individual item or bundle pages.

### Search

`/search` searches the live catalog. Search results depend on the current database and can include assets and bundles according to availability rules.

### Filter and personalize

The store supports product filtering and can remember browser-level interest and recently viewed items. Personalization is separate from the account library and can be turned off or cleared in the relevant controls.

### Currency

The currency switcher changes display values. Checkout is charged in each item’s native currency, not the display conversion. Exchange rates may lag and are only presentation values.

### Language

The website has a custom translation interface covering supported languages, including English, French, Spanish and Arabic. Translation availability can vary by generated page version.

## Cart

The cart is stored in browser state. It can contain items and bundles. Checkout can create separate totals by native currency. The cart can remove items and open checkout, but it does not itself reserve inventory or payment eligibility.

See [Pricing](pricing.md) and [Checkout process](../checkout/checkout-process.md).

## Availability states

An item page may indicate:

- Free claim.
- Purchase required.
- Subscription-only access.
- Included with one or more current plans.
- Public release pending.
- Sale or stock conditions.
- Bundle membership.

Availability is not guaranteed solely by a storefront button. The server revalidates item and license status during checkout and download.

## Error states

- An item or bundle may be unavailable if it was removed or is missing from the live catalog.
- The cart may contain mixed currencies, in which case totals are grouped by currency.
- A sale can end before checkout; the server is responsible for final pricing.
- Login may be required for cart checkout, claims or protected downloads.

## Pages, tags, events and maintenance

### Pages

| Page | Path | Purpose |
| --- | --- | --- |
| Storefront | `/` | Catalog, search, featured, What's new, sale banner. |
| Item page | `/item/<id>` | Description, gallery, specification (formats, size, notes, instructions, included assets), version history, reviews, price/sale, purchase options, support page per item (`/item/<id>/support`). |
| Bundle page | `/bundle/<id>` | Bundle price, savings, list of included assets (see `bundles.md`). |
| Search | `/search` | Search results. |
| Plans | `/subscribe` | Subscription plans and comparison. |
| Gift | `/gift` | Send an item or plan as a gift (`store/gifting.md`). |
| Redeem | `/redeem` | Claim a payment, license key or gift code (`account/redeem.md`). |
| Library | `/library` | Everything you own, downloads. |
| Account | `/account` | Orders, gifts, billing/wallet, linked accounts, settings. (`/profile` redirects here; `/orders` redirects to `/account?tab=orders`.) |
| Help | `/help` | Guides, fix-it list and FAQ. |
| Help Center | `/help-center` | Tickets. (`/contact` redirects here; `/faq` redirects to `/help`.) |
| Commission | `/commission` | Redirects to a Commission ticket in the Help Center (`/help-center?new=commission`). |
| Contracts | `/contracts` | Your contracts with the owner. |
| Reviews | `/reviews` | Public reviews. |
| Feedback | `/feedback` | Site feedback form. |
| Asset testing | `/asset-testing` | **Disabled in the source code.** Shows "Forbidden access for now / temporarily unavailable". Do not promise it. |
| Legal | `/terms`, `/privacy`, `/license`, `/refund` | Policies. |

### Item tags and indicators (informational only)

* **New**: based on when the item was added (or marked new by the owner).
* **Hot**: computed from the number of unique visitor sessions that opened the item page in the last 7 days.
* **Stock / out of stock** and "people are viewing this now" counters.
* **Discord icon** instead of a "Free" pill for free items delivered through Discord.
* Tags and counts are **not promises** of quality or availability (Terms section 14).

### Favorites, cart, recommendations

* Cart and favorites are saved on your account/browser; items already owned are never suggested.
* "You might like" uses an interest profile stored **only in your browser's local storage** (pages viewed, time on them, cart adds,
  saves, search words and, when signed in, what is in your Library). It is not sent to the server and can be cleared or switched off.

### Sales and events

Sales can be item-level or campaigns (site-wide or per item) and may carry a seasonal theme: Ramadan, Eid, Christmas, Halloween, Summer.
Visitors can switch the event theme and emoji physics off in **Account > Settings**. See `sales-and-vouchers.md`.

### Maintenance mode

The owner can switch the whole site into **maintenance mode** with a feature flag. A maintenance page is shown and the app avoids data requests while it is on.
If a user reports "the site is down for maintenance", that is intentional and temporary.

### Out-of-stock behaviour

If an item shows disabled buy buttons, its file is currently unavailable. Click **Notify me** to get a Discord DM when it is back.

## Related documents

- [Assets](assets.md)
- [Pricing](pricing.md)
- [Recommendations](recommendations.md)
- [Checkout overview](../checkout/overview.md)
