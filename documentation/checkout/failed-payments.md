# Failed and Partially Completed Payments

## Common states

- Payment not yet confirmed by the provider.
- Underpayment or partial Direct Payment.
- Overpayment or unexpected extra amount.
- Payment sent without the required payment code.
- Payment linked to the wrong account or email.
- Duplicate payment code or duplicate transaction submission.
- Expired payment code.
- Patron membership claim not mapped to a plan.
- Provider outage or delayed webhook.

## Partial payments

A Direct Payment code can track partial payments. It remains pending until the amount due is reached. Milo should advise customers not to pay again until they check the remaining amount in Account Billing.

If the code expires while only partially paid:

1. The code becomes expired and cannot be revived.
2. Reserved wallet credit is returned to the wallet.
3. Buy Me a Coffee money already matched to the code is added back as wallet/store credit.
4. No item, bundle or subscription is granted.
5. The customer must create a fresh code if they still want the purchase.

This is not a cash refund. Milo must not promise the original card or payment provider will return the money.

See [Payment lifecycle](payment-lifecycle.md).

## Expired code recovery

Do not pay against an expired code. Create a fresh code if the live checkout allows it. If external money was already sent against the expired code, it may be in the wallet as store credit or require support review.

## Cancelled code after partial payment

A cancelled code does not become fulfilled. Matched external payments and reserved wallet credit are handled through wallet/store-credit recovery according to the lifecycle. A wallet top-up code that already received payment cannot be cancelled through the normal user route.

## Overpayments

For noticeably more than the requested amount, the customer may be offered:

- Keep the extra as a one-off tip/support.
- Add the extra to wallet credit.

The exact decision can require action in the pending-overpayment flow. Milo should not promise an automatic refund of an overpayment.

## Expired codes

Direct Payment codes expire after two hours. A code after expiration should be replaced. Wallet funds assigned to it can return to the wallet.

## Wrong account or wrong code

Do not create another purchase. Open a payment ticket from the account that should receive the license and provide:

- Transaction or membership ID.
- Payment code if present.
- Email used to pay or claim.
- Screenshot of receipt.
- The incorrect account or item, if relevant.

A manual transfer may be possible but is not guaranteed or immediate.

## Duplicate payment

Do not submit the same transaction repeatedly. Ask support to reconcile it. A duplicate may indicate the account already fulfilled the purchase or be an actual provider duplicate requiring review.

## Failed card or decline

Card-specific decline reasons come from Buy Me a Coffee and the customer’s bank or payment provider. Milo should advise the customer to verify the card, amount and provider message rather than retry indefinitely.

## Patreon

Patreon payments are subject to Patreon’s own payment status. Manual claims can remain pending until approval or membership mapping succeeds.

## Support escalation

Escalate when:

- The account has been charged and no license appears.
- The payment code is recognized but incomplete.
- A Patreon membership is linked incorrectly.
- A wallet top-up was charged but not credited.
- The transaction may involve another account.

## Troubleshooting order and symptom table

### Decision tree: "I paid but it's not unlocked"

1. **Which route did they use?**
   * **Pay with Card (payment code):** open the receipt (**Account > Billing** / **Orders**), click **Already paid? Check now**. Receipts can take about a minute.
     Check: was the **exact 8-digit code** in the **message field**? Is the code **still valid** (2 hours)? Did the amount reach **Total due** (tax included)? See **Paid so far**.
   * **Buy Me a Coffee instant:** claim with the full `pi_...` transaction ID (not an order number or email).
   * **Patreon:** approvals are manual; check status under **Redeem**. Not instant.
2. **Right account?** Same Discord account that paid? If it paid before an account existed, use **Redeem**. Empty Library after sign-in? Check you are on the same account.
3. **Still nothing after a few minutes?** Open a **Payment issue** ticket (Help Center) with: payment code, the email used to pay, transaction ID, and a screenshot of the Buy Me a Coffee receipt. Or message **itsmarwan** on Discord.

### Specific symptoms

| Symptom | Answer |
| --- | --- |
| "Transaction not found" | Use the **full** `pi_...` ID from the Buy Me a Coffee receipt email. Order numbers, emails or shortened IDs won't match. |
| I only paid part of the price | Nothing lost. Payments add up on the same code; send the rest with the same code before it expires. |
| My payment code expired | Valid **2 hours**. Click **Pay with Card** again for a fresh code. **Don't pay against the old code.** Money already matched to an expired code is returned as **wallet store credit** (not a cash refund); a payment that arrives after expiry is ignored, so message Marwan with the receipt. |
| I forgot the code in the message | Can't be matched automatically. Message Marwan with the receipt. |
| I paid with the wrong account | **Don't pay again.** Open a payment ticket **from the account that should get it**, with the payment code/transaction ID and the other account. It can be moved by hand. |
| Subscription didn't unlock | Check **Account > Billing** for plan and end date; **Redeem > Look up a payment**; then a payment ticket. |
| Buy buttons are disabled | The item is out of stock. Use **Notify me**. |
| Receipt says **Failed** | The receipt states the reason (e.g. code expired, amount mismatch). Follow it. |
| Receipt says **In progress** | Still being checked, or in manual review (Patreon always). |
| I overpaid | You'll be asked to add the difference to your wallet or leave a tip (if more than 1.00). |
| Duplicate/unauthorised charge | Contact Marwan first. **Do not file a chargeback** for something you received; see `billing/refunds.md`. |

### What to put in a payment ticket

Discord username or account email, item name, **payment code or transaction ID**, **screenshot** of the receipt/error. Replies appear in the Help Center; you can choose email or Discord for the heads-up.

### Server-side notes (for the agent's understanding)

* Payment matching is done by a webhook from Buy Me a Coffee that scans the message for a standalone 8-digit number; no code in the note = no auto-match.
* When Buy Me a Coffee reports a **refund** (`extra_purchase.refunded`, `membership.refunded`, `donation.refunded`), the site marks every license tied to that transaction as **`refunded`**, **wipes its zip password**, deletes not-yet-used download tokens, and blocks claiming a purchase that was refunded before it was ever claimed. A refunded license can't be downloaded or re-linked.
* Per the Terms, a wallet top-up that is refunded or charged back is removed from the wallet.

## Related documents

- [Payment confirmation](payment-confirmation.md)
- [Wallet](wallet.md)
- [Contact](../support/contact.md)
