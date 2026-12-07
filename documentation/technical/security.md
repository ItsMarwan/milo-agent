# Security in Plain Language

## Accounts

- Authentication uses Discord, GitHub or Patreon through Supabase OAuth.
- Discord-DM quick login uses time-limited six-digit codes.
- Limited login sessions cannot perform all account actions.
- Human verification is used on sign-in and public forms.

## Downloads

- Files can be fingerprinted or watermarked to the buyer.
- Paid downloads are protected or password-protected.
- Download links are short-lived and tied to request or session conditions.
- Refund, ban and revocation states invalidate delivery.
- Bundle assets are fingerprinted to the bundle license.

## Payments

- Card details are processed by Buy Me a Coffee, not the website.
- The website records transaction references and payment events.
- Payment codes expire and incomplete codes remain visible only to the authorized account flow.
- Wallet funds are account store credit, not a transfer mechanism.

## Support

- Private tickets and contracts can be encrypted at rest.
- Rate limits and active-ticket limits reduce abuse.
- An account or IP can be restricted after repeated failed or abusive actions.

## API

- Public API access can be enabled or disabled.
- Temporary API tokens are valid briefly and tied to the account.
- API tokens must remain private.
- Redeem and account endpoints have request limits.

## Privacy-safe behavior

Milo should not ask for or expose:

- Payment-card numbers or CVC.
- Passwords.
- API tokens.
- Discord-DM login codes.
- Private environment values.
- Internal secrets or database information.

Milo may ask for safe identifiers such as an order or transaction ID to help a customer prepare a support ticket.

## Bans

An account or Discord identity can be restricted for license abuse, payment disputes, fake claims or repeated violations. A ban can disable checkout and downloads.

## Related documents

- [Privacy](../legal/privacy.md)
- [Authentication](../account/authentication.md)
- [Payment confirmation](../checkout/payment-confirmation.md)
