# Website Integrations

## Supabase

Supabase provides:

- Postgres data.
- Authentication.
- Storage.
- Account and license records.
- Catalog, sales and subscription data.

Live plan names and prices are database-configured, not source-file constants.

## Buy Me a Coffee

Buy Me a Coffee provides:

- Card and direct-payment checkout.
- Support payment codes.
- Purchases and memberships.
- Refund events.
- Wallet top-up funding.

The integration can grant a license from a webhook or pending manual claim.

## Patreon

Patreon provides OAuth sign-in and membership data. Manual Patreon claims can remain pending until reviewed or synchronized. Patreon renewal and payment policies remain external to the website.

## Discord

Discord provides:

- OAuth sign-in.
- DM login codes.
- Bot notifications.
- Membership role synchronization.
- Public review avatars and names.
- Support DM reachability checks.

## Email

The website can send receipts, support notices and subscription notifications through a Resend-compatible email integration.

## Storage

Download and media files may use Supabase Storage or Backblaze B2. Public media and tutorial assets can be served under external media rules.

## Security and anti-abuse

Cloudflare Turnstile or a local fallback can protect login and public forms.

## Translation

Google website translation is used behind a custom translation menu. Translations can be cached by site version.

## Analytics

- First-party analytics can be recorded for administration.
- Google Analytics is consent-dependent.
- Vercel Web Analytics and Speed Insights can provide aggregate page data.

## Public API

The public API at `api.itsmarwan.xyz/v1` can expose:

- Public asset search and item details.
- Bundles and plans.
- Account library information.
- Account subscription information.
- Redeem operations for approved account identities.

API availability and rate limits are feature-controlled. Milo should not expose secret configuration or private endpoint behavior.

## External platform limitations

- Payment provider availability or outages can delay confirmation.
- Patreon webhook behavior may require real-world verification.
- Currency display is separate from provider charges.
- Discord bot reachability can affect DM notifications.

## Related documents

- [Payment methods](../checkout/payment-methods.md)
- [Authentication](../account/authentication.md)
- [Website features](website-features.md)
