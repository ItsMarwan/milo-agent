# Checkout Overview

## Supported purchase flows

The implementation supports several confirmed checkout routes:

- Standalone item checkout.
- Cart checkout for multiple items.
- Bundle checkout.
- Subscription checkout.
- Free item claim.
- Buy Me a Coffee instant purchase.
- Buy Me a Coffee Direct Payment reference code.
- Patreon manual claim or linked membership.
- Gift checkout.
- Wallet-funded direct payment.

See [Payment methods](payment-methods.md).

## Requirements

A customer generally needs:

- A live item, bundle or plan that is available for purchase.
- A valid account for account-bound licenses.
- A payment or membership identifier for manual claims.
- The exact amount and currency shown in the checkout reference.
- Correct use of the 8-digit support code for Direct Payment where applicable.

The customer’s own account should receive the license. Milo should warn customers not to use another person’s payment or transaction ID.

## Cart and mixed currency

A browser cart can contain mixed currencies. The cart groups totals by currency and explains that converted display values are not checkout charges. A separate payment code or checkout process may be required when currencies differ.

## Confirmation

Payment is not considered verified only because a receipt was opened. Confirmation may come from:

- A Buy Me a Coffee webhook.
- A manually submitted transaction or support code.
- Patreon claim or membership synchronization.
- Wallet credit applied to a direct payment.

See [Payment confirmation](payment-confirmation.md).

## Failure or delay

- A code can expire before payment.
- Part of the amount can arrive before the balance is complete.
- A payment can be sent against the wrong account or code.
- A provider webhook can be delayed.
- A customer can create a duplicate payment code.

See [Failed payments](failed-payments.md).

## Consent, routes, cart and receipt stamps

### Before you pay

* **Sign in.** Quick login works for buying and claiming licenses.
* **Consent.** Checkout asks you to agree to the Terms, Privacy Policy, License and Refund policy (**legal version `2026-12-01`**). When those pages change in a material way, checkout asks again and records the new version. Subscriptions have their own consent record.
* Some forms use a **human check** (Cloudflare Turnstile; if it cannot load, the site falls back to its own small proof-of-work/puzzle check that involves no third party).
* If the item is **out of stock** or **slot-limited and full**, buying is blocked.

### Routes

| Route | Button | Unlocks | Detail |
| --- | --- | --- | --- |
| Direct Payment (card via Buy Me a Coffee) | **Pay with Card** | Automatically, about a minute after the payment arrives | `direct-payment-codes.md` |
| Buy Me a Coffee transaction claim | **Other ways to pay** > **Pay on BMC** then **I already paid** | Instantly on claim | `payment-methods.md` |
| Patreon | **Pay on Patreon** then **I already paid** | After the owner approves by hand | `payment-methods.md` |
| Wallet | **Use wallet** on a Direct Payment receipt | Reduces what you owe; fully covered orders complete | `wallet.md` |
| Redeem / license key / gift | **Redeem** | Instantly | `redeem-and-claim.md` |

### Cart

**Add to cart** on each item > open the cart > **Review & checkout** > **Continue to payment**. **One code and one payment** cover the whole cart.
Items priced in **different currencies get separate codes**. A bundle in the cart gets a bundle code.

### The receipt

The receipt lists item(s), how you pay, price, tax, **Total due**, **Paid so far**, the **payment code**, and carries a **stamp**:

| Stamp | Meaning |
| --- | --- |
| **Success** | Payment matched, license active in your Library. |
| **In your library** | You already own it. |
| **In progress** | Still being checked, or waiting for manual review (Patreon always is). |
| **Failed** | Could not be matched; the receipt says why. |

Open past receipts from **Account > Orders** (order details show Subtotal, Tax, Paid with wallet, Paid via payment, Overpaid, Total, payment method, payment code, payment reference, ordered/paid timestamps, Order ID). A **Watch how to pay** video may appear on receipts.

### Instant purchases

Items with a Buy Me a Coffee instant route can be claimed immediately with the `pi_...` transaction ID. If you sign in with several pending instant purchases, up to **10** pending ones are processed per sign-in.

### Notifications after payment

On success you can receive an **email receipt** and/or a **Discord DM** (controlled in **Account > Settings > Notifications**). Partial-payment emails are sent when only part of the total has arrived.

### Keep your receipt

If anything goes wrong, send Marwan the receipt (payment code, transaction ID, email used, screenshot).

## Related documents

- [Checkout process](checkout-process.md)
- [Payment methods](payment-methods.md)
- [Wallet](wallet.md)
- [Payment confirmation](payment-confirmation.md)
