# Direct Payment codes

The "Pay with Card" route is a **reference-code system on top of Buy Me a Coffee**.

## How matching works

1. The site creates a **payment code**: exactly **8 digits** (for example `01023485`, zero-padded), tied to your account, the item(s) and an **amount snapshot** (price at that moment, after sale/voucher, plus tax).
2. You pay on Buy Me a Coffee and put the code in the **message** (tick **private**). The Buy Me a Coffee webhook sends the payment to the server, which scans the note for a **standalone 8-digit number** (it will not match digits inside a longer number, e.g. a phone number).
3. When the total paid on the code reaches the amount, the license is issued, a receipt is sent, and the stamp turns **Success**.

Amount rules:

* **Enter the exact Total due** shown (tax included). The comparison is against the snapshotted amount in the item's native currency.
* **Tax = flat 10%** on the subtotal (after sale/voucher, before wallet). Top-up codes: **no tax**.
* Currency: matching is in the item's native currency (USD/EUR/GBP).

## Lifetime

* A code is valid for **2 hours**. After that it **expires** (so a forgotten code can't later auto-claim an item at an old price). It can never be revived.
* **If it expires while only partly paid:** nothing is granted, wallet credit reserved on it returns to the wallet, and **money already matched to the code is added back to your wallet as store credit** in the code's currency. This is store credit, **not a cash refund** to your card.
* **Don't pay against an expired code**: a donation arriving after expiry is ignored for the purchase (contact support with the receipt if it should be reconciled). Make a fresh code (click **Pay with Card** again).
* Codes pending can be **cancelled** by you (Account > Billing). Cancelling returns any wallet funds reserved against it. A **wallet top-up code that already received a payment cannot be cancelled** (contact support).

## Split (partial) payments

* You may pay in **several parts with the same code**. **Paid so far** shows the running total.
* A "partial payment" email can be sent. Send the rest **before the code expires**.

## Overpayment

* If you pay more than the total: when the overpayment is **more than 1.00** (in that currency), a prompt asks whether to **add the difference to your wallet** or **leave it as a tip/support**. Pending decisions are surfaced site-wide until you decide.
* **1.00 or less** is treated as a small tip and does not interrupt you.
* Wallet funds have no cash value (see `wallet.md`).

## Wallet funds on a code

* **Use wallet** on a receipt applies your wallet balance. Funds applied to a code can't be split across more than one code at a time (the balance is debited when applied, so there's nothing left for a second code).
* If the code expires unused or is cancelled, the funds **go back to your wallet**.

## Carts and bundles

One code covers a whole cart **in one currency**; different currencies = different codes. Bundles use a bundle code.

## Gift codes

A gift paid through a code turns the resulting license straight into a **gift** on fulfilment rather than adding it to your Library (see `store/gifting.md`).

## Subscription codes

A code can pay for a **subscription period** (plan + month/year) instead of an item. Same rules; tax applies.

## Common problems

| Problem | Fix |
| --- | --- |
| Paid but no unlock | `failed-payments.md` |
| Forgot the code in the message | The payment can't be matched automatically; message Marwan with the receipt. |
| Code expired | Make a new one; don't pay against the old one. |
| Paid less than total | Send the remainder with the same code before it expires. |
