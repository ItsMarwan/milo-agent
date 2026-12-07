# Cancellations

## Direct purchases

A direct payment code can be cancelled from Account Billing or support flows before fulfillment. Cancelling it should stop an unpaid code and return reserved wallet funds if that code used wallet credit.

## Subscription periods

Direct monthly or yearly periods do not renew. When the period ends, access ends without an additional cancellation step on this site.

External memberships:

- Cancel through Buy Me a Coffee or Patreon on the respective platform.
- The membership status must be synchronized before access changes.
- The Refund Policy does not allow Patreon purchases to be refunded.

## Plan switching

Switching to another plan is not the same as cancelling an account. It replaces or changes the active plan immediately. Asset access for the old plan may end when the switch is processed.

## Subscription gifts

- An unclaimed gift can be cancelled.
- Canceling a paid, unclaimed gift can add the gifted period to the sender’s own subscription.
- Cancelling a claimed gift or refunding it can remove gifted time from the recipient.

## Bundles and asset licenses

Cancelling an unpaid checkout prevents fulfillment. Cancelling or refunding a paid license can revoke the license according to the Refund and chargeback policy.

## Wallet and overpayment

If a payment code is cancelled before payment, applied wallet funds return to the wallet. Wallet funds already used in a completed purchase do not become a cash refund automatically.

## How to ask for cancellation help

Use `/account` first. For a payment already sent or a gift already claimed, use `/help-center` and identify:

- Payment code or transaction ID.
- Gift code, if relevant.
- Plan name and current end date.
- Whether the payment remains unpaid or partial.

## Cancelling each kind of thing

### Subscriptions on the site: nothing to cancel

**Nothing renews automatically on the site.** A subscription period ends on its end date unless you buy another one. There is no recurring charge from the site, so there is nothing to cancel and **no renewal refund** to ask for. Access ends at the end of the paid period with no grace period.

* Want your money back instead? See the **14-day / nothing downloaded** rule in `billing/refunds.md`.
* To stop being reminded, simply don't renew; reminders are sent ~3 days before the end.

### Buy Me a Coffee or Patreon memberships

These renew under **that platform's** rules. To stop billing, **cancel the membership on Buy Me a Coffee or Patreon**.
On the site, **Account > Linked accounts**:

* **Disconnect Patreon** / **Unlink** a Buy Me a Coffee membership removes the link. **Time you already have stays until its end date.**
* Memberships keep your plan in sync while they run; when the membership lapses, your plan follows.

### Payment codes

* A pending code can be **cancelled** by you in **Account > Billing** (useful before sending money). The code becomes expired; **wallet funds reserved on it go back to your wallet**; money already matched to it is handled as wallet store credit and may need support review (never a cash refund, and the item is not granted).
* A **top-up code that already received a payment cannot be cancelled**: contact support.
* Codes also **expire on their own after 2 hours**.

### Gifts

You can **cancel a gift any time before it is claimed** (Account > Gifts). For a **gifted subscription**, the paid time is **added to your own subscription**. A claimed gift can't be cancelled by the sender (except via refund rules where applicable).

### Orders

There is no "cancel order" for a completed purchase; the refund rules apply (`billing/refunds.md`).

### Pending claims

Claims waiting for manual review (Patreon, payment-email) can't be edited; open a ticket if you made a mistake.

### API tokens

Temporary tokens expire after **5 minutes**; you can **revoke** one any time in **Account > Settings > Developer API** (making a new token also replaces the old one).

### Notifications

Turn **Email** and **Discord DM** notifications off in **Account > Settings > Notifications**. (Important notices like login codes still need Discord DMs to work.)

### Closing your account / deleting data

You can stop using the site any time, and **close your account by contacting Marwan on Discord** (Terms section 20). To delete your data, make a privacy request on Discord (**itsmarwan**); he replies **within one month** (GDPR). Some records may be kept where law requires or to pursue remedies for violations. Reviews stay public until you ask for removal.

## Related documents

- [Subscription management](subscription-management.md)
- [Refunds](refunds.md)
- [Wallet](../checkout/wallet.md)
