# Website Features

## Customer-facing features

Confirmed features include:

- Live storefront and search.
- Item and bundle detail pages.
- Cart and currency switching.
- Sale campaigns and bundle discounts.
- Free claims and subscription access.
- Reviews and favorites.
- Subscriptions and gift links.
- Library and protected downloads.
- Account linking and profile badges.
- Wallet and vouchers.
- Help tickets and contracts.
- Public API access when enabled.

## Feature flags

The following features can depend on configuration:

- Subscription pages and APIs.
- Public API usage.
- Maintenance mode.
- Asset testing.
- Global loading behavior.
- Wallet database fields.
- Subscription database setup.

## Disabled or incomplete areas

- Asset testing is explicitly disabled in the source code.
- The category page currently has no implemented customer handler.
- The public API is fail-closed unless enabled.
- Live plan data is database-dependent.
- Patreon webhook shapes require real-provider verification.
- Wallet and subscription features can degrade if migration tables or columns are missing.

## Language and currency

The customer interface supports display currency conversion and translated page content. Translation and currency values are presentation features and do not replace the checkout native currency or plan database values.

## Events and notifications

The site can show:

- Sale and seasonal events.
- Account subscription notices.
- Download-version notifications.
- Discord DMs.
- Ticket follow-up notifications.

## Analytics

The site uses first-party analytics and optional Google consent. Vercel analytics can measure page views without cookies. Live viewing is short-lived and does not expose visitor identity.

## Performance and cache

Catalog and sales pages use server caching and scheduled refresh behavior. Milo should not promise instant visibility if an admin update is still propagating.

## Related documents

- [Security](security.md)
- [Integrations](integrations.md)
- [Overview](../getting-started/overview.md)
