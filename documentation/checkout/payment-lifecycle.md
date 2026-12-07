# Direct Payment Lifecycle and Partial Payments

## Exact Direct Payment code rules

A Direct Payment code is eight digits. It is created for a specific user, currency, price snapshot and purchase purpose: one item, bundle, subscription or wallet top-up.

- The normal code lifetime is **2 hours**.
- Partial payments are allowed.
- Each matched payment adds to `amountPaid`.
- The code remains pending until paid to the due amount.
- A code can be reused if an open, unexpired code already exists for the same item or bundle set.
- The code is not reusable after fulfillment or expiration.
- Currency must match the code. A different-currency payment is ignored for that code.

The authoritative customer page is `https://store.itsmarwan.xyz/redeem` and the Account Billing area.

## Lifecycle matrix

| State | What happened | What happens to the license or balance | What the customer should do |
|---|---|---|---|
| No payment | Code created | Nothing granted | Pay the exact due amount on Buy Me a Coffee and include the exact 8-digit code in the payment note |
| Partial payment | External payment or wallet credit brought `amountPaid` below `amountDue` | No license or subscription is granted yet | Send the remaining amount with the same code before it expires |
| Full payment reached | `amountPaid` reaches the due amount | Code becomes fulfilled and the matching item, bundle, subscription or wallet top-up is processed | Check Library, Account, or Wallet; do not reuse the code |
| Code expires unused | Time reaches 2 hours while status is still pending | Wallet credit reserved by the code is returned; matched external Buy Me a Coffee money is returned to the customer's wallet as store credit | Create a fresh code if they still want the purchase. Do not pay against the old code |
| Code cancelled unused | Customer cancels from the live interface or support cleanup cancels it | Wallet credit reserved is returned; matched external money is converted to wallet store credit rather than another purchase | Open Account Billing or support if it is wrong |
| Code cancelled after partial payment | Customer sees partial money already matched | It cannot normally be cancelled in the normal user cancellation endpoint. If resolved, matched external money is recorded and support handles the result; it is not silently granted | Contact the Help Center |
| Code already fulfilled | Payment or a retry arrives afterward | Existing license/balance processing is not repeated | No new payment is needed |
| Late donation against expired code | Buy Me a Coffee sends a donation after expiration | Donation is ignored for the purchase and the code remains expired | Contact support with the receipt if the donation should be reconciled |
| Unknown code | A donation note has an 8-digit code that does not belong to a live payment code | It is ignored for any purchase | Confirm the item and create/use a valid code |

## Partial payments

Partial payments are deliberately supported. The account or receipt can show:

- Amount due.
- Amount paid so far.
- Remaining amount.
- Expiry time.
- Currency.

The customer should keep using the same code. Sending the remaining amount under a different code or with no code can leave the payment unmatched.

## What happens if partial time runs out

When the 2-hour code expires while it is only partially paid:

1. The code becomes expired and cannot be revived.
2. Wallet credit reserved for that code returns to the wallet.
3. External Buy Me a Coffee payments already matched to the code are added back to the wallet as store credit, in the code currency.
4. The item, bundle or subscription is not granted because the code never reached fulfillment.
5. The customer must start again with a fresh code if they still want the purchase.

This store-credit return is **not the same as a cash refund**. Milo must not describe it as an external refund or promise money back to the original card/payment method.

## Cancellation after partial payment

The normal cancellation endpoint allows a pending code to be cancelled, but a **wallet top-up code with payment already on it cannot be cancelled**; the customer must contact support.

For non-top-up codes, cancellation after partial payment does not automatically grant the purchase. The external amount is handled through wallet/store-credit recovery and may trigger an admin alert. Milo should say that support must review it rather than promise a cash refund.

## Wallet top-ups

- A pending wallet top-up code can remain open until partial/full payment arrives.
- Once full, the total matched amount is added to the customer's wallet.
- If an unpaid wallet top-up code expires or is cancelled, any amount returned is kept in wallet credit by the existing ledger rules.
- A wallet top-up code that already has external payment cannot be cancelled in the normal cancellation route.
- If a fulfilled wallet top-up is later refunded or charged back, the paid amount is removed from the wallet where it is still available. If it was spent, the unrecoverable part is reported to an administrator.

## Overpayments

An amount above the due purchase amount is not silently added everywhere.

- A small overpayment at or below the system threshold is treated as a small support/tip amount without an interruption.
- A meaningfully larger overpayment can enter a pending decision flow.
- The customer can choose wallet credit or leave it as support.
- If the original payment is refunded, saved overpayment credit is clamped back out of the wallet. If the credit was already spent, the remaining shortfall is escalated to an administrator.
- If the customer already owns the item, a paid duplicate is also treated as an extra amount and can enter the overpayment decision flow instead of creating a duplicate license.

Milo cannot choose the customer's wallet/support option.

## Existing code reuse

The system may reuse an existing live code instead of creating a new code if it is for the same item or the same bundle set and voucher conditions match.

- Opening checkout for the same item does not normally create a second live code.
- A different voucher can retire the previous code and create or replace one.
- If the old code has already received payments, voucher replacement is blocked until it is resolved or support changes it.
- Switching a subscription plan can expire stale open switch-discount codes. A code with outside payment already in it is left for support rather than being silently stranded.

## Fulfillment failures

If the server reaches `fulfilled` but fails while creating the license or subscription, the fulfillment is reversed and the payment is removed from the code so a provider retry can start cleanly.

The customer may see a delay or temporary pending state. Milo should advise them not to pay twice and to refresh the Library or open a payment ticket.

## Related documents

- [Payment confirmation](payment-confirmation.md)
- [Failed payments](failed-payments.md)
- [Wallet](wallet.md)
- [Redeeming codes](../account/redeem.md)
