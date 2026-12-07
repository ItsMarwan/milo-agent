# Assets and Bundles

## Asset pages

Each `/item/[id]` page can include:

- Description and preview media.
- Category and tags.
- Native price and sale status.
- Free or paid purchase state.
- Bundle relationships.
- Subscription inclusion.
- Versions and download instructions.
- Reviews and related recommendations.
- Availability and stock alerts where implemented.

Live details come from the catalog and should be taken from the item page rather than inferred.

## Purchasing rules

An asset may be:

- Permanently free.
- Paid as a standalone purchase.
- Included in a subscription plan.
- A subscription-only asset.
- Available before public release only to eligible plans.
- Included in an explicit plan/item relationship.

Subscription-only items are not sold on their own while the subscription feature is active. A later public release may make it purchasable, depending on catalog configuration.

## Free items

A permanently free item may still require a customer to sign in and claim it. Claiming creates or restores a free license in the library. The customer should use `/library` to access the claim.

## Bundles

A bundle is a single purchase and a single bundle license. The bundle page shows included assets and a bundle price calculated from the contained assets and available bundle discount. Bundle contents can change; the README lists when assets can be unavailable temporarily.

A bundle purchase:

1. Requires an item or bundle checkout flow.
2. Creates a bundle license after payment verification.
3. Generates one password-protected archive for the bundle download.
4. May allow individual asset downloads after the full bundle has been downloaded at least once.

Individual bundle assets do not create separate refund rights or separate licenses.

## Stock and sales

An item or bundle can be affected by:

- Item-level sale configuration.
- Group sales covering all or selected items.
- Subscription sales.
- Seasonal event banners or effects.
- Bundle discounts.

The server rechecks the final price during checkout. A later sale or price change does not alter an already paid purchase.

## Stock alerts

Where enabled, customers can subscribe to back-in-stock notifications. This requires a Discord identifier or account state according to the live implementation. Milo should not promise notification delivery if the feature or subscription is unavailable.

## Troubleshooting

- If an item has no purchase button, it may be subscription-only or unavailable.
- If a paid file is missing, open `/library` rather than restarting checkout.
- If a bundle has fewer files than expected, the README or page may explain temporarily unavailable assets.
- If a link is invalid or an item was removed, open `/help-center` with the item name or ID.

## Free items, stock, versions and categories in detail

### Free items

* **Claim asset** adds the item to your Library (sign-in required). Claiming twice is harmless.
* **Permanently free** items ship as the **original zip: no watermark, no password**. A paid item that is only free **during a 0-price sale** keeps its protection (password + per-user watermark). Either way a license (the free claim) is required first; claim before you can download.
* **Free can end.** If an item is only free because of a time-limited sale price of 0, the free claim is locked when the sale ends:
  *"You can no longer download this asset from your free claim. The free period has ended, so you need to buy it to regain access or get the latest version."* Exception: if an **active subscription covers the item**, the free claim is converted into a subscription license and stays downloadable.
* If you later **buy** a free-claimed item, your free claim is **upgraded in place** (one license, one fingerprint, one Library entry; badge reads "Paid (was free)").
* Free (or 100%-off) does **not** unlock subscription-only or not-yet-released items; those come through a plan.
* Some free items are **delivered through the Discord server**: the item page says so, and some of them can also be downloaded from the website for server members.

### Paid items

* Need a completed purchase and claim.
* Delivered as **password-protected AES-256 zips**, fingerprinted per license (`library/downloads.md`).
* Some items offer several **purchase options** (variants, for example different packs). Pick one before **Pay with Card**; the chosen option is recorded on the license.

### Subscription-only and early-release items

* **Subscription only**: available only through a plan that includes it.
* **Public release date**: before it, only plans with **early access** can download it.
* Free items and **slot-limited** items can never be part of a plan.

### Stock

* **Out of stock** = the file is currently unavailable; buy buttons are disabled and a download request returns "temporarily unavailable". **Notify me** queues a Discord DM (with a one-click unsubscribe) for when it returns.
* **Slot-limited** items are limited runs with a fixed number of licenses; when exhausted the server reports out of slots (`OS001`).
* Stock status is cached briefly in the browser (about 10 minutes on item pages, about 1 hour on the store page), so a just-restocked item may take a moment to show.

### Versions

Each item can have versions (`v1.2.0` style) with changelogs. Newest first by release date. The Library shows "update available" when you downloaded an older version.
Buyers can receive an "Asset updated" message. See `library/versions-and-updates.md`.

### Extra download

A redeem code or license can carry an **additional zip** ("Extra download added" message). It appears on the license's card; the link behind it is kept private on the server.

### Categories

Items carry one or more categories: **VFX, UI, Meshes, Animations, Verse scripts, Devices, Textures & materials, Audio, Maps & builds, Tools, Other**. Plans can include items by category; search and filters use them.

### Where to see exact formats

Do not guess file formats; read the item's **Specification** box, or call `GET /v1/items/<id>` (`specifications.formats`).

## Related documents

- [Asset delivery](asset-delivery.md)
- [Pricing](pricing.md)
- [Subscriptions](subscriptions.md)
- [Licensing](../legal/licensing.md)
