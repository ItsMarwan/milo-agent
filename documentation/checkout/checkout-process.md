# Checkout Process

## Asset checkout

1. Open an item page or search result.
2. Check price, currency, sale state, stock and purchase eligibility.
3. Add the item to the cart or start the item checkout.
4. Sign in if the flow requires an account-bound license.
5. Apply a valid voucher or subscriber discount if eligible.
6. Choose the displayed payment method or generate a Direct Payment reference.
7. Complete payment on Buy Me a Coffee or Patreon as instructed.
8. Wait for provider confirmation or submit the required transaction/reference ID.
9. Return to `/library` or the Account Billing area and verify the license.

## Bundle checkout

1. Open `/bundle/[id]`.
2. Review included assets and bundle discount.
3. Add it to the cart or begin bundle checkout.
4. Complete the same payment/claim process.
5. The bundle license appears in the library after confirmation.
6. Download the full bundle archive before individual bundle asset convenience downloads.

## Subscription checkout

1. Open `/subscribe`.
2. Choose an enabled plan and monthly or yearly interval.
3. Review live price, currency and included assets.
4. Sign in.
5. Create a payment reference or connect an external membership.
6. Complete payment and wait for confirmation.
7. Check `/account` for plan and end date.

Subscription plan data is database-configured. Milo must not copy a historical or example price into an answer.

## Gift checkout

1. Open `/gift` or choose the gift action on an item or subscription.
2. Choose an open gift or a recipient-lock option where available.
3. Complete payment.
4. Keep the gift link or code.
5. The recipient claims it from `/gift/[code]` while signed in to the intended account.

## Free claims

A permanently free item may provide a Claim action. The customer signs in and claims the license. It then appears in the library. Free claims do not establish a paid purchase or refund.

## Voucher behavior

Before payment, the checkout validates:

- Voucher existence and active state.
- Start and end date.
- Currency.
- Applicable items.
- Minimum eligible subtotal.
- Per-user and global limits.

The server rechecks the voucher before fulfillment.

## Checkout security

- Customers should keep payment codes private only as needed to complete payment; they are not passwords.
- Do not send a card number or card details to Milo or through a support ticket.
- A payment code should be paid using the exact amount and account instructions shown.

## Error states

- **Code expired:** create a new code; funds applied to the old code may return to the wallet.
- **Underpayment:** the order remains partial until the remaining amount is received.
- **Overpayment:** a decision flow may offer wallet credit or tip/support treatment.
- **Wrong account:** open a support ticket rather than repaying.
- **Duplicate payment:** do not submit the same transaction repeatedly; ask support to reconcile it.

## Related documents

- [Checkout overview](overview.md)
- [Payment methods](payment-methods.md)
- [Payment confirmation](payment-confirmation.md)
- [Failed payments](failed-payments.md)
