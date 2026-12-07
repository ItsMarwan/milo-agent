# Payment Methods

## Buy Me a Coffee

Buy Me a Coffee is used for:

- Instant purchases.
- Direct payment card/reference checkout.
- General support payment codes.
- Membership-linked subscriptions.
- Wallet top-ups.
- Refund and chargeback webhooks.

The checkout calls the card option “Pay with Card,” but it is processed by Buy Me a Coffee. The website does not collect or store card details.

## Direct Payment / reference code

A Direct Payment checkout generates an eight-digit support code and an exact amount.

The customer:

1. Pays on Buy Me a Coffee.
2. Includes the eight-digit code in the payment note or follows the exact displayed instructions.
3. Waits for webhook confirmation or uses the payment lookup.

The code can pay for items, bundles, subscriptions or wallet top-ups. Partial payments are tracked until the required amount is fulfilled.

## Patreon

Patreon is used for:

- Manual purchase claims.
- Pledged or membership-based subscription access.
- Patreon sign-in and account linking.

Patreon purchases and memberships follow Patreon’s own payment and renewal policies. The published storefront policy says Patreon purchases are not refundable.

## Wallet credit

The account wallet stores balances in separate currencies. It can be funded through:

- Wallet redemption codes.
- Direct-payment top-ups.
- Overpayment decisions.
- Other account adjustments or support handling.

Wallet funds have no cash value and are not transferable. They can only be spent on the storefront in the matching currency through “Use wallet” on a Direct Payment receipt.

See [Wallet](wallet.md).

## Gift payments

Customers can pay for item or subscription gifts. Gift redemption transfers the license or period after the recipient claims the gift link.

## Currency restrictions

The display currency switcher is not a separate payment account. The payment is based on the item or plan’s native currency or the live Direct Payment amount. A fixed-value voucher must match the checkout currency.

## Unsupported or unverified methods

No source-confirmed customer-facing method should be added beyond the methods above. A PayPal label appears in internal purchase-channel types, but Milo should not present PayPal as available unless the live checkout explicitly shows it.

## Step by step for each route

### 1. Pay with Card (Direct Payment, automatic)

You pay through the creator's **Buy Me a Coffee support page** with a **payment code** so the payment is matched to your account.
Full mechanics in `direct-payment-codes.md`.

| | |
| --- | --- |
| Unlocks | Automatically, ~1 minute after the payment arrives |
| You need | The **8-digit payment code** on your receipt |
| Code valid | **2 hours** |

Steps:

1. Sign in, open the item (pick a **Purchase option** if offered).
2. **Pay with Card** > check order > **Continue to payment**. Receipt shows the 8-digit code.
3. **Copy code & pay** (copies the code and opens Buy Me a Coffee).
4. On Buy Me a Coffee: enter the amount shown as **Total due** (tax included), **paste the code in the message field**, tick **Make this message private**.
5. Send. Back on the receipt, it unlocks once **Paid so far** reaches the total. **Already paid? Check now** forces a check.

### 2. Buy Me a Coffee (instant claim)

| | |
| --- | --- |
| Unlocks | Instantly when you claim |
| You need | Transaction ID from your Buy Me a Coffee receipt email (starts with `pi_`) |
| If you lost it | Claim with your **payment email** (manual review, slower) |

Steps: **Other ways to pay** > **Pay on BMC** (opens a small window or new tab) > pay > receipt email has the `pi_` ID > back on the item **Other ways to pay** > **I already paid** (under Buy Me a Coffee) > paste the full ID into **Transaction or payment ID** > **Verify and claim**. Or switch to **Use email instead** > enter the email you paid with > **Submit for review**.

An order number, your email address or a shortened ID will **not** match; use the full `pi_...` ID.
If you linked your Buy Me a Coffee email under **Account > Linked accounts**, purchases and memberships made with that email can unlock on their own without a transaction ID.

### 3. Patreon (manual review)

| | |
| --- | --- |
| Unlocks | After the owner **approves by hand**, **not instant** |
| You need | Your **Patreon handle** |
| After approval | License shows up in your Library on its own |

Steps: **Other ways to pay** > **Pay on Patreon** > pay > **I already paid** (under Patreon) > enter handle (+ optional note) > **Submit for review** > wait. Check status under **Redeem**.
**Patreon purchases are final and never refundable**; forcing a refund through Patreon gets you banned. If unsure, buy through Buy Me a Coffee instead.

### 4. Wallet

Spend wallet balance with **Use wallet** on a Direct Payment receipt (see `wallet.md`).

### 5. Already paid? (Redeem page)

For people who paid before creating an account or left the item page: **Redeem** in the menu > choose how you paid (**Buy Me a Coffee**, **License key or gift code**, **Patreon**) > pick the item > paste `pi_...` or enter handle > submit. Can't find the ID/handle: **Use your payment email instead** (manual review). Details in `redeem-and-claim.md`.

### Sign-in strength

Buying and claiming work with Quick login. **Gifts, wallet, plans and linking need full sign-in.**

## Related documents

- [Checkout process](checkout-process.md)
- [Wallet](wallet.md)
- [Payment confirmation](payment-confirmation.md)
- [Refunds](../billing/refunds.md)
