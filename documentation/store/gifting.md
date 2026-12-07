# Gifting Assets and Subscriptions

## Official gift pages

- Start a gift: `https://store.itsmarwan.xyz/gift`
- Claim a gift: `https://store.itsmarwan.xyz/gift/<gift-code>`
- Redeem code lookup: `https://store.itsmarwan.xyz/redeem`

## Gift types

The implementation supports:

1. **Item gifts** — transfer one purchased license.
2. **Subscription gifts** — add one month or one year of a live subscription plan.

## Item gift creation

Item gifts are only created for a trackable **Direct Payment reference-code purchase**. BMC, Patreon or other channels are not covered by the standalone gift creation route because the implementation cannot trace all of them to this same gift record.

Creation workflow:

1. Customer signs in with a full account session.
2. Customer chooses an item and selects the gift option.
3. A support/payment code is created with gift intent.
4. The customer pays and the payment is fulfilled.
5. The license is marked gifted from the start and is not placed in the buyer’s library.
6. The system creates a 24-character gift code and public gift link.

If gift-row creation fails after the license exists, the system may fall back to keeping the item in the buyer’s own library rather than losing it.

## Recipient lock

A gift can be:

- **Open** — any signed-in eligible account can claim it.
- **Locked to Discord ID** — the recipient must match the linked Discord identity.
- **Locked to account UUID** — the recipient must match the exact account identifier.

A gift cannot be sent to the sender themselves. The sender also cannot claim their own gift.

If a recipient lock is unknown or the bot cannot resolve its name, the page may show only the raw Discord ID or account UUID rather than guessing a name.

## Claiming an item gift

1. Sign in with a full account session. Discord-DM quick login is not allowed for gift actions.
2. Open `https://store.itsmarwan.xyz/gift/<gift-code>`.
3. Confirm the item, sender and recipient lock.
4. Claim the gift.

On successful claim:

- The gift is marked claimed.
- The license moves to the recipient account.
- The recipient library receives the item.
- The recipient may replace a free claim or subscription copy of the same item.
- The notification flow confirms the granted license.

## Item gift conflicts

- If the recipient already owns the item permanently, claiming is blocked.
- If the recipient only has it by free claim or subscription, that license may be removed and carried over where possible.
- If the gift sender is banned, the gift is disabled.
- If the item license was already revoked or un-gifted, redemption fails and the gift is returned to pending for manual follow-up.
- If the recipient is not assigned, the claim is denied.
- If the gift was already claimed or cancelled, it cannot be claimed again.

## Subscription gift creation

Subscription gifts can be created from the Plans/Gift flow or by an administrator.

The gift stores:

- The live plan ID.
- Month or year interval.
- Amount and currency.
- Optional source payment code for paid gifts.

Because plan names and prices are database-managed, Milo must read the live `/subscribe` page and must not quote a historical or sample price.

## Claiming a subscription gift

A claimed subscription gift:

- Adds the month or year to the recipient's account.
- Uses the recipient's current plan relationship.
- Can switch the recipient to the gifted plan immediately.
- Adds time to the recipient according to the subscription period rules.
- Uses the original payment reference for paid gifts so refund or revoke handling can remove it.

If the plan no longer exists, the claim stops and directs the customer to support.

## Cancelling a gift

A sender can cancel a gift only while it is pending.

### Unclaimed item gift

- The gift becomes cancelled.
- The pending license is returned to the sender by clearing the gift hold.

### Claimed item gift

- It cannot be cancelled through the normal pending-gift cancellation route.
- Claimed gifts require refund or support handling.

### Unclaimed paid subscription gift

- The gift is cancelled.
- The gifted period is moved back to the sender’s own subscription using the original payment reference.

### Unclaimed admin subscription gift

- The gift is cancelled.
- It is a free/admin gift and ends without an additional paid-period grant.

### Claimed subscription gift

- It cannot normally be cancelled as a pending gift.
- Refunding or changing the source payment can remove the gifted period through the subscription refund logic.

## Gift refund effects

- An item gift paid through the direct-payment flow can be governed by the normal purchase refund policy only while the qualifying conditions exist.
- Refunding a claimed gift can remove or revoke the recipient license.
- Refunding a claimed subscription gift removes its gifted time.
- Refunding an unclaimed gift cancels the link and may return or remove paid time.
- Patreon gift purchases are not refundable under the published storefront policy.

Milo must not promise a refund simply because a gift was not opened.

## Common gift errors

- “You can't redeem a gift you sent yourself.”
- “This gift is locked to a different recipient.”
- “This gift has already been claimed.”
- “This gift was cancelled.”
- “Sender account is banned.”
- “This plan no longer exists.”
- “You already own this item.”

## Gift creation routes and recipient rules

### Two ways to gift

1. **Pay for a gift directly.** On an item or plan, choose the gift option (`/gift`): pick who can claim it, pay with a **payment code** (same Buy Me a Coffee flow as any purchase), then send the **gift link**. Nothing lands in your own Library.
2. **Turn an existing license into a gift** from **Account > Gifts**: only an **active** license that was bought with a **direct-payment payment code** can be gifted ("so the purchase can be tracked"), and only if it isn't already tied to a pending gift.

### Who can claim

* **Anyone with the link**: the first signed-in person to open it claims it.
* **One specific person**: identified by **Discord ID** (17-20 digits; in Discord enable Developer Mode, right-click the name, **Copy User ID**) or **Account ID** (a UUID the recipient copies from their profile). Only that account can claim.
* The claim page can show who the gift is for (name resolved when possible) before revealing it.

### Rules

* You can't gift to **yourself**, and a **banned** account can't receive gifts.
* You can **change who can claim it, or cancel it, any time before it's claimed**.
* The gift code is **24 hex characters**; if the link isn't clickable, paste the code into the **License key or gift code** field on **Redeem**.
* Recipient errors: already claimed; cancelled by sender; locked to a different recipient; **already owns the item** (check the Library); can't redeem own gift; disabled because the **sender's account is banned**.
* If the recipient already has the item as a **free claim**, the gift upgrades it where possible; otherwise they are told to contact support.

## Related documents

- [Redeeming codes](../account/redeem.md)
- [Subscription management](../billing/subscription-management.md)
- [Refunds](../billing/refunds.md)
- [Authentication](../account/authentication.md)
