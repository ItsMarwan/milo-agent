# Account Registration

## Registration behavior

The site uses Supabase authentication rather than a separate password-registration form. A customer creates or opens an account by signing in with Discord, GitHub or Patreon, or with a limited Discord-DM quick-login session.

## Discord sign-in

Discord OAuth is the primary account method described in the Terms. It provides the Discord account identifier and profile information needed by the account system.

## GitHub sign-in

GitHub OAuth is supported as an additional sign-in provider. It may allow the same account to access a profile if account reconciliation identifies the correct customer.

## Patreon sign-in

Patreon sign-in is custom OAuth support for Patreon-linked accounts. It can also help connect memberships to subscription access.

## Discord-DM quick login

A customer can enter a Discord ID and receive a six-digit code by DM. The code lasts ten minutes and is limited after failed attempts. This session is account access with limited strength.

It may support browsing or downloading but may not support wallet, gift or subscription actions.

## Account rules

Confirmed Terms require:

- Accurate account and purchase information.
- One account per person.
- No account sharing or evasion of bans or limits.
- No stolen payment method or another person’s transaction claim.

## Signing in for the first time

1. Open `/login`.
2. Complete a human security check.
3. Choose Discord, GitHub or Patreon.
4. Return to the store and continue to the requested page.
5. Verify that `/library` shows the intended purchases.

## Wrong account

Do not create duplicate accounts or pay again. Open a payment ticket from the correct account and provide the transaction or payment code.

## Related documents

- [Authentication](authentication.md)
- [Discord linking](discord-linking.md)
- [Library](library.md)
