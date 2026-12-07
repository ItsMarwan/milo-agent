# Website Navigation

## Main store areas

Customers normally start at `https://store.itsmarwan.xyz` and can browse:

- `/` — storefront, featured content and catalog discovery.
- `/search` — search the live catalog.
- `/item/[id]` — asset details.
- `/bundle/[id]` — bundle details.
- `/subscribe` — current subscription plans, when subscriptions are enabled.
- `/library` — signed-in owned, claimed and subscription assets.
- `/account` — orders, wallet, gifts, linked accounts and subscription status.
- `/help` — searchable help articles.
- `/help-center` — private support tickets.
- `/redeem` — payment lookups and redemption flows.
- `/gift/[code]` — claim a gift link.

## Portfolio

The portfolio host, `https://itsmarwan.xyz`, provides landing-page content and links into the store. Cart state is not shared between the portfolio and store host because the two hosts use separate browser storage.

## Header and account controls

Depending on the page and sign-in state, the interface may provide:

- Cart drawer or cart button.
- Currency selector.
- Language/translation controls.
- Sign-in or account access.
- Library and order access.
- Personalization controls.
- Help and support links.

## Redirect pages

Some older or convenience routes redirect to the main interface:

- `/faq` redirects to `/help`.
- `/profile` redirects to `/account`.
- `/orders` redirects to `/account?tab=orders`.
- `/commission` opens the commission support-ticket flow.
- `/contact` redirects into the Help Center with the appropriate context.
- `/login/dms` opens the Discord-DM login method.

## Account tabs

The account page provides multiple areas, including overview, orders, gifts, billing/wallet, subscriptions and linked accounts. The exact tabs available can depend on sign-in and enabled features.

## Mobile behavior

Cart and account panels adapt to mobile layouts. Some account or checkout actions may be placed in bottom sheets or dialogs.

## Troubleshooting navigation

- If `/subscribe` is unavailable, subscriptions may be disabled or not configured.
- If `/library` requires sign-in, use a full account sign-in or an approved quick-login flow.
- If `/help-center` redirects, complete sign-in if it is required by the selected ticket mode.
- If a direct page link does not load, check the exact item, bundle or gift code and use `/search` or `/help`.

## Related documents

- [Overview](overview.md)
- [Store overview](../store/overview.md)
- [Account library](../account/library.md)
- [Contact](../support/contact.md)
