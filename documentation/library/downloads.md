# Library and downloads

## Steps

1. **Library** in the menu: every license is a card; **active** means downloadable.
2. **Generate link**: a countdown starts; the link is valid **5 minutes**.
3. Copy the **Encrypted zip password** (eye icon reveals; copy icon copies without showing). It's created the first time you generate a link; before that the field shows a dash.
4. **Download now**: the browser saves a `.zip`. Open it per `extracting-zips.md`.

## Link rules

* **5 minutes, one download, same network** that generated it. Changing Wi-Fi, mobile data or toggling a VPN between generating and downloading invalidates it. Generate a fresh link.
* **5 link requests per minute per item**; beyond that: "Download throttled. Please wait."
* Each license has a unique password; paid downloads are **fingerprinted/watermarked** per buyer.
* Downloads are logged for abuse prevention; re-downloading later is fine.
* Quick login users need a **fresh Discord DM code for each download** (10 min, 3 tries).

## License states

* **active**: downloadable. **revoked** / **refunded**: not downloadable. **pending**: waiting (e.g. manual review).
* Message "asset zip wasn't found on the server": the file isn't uploaded yet (owner side). The button stays disabled; check back or ping Marwan.
* **Out of stock**: "temporarily unavailable for download."
* Free claim locked after the free period ended: buy to regain access (unless a subscription covers it).
* Subscription items: need an **active** plan that includes the item and, if unreleased, **early access**. Messages: "Your subscription has ended, so this download is locked. Renew it..." / "Your current subscription plan doesn't include this asset (or it isn't released for your plan yet)."
* Permanently free items download as the original zip (no password).

## Subscription tab

Shows included assets, how many **new** downloads are left this 2-week period and the refill date, per-asset cooldown (default 10 min), daily limit if the plan has one, and **refill request** if you ran out. See `store/subscriptions.md`.

## Bundles

Same flow; the build step can take over a minute; single-asset downloads unlock after the first full bundle download. See `store/bundles.md`.

## Extra download

A license may include an extra zip (shown on the card). It downloads the same way.

## Discord-delivered items

Some free assets are served from the Discord server ("This asset is downloaded from the Discord server, not from here" / "for members of the Discord server").

## Backend notes

Large files stream with resume support and retries; files live on Backblaze B2 (S3-compatible) with Supabase Storage as legacy fallback; the CDN host proxies images. None of this changes what users do.
