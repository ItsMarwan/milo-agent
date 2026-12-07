# Payment Confirmation

## Confirmation sources

The website verifies purchases through provider events and customer claims. It does not assume that opening a payment page or creating a code means payment succeeded.

## Buy Me a Coffee direct purchase

1. The customer pays.
2. Buy Me a Coffee sends a webhook.
3. The server records and processes the event.
4. If the account and email details are linked, the purchase may be granted immediately.
5. Otherwise, the customer uses the transaction claim or lookup workflow.

## Direct Payment support code

1. The customer creates an eight-digit code.
2. The customer pays the exact displayed amount on Buy Me a Coffee and includes the code.
3. The support webhook identifies the code.
4. Partial payments are tracked until full payment is reached.
5. The license, bundle, subscription or wallet top-up is fulfilled.

## Patreon

Patreon payments or memberships may require:

- A manual purchase claim.
- Account linking and Patreon OAuth.
- An administrator to approve or map a claim.
- A matching membership tier linked to a subscription plan.

## What to check

The customer can check:

- `/account` for orders and billing status.
- `/library` for a new license or asset.
- The subscription section for plan and end date.
- `/redeem` for a payment lookup or redemption code.

## Reference details for support

A support ticket may request:

- Transaction or membership ID.
- Eight-digit payment code, if applicable.
- Email used for the claim.
- Screenshot of the receipt.
- Item, bundle or plan name.
- The account where the purchase should appear.

Customers must not send full card details or private API tokens.

## Pending states

A payment can remain pending while:

- A provider event is delayed.
- The payment only covered part of the amount.
- The code or reference is wrong or not yet recognized.
- Patreon manual approval is required.
- The account is linked to a different email or Discord account.

## Troubleshooting

- Wait briefly and refresh the account or library.
- Do not make a second payment while the first is pending.
- Use `/redeem` to search by transaction or code if implemented by the live interface.
- If it remains missing, open a payment ticket with safe receipt details.

## Missing Buy Me a Coffee purchase

If a Buy Me a Coffee purchase does not appear in the library, do not tell the customer it has been automatically granted.

Open `https://store.itsmarwan.xyz/redeem` and use **Look up a payment**:

1. Sign in to the account that should receive the asset.
2. Select the asset or bundle.
3. Select **Buy Me a Coffee** or **Card/payment code**.
4. For a BMC transaction claim, enter or submit the full transaction ID beginning with `pi_` from the receipt.
5. For a Direct Payment/card code, check the 8-digit code and account receipt status.
6. Check the library only after the claim or webhook is confirmed.

### Buy Me a Coffee automatic email linking

A BMC purchase can land automatically if the payment email matches the account through one of these confirmed mechanisms:

- The customer linked and verified the exact BMC email in **Account > Connections**.
- The verified Discord/account email is exactly the same email used for the BMC purchase.

If the payment email has not matched, or the account has no matching linked email, the purchase is not guaranteed to unlock automatically. Use the Redeem payment lookup instead of paying again.

## Missing Patreon purchase

Patreon purchases and memberships may require:

- Patreon account sign-in or account linking.
- A manual claim submitted from the Redeem page.
- Waiting for a manual approval or membership synchronization.

If a Patreon purchase is missing, open `https://store.itsmarwan.xyz/redeem`, choose Patreon, and complete or check the claim. If linked membership access is not active, check **Account > Linked accounts**. Milo must not say manual Patreon purchases unlock automatically.

## Related documents

- [Checkout process](checkout-process.md)
- [Failed payments](failed-payments.md)
- [Common issues](../support/common-issues.md)
