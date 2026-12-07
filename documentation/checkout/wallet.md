# Wallet and Store Credit

## What the wallet is

The wallet is account store credit held in per-currency balances. It is separate from the purchase-price display currency and cannot be withdrawn or transferred.

## How it is funded

Confirmed sources include:

- Redeeming a wallet or credit code.
- A Direct Payment wallet top-up.
- Choosing wallet credit for a Direct Payment overpayment.
- Administrative adjustment or support resolution.
- Refund or expired-code credit handling.

## How it is spent

On an eligible Direct Payment receipt, the customer can choose “Use wallet.” Funds are spent in the currency they were added in. Wallet credit for a code cannot be split across multiple codes at once.

## Expiry behavior

A Direct Payment code can expire two hours after generation.

- Reserved wallet credit is returned to the same currency balance.
- External Buy Me a Coffee money matched to the code is also added back to the wallet as store credit.
- The purchase, subscription or bundle is not fulfilled.
- A wallet top-up code that was fully fulfilled has already added the top-up to the wallet.
- This return is store credit, not a cash refund to the original payment method.

See [Payment lifecycle](payment-lifecycle.md).

## Partial payments

If a code received partial external payment or wallet credit, it remains pending until the due amount is reached.

- The remaining amount must be sent with the same code before the 2-hour expiry.
- If time runs out, matched money is moved to wallet/store credit rather than silently completing the purchase.
- Canceling a wallet top-up code after payment is not allowed through the normal cancel route; contact support.
- Canceling a non-top-up code after partial payment does not grant the item and should be escalated for reconciliation.

## Top-ups and chargebacks

If a fulfilled wallet top-up is refunded or charged back, the original top-up amount is removed from wallet credit where available. If some of that top-up was spent, the unrecovered shortfall is reported for administrator handling.

## Not cash or a refund

Wallet funds:

- Have no cash value.
- Are not a substitute for a refund.
- Cannot be withdrawn or transferred.
- Can be subject to administrative reversal.

## Troubleshooting

- **Balance missing:** confirm the account and native currency.
- **Top-up not visible:** wait for payment provider confirmation and check the ledger.
- **Wallet cannot be selected:** complete full sign-in or verify the Direct Payment code is active.
- **Funds returned:** the code was expired or cancelled.
- **Funds removed after dispute:** verify whether the funding top-up was refunded or charged back.

## Top-up limits, codes and display

### Legal nature (Terms section 9)

* Wallet funds have **no cash value**. They are **not a refund, gift card or stored-value instrument**.
* **Cannot be withdrawn, cashed out or transferred** to another account.
* Spendable **only on this storefront**, in the **currency they were added in** (balances are kept **per currency**), by choosing **Use wallet** on a Direct Payment receipt.
* A top-up that is later **refunded or charged back** is **removed** from your wallet.
* The owner may add/remove funds manually to correct errors, resolve support requests, or reverse fraud/chargeback funds.
* Funds on an account **terminated** for breaking the Terms may be **forfeited**.

### Ways to add funds

| Method | Details |
| --- | --- |
| **Wallet code** | Redeem a code (case-insensitive; generated codes are upper-case). Errors: "That isn't a wallet code. Gift links and license keys go on the Redeem page.", expired, already redeemed. Limits: **10 attempts/hour per account**, **50/hour per IP**. |
| **Direct Payment top-up** | Pay a chosen amount through Buy Me a Coffee with a payment code. **EUR only. Minimum 2, maximum 250** (presets 5, 10, 25, 50). **No tax** on top-up codes. One open top-up code at a time: asking for a different amount replaces an untouched code; a code that already got a payment is kept. Code valid **2 hours**. Everything paid on the code is added once the full amount arrives. |
| **Kept overpayment** | When you overpay a Direct Payment by more than 1.00, choose **add to wallet** instead of leaving it as a tip. |
| **Admin adjustment** | The owner can add/remove funds (for support or corrections). |

If top-ups say "Wallet top-ups by Direct Payment aren't available yet. Use a wallet code for now", that feature is not set up on the server right now.

### Spending

* On a Direct Payment receipt click **Use wallet**.
* Funds applied to a code **can't be split across more than one code at a time**; they are debited when applied.
* If the code **expires or is cancelled**, reserved wallet funds **return to your wallet**, and external money already matched to the code is added to the wallet as **store credit** (not a cash refund).
* The wallet is applied against the **Total due** (tax is charged when the wallet is spent on something).

### History and display

* The wallet card shows balances and your last **50** wallet entries (types: overpayment pending/credited/supported, applied to code, refunded expired code, admin adjustment, wallet top-up, code redeemed).
* **Hide wallet balance** toggle (Account > Billing) blurs balances everywhere on this device, useful when streaming.
* Balances can be shown in your chosen display currency (converted for display only).

### Safety

Wallet math uses compare-and-swap updates and a fail-closed rate limiter, so the same credit can't be spent twice by racing requests.

## Related documents

- [Payment methods](payment-methods.md)
- [Payment lifecycle](payment-lifecycle.md)
- [Redeem](../account/redeem.md)
- [Failed payments](failed-payments.md)
- [Terms](../legal/terms.md)
