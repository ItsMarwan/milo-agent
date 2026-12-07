# Subscriptions

## Status and live data

Subscription plans are not hardcoded in the repository. Names, descriptions, tagline, perks, currency, monthly price, yearly price, included assets, download limits and discount rates are configured in Supabase and returned by `/api/subscriptions/plans`.

Because of this, Milo must not state an exact live plan name or price unless it has been confirmed from the live `/subscribe` page or live API. Static source documentation mentions plan families such as “Exclusive,” “Store Pass,” and “Full Access,” but these are not a guarantee of the live database configuration.

## Accessing subscriptions

Open `/subscribe` when subscriptions are enabled. Customers can:

- Choose a month or year where that interval is sold.
- Create a direct payment reference.
- Connect a linked Buy Me a Coffee or Patreon membership.
- Gift a plan.
- Switch an existing plan.

## What a plan can include

A plan may unlock assets through rules such as:

- All assets.
- Selected categories.
- Recently published assets.
- Explicit item IDs.
- Explicit plan/item ties.
- No asset rule.

An item page or live plan display should confirm inclusion. Milo should not assume every plan has the same assets.

## Billing intervals

The confirmed rules support monthly and yearly plan intervals. Some plans may not offer both.

Nothing renews automatically on this site for a directly purchased period. A Buy Me a Coffee or Patreon membership follows the external platform’s renewal behavior and updates the corresponding site subscription.

## Download pace

A plan can limit:

- New assets in a two-week period.
- Downloads per day.
- Cooldown between downloading the same asset again.
- Monthly or plan-period download totals.

Rules vary by plan. The library’s Subscription tab shows remaining allowance and refill timing where available.

### What counts

- First-time download of a new asset can consume allowance.
- Downloading an asset already taken does not consume the normal new-download allowance.
- Daily and two-week limits may reset according to the plan configuration.
- Unused allowance does not roll over.

## Subscription rights

While subscribed, included assets can be used like purchased assets for commercial UEFN / Fortnite projects, subject to license terms.

After the period ends:

- Projects started while subscribed retain the assets for the uses allowed in the License Terms.
- Existing downloaded files may remain available for continuing those projects.
- Starting a new project with subscription assets, downloading new assets or downloading new versions requires a new active period or a permanent purchase.
- Assets purchased outright keep their permanent license if valid and not revoked.

## Plan changes

- Renewing the same plan early adds time on top of the current end date.
- Switching plans takes effect immediately.
- Unused time paid directly for the old plan can reduce the price of the new plan.
- Switching down can remove access to assets exclusive to the old plan.
- Membership-linked changes depend on the external provider and the plan mappings configured in the database.

## Gifts

A customer can gift a subscription month or year. The recipient receives time after claiming the gift link. Claiming a different plan switches that account immediately. Cancelling an unclaimed paid gift can add the time to the sender instead.

## Refunds

A subscription payment may be refundable within 14 days if no subscription asset was downloaded during that paid period. A refund removes the paid time. Patreon memberships and pledges are not refundable under the published policy.

See [Refunds](../billing/refunds.md).

## Troubleshooting

- Check `/account` for the plan end date.
- Card payments normally unlock after payment confirmation.
- Membership plan access requires connecting Patreon or Buy Me a Coffee.
- If a plan is missing after a payment, use the payment lookup or open a payment ticket.
- Do not pay twice before checking pending payments.

## Plan settings, allowance and expiry in detail

### Plans

Plans are configured by the owner in the admin dashboard (the project README names **Exclusive**, **Store Pass** and **Full Access**).
**Plan names, prices, perks, included assets and download allowances are live data**: check `/subscribe` or `GET /v1/plans`.

A plan has:

* **Prices**: monthly and/or yearly, in one currency (default EUR). Yearly is usually cheaper than 12 months ("save X%").
* **Included assets**, decided by a rule: **all** items, items in listed **categories**, items **released in the last N days**, or **none**; plus per-plan include/exclude lists, and per-item ties set on the item page (an item tied to plans belongs to exactly those plans).
* **Early access**: subscribers can download items before their public release date.
* **Download controls**: a **new-assets allowance per 2 weeks**, an optional **daily download limit** (UTC), and a **per-asset cooldown** (default 10 minutes before re-downloading the same asset).
* **Discord role** given to subscribers (and removed when it ends).
* **Subscriber discount**: % off buying assets outright (0-90%).
* **Membership mapping**: Buy Me a Coffee levels / Patreon tiers that unlock the plan.

Items that can **never** be in a plan: free items and slot-limited items.

### How it works

* You pay once for **one month or one year**. While active, every included asset is in **Library > Subscription** with the same rights as a bought asset (commercial use included).
* **Nothing renews automatically.** When the paid time ends the plan simply ends. Buy another period to continue. A Buy Me a Coffee / Patreon **membership** renews or not under that platform's terms and your subscription follows it.
* Access starts when payment is verified and ends at the end of the paid period with **no grace period**. A reminder is sent about **3 days before the end** (email/Discord), and an "ended" notice after.
* You can hold **one plan at a time**.

### Download pace (the "2-week allowance")

* A limit on how many **new** assets you can download every **2 weeks**, counted from the day your subscription period started (days 1-14, 15-28, ...). **Monthly and yearly plans both refill every 2 weeks.**
* It is a pace, not a cap on what you can get: keep your plan and you can take every included asset over time.
* An asset only counts the **first time** you download it. **Re-downloading an asset you already took is always free**, any time.
* Unused downloads **do not carry over**.
* Library > Subscription shows how many are left and the **refill date**.
* If you use them all you can send a **refill request** with a reason (one open request at a time; the owner approves with a number of extra downloads or denies it). Not available if the plan has no limit or you still have downloads left.
* Messages you may see: *"You've taken all N new assets for these 2 weeks. More unlock on <date>."* and *"You've used all N subscription downloads for today. More unlock at 00:00 UTC."* and *"You downloaded this recently. You can download it again in N minutes."*

### Paying for a plan

* Through the same reference-code (Direct Payment) checkout on Buy Me a Coffee: pick the plan and **monthly/yearly**, **Pay with Card**, pay the **Total due** (10% tax added).
* Or link a Buy Me a Coffee / Patreon membership under **Account > Linked accounts**; the matching plan unlocks and stays in sync.
* Subscription periods can be reduced by sales (a campaign can apply to items, subscriptions or both).
* Plans and wallet need a **full** sign-in (not Quick login).
* "Paid but my plan didn't unlock": card payments unlock when Buy Me a Coffee confirms (usually within a minute); check **Account > Billing** for plan and end date; then **Redeem > Look up a payment** with your transaction ID, or open a **payment ticket**.
* "I paid with the wrong account": **don't pay again**; open a payment ticket from the account that should have the plan with the payment code/transaction ID and the other account.

### Renewing, switching and stacking

* **Same plan, early renewal**: the new period is added **on top** of the current end date. You lose no days.
* **Different plan**: takes effect **immediately** and ends the previous one. The **unused paid days** of your current plan (if paid directly) may be taken off the new plan's price.

### When your plan ends

**Keep:** projects you **started while subscribed** keep their assets forever (published or in progress). You can keep islands live, keep earning, keep updating them (fix bugs, add content, rework maps, ship new versions), keep the files you already downloaded as backups or to continue those projects, and deliver client work you started while subscribed.

**Stops:** downloading subscription assets from the site again (including new versions), **starting new projects or islands** with them, and taking assets you never downloaded.

**Resubscribe** and everything opens again. Assets you **bought** are permanent (as long as you follow the terms), with or without a plan. An asset you bought using the **subscriber discount** is a normal purchase: the permanent license stays yours.

### Statuses and sources

* **Active** = not cancelled and the paid period has not ended (computed, never stored).
* Sources: **Direct payment**, **Buy Me a Coffee membership**, **Patreon**, **Granted by admin**.
* API: `GET /v1/subscription` returns `renewsAutomatically: false` always.

## Related documents

- [Pricing](pricing.md)
- [Subscription management](../billing/subscription-management.md)
- [Cancellations](../billing/cancellations.md)
- [Asset delivery](asset-delivery.md)
