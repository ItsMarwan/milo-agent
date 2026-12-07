# Public API

**Base URL:** `https://api.itsmarwan.xyz/v1` (docs page: `store.itsmarwan.xyz/account/api`). The API is an optional extra the owner can **switch on/off** (disabled = `404 not_found`). Plan endpoints also return `404 subscriptions_disabled` when subscriptions are off.

## Authentication

* **Public endpoints**: no token or header.
* **Account endpoints** need **both** headers: `X-Discord-Id: <your Discord ID>` and `X-Api-Token: vkt_...`.
* Token: generated while signed in (**full sign-in**, linked Discord ID) under **Account > Settings > Developer API**, or on the docs page. Format `vkt_` + 32 chars. Valid **5 minutes**, **one active token per account** (new replaces old), bound to your Discord ID, stored only as a **SHA-256 hash**. Revoke any time. Everything done with it counts as done by you.
* All bad-credential cases (unknown, expired, revoked, wrong Discord ID) return the **same** `401 invalid_token`.

## Endpoints

| Method / path | Auth | Returns |
| --- | --- | --- |
| `GET /v1/assets?q=&limit=20&offset=0` | none | Search listed assets. `limit` max 50; `q` max 100 chars; offset max 10,000. `?all=true` returns the whole catalog (tighter limits). Item: `id,title,description,url,thumbnail,categories,price,currency,free,sale{price,percentOff},outOfStock,createdAt`. |
| `GET /v1/items/{id}` | none | Full item: description, gallery, categories, featured/new/free/outOfStock, price + sale details, specifications (formats, size, notes, instructions, includedAssets), review stats, subscriptionOnly, publicReleaseAt, includedInPlans. |
| `GET /v1/items/{id}/reviews?limit=10&offset=0` | none | Approved reviews (max 50 per page), sorted by helpful count then date: rating, title, body, helpfulCount, createdAt. |
| `GET /v1/bundles?q=&featured=true&limit=&offset=` | none | Bundle list with regular/discounted price, savings, percentOff, discount, assetCount, cardOnly. |
| `GET /v1/bundles/{id}` | none | Bundle detail with included assets and pricing breakdown. |
| `GET /v1/plans` | none | Active plans: price (sale applied, before tax), regularPrice, yearlySavingPercent, sale, earlyAccess, assetCount, perks. |
| `GET /v1/me` | token | Whose token it is, seconds left, `features.subscriptions`. |
| `GET /v1/library[?updates=true]` | token | Owned (non-subscription, non-gifted) assets: type free/granted/paid, status, acquiredAt, version{latest,lastDownloaded,updateAvailable}. **No passwords, links or payment details.** |
| `GET /v1/subscription` | token | Plan, active, source, startedAt, endsAt, daysLeft, `renewsAutomatically:false`, renewUrl. `subscription:null` if never subscribed. |
| `GET /v1/subscription/assets` | token | Every asset in your plan and whether unlocked (`lockedReason`: `subscription_ended` / `not_released`), owned, upcoming. |
| `POST /v1/redeem` | token | Body (max 2,048 bytes), exactly one of `{"code":"..."}` or `{"transactionId":"pi_...","itemId":"...","variantKey":"optional"}`. Same rules as redeeming on the site. |

Downloads are **never** served through the API; they stay on the website (watermarked per license).

## Caching
Public responses are CDN-cacheable (30-300 s); account responses are `no-store`.

## Terms of use (Terms section 11)
Asset search is public: don't mirror/resell/republish the catalog or load the site. Only redeem **your own** codes/transactions. No guessing or brute-forcing, no rate-limit evasion (e.g. rotating IPs), no probing for vulnerabilities. The owner may revoke tokens and suspend API access or the account.

## Discord bot
The store has a Discord bot using these endpoints (slash commands, embeds mirroring the site's Discord messages). Account endpoints need the user's token.
