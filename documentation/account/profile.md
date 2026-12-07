# Account Profile

## Account overview

The `/account` page presents account information and can include:

- Orders and purchased items.
- Gifts sent or received.
- Wallet or billing balance.
- Active subscription.
- Linked Discord, GitHub or Patreon accounts.
- Contracts and support-related states.
- Display name and profile badges.

## Account tabs

The exact account interface can depend on feature and sign-in state. Common tabs include:

- Overview.
- Orders.
- Gifts.
- Billing or wallet.
- Subscription.
- Linked accounts.

## Badges

The profile may show:

- Verified badge.
- Partner badge.
- Active subscription plan badge.

Subscription badges are controlled by account and admin settings. Absence of a badge does not prove a subscription is missing.

## Profile privacy

Public reviews can show the customer’s Discord display name and avatar. Account purchase details remain private.

## Linked accounts

A linked-account tab allows membership and identity connections. A membership may unlock a plan if it is mapped to a plan in the live database.

See [Discord linking](discord-linking.md).

## API settings

When the public API feature is enabled, the Account area can provide temporary API token operations. A token is valid briefly and must be kept secret.

See [Integrations](../technical/integrations.md).

## Troubleshooting

- If a profile is not loading, confirm sign-in and session strength.
- If a badge is missing, check whether the subscription is active and visible.
- If account balance or plan data is missing, refresh or open a support ticket.

## Account tabs, notifications and preferences

`/account` has six tabs:

| Tab | What's there |
| --- | --- |
| **Overview** | Counts (Orders, Active licenses, Total spent), recent orders, shortcuts. |
| **Orders** | Purchases and receipts; open an order for the full breakdown. |
| **Gifts** | Gifts sent and received; change recipient or cancel unclaimed gifts. |
| **Billing** | **Wallet**, open payment codes (Open codes, Left to pay), wallet history, top-up, hide-balance toggle. |
| **Linked accounts** | Discord, GitHub, Patreon, Buy Me a Coffee email and memberships. |
| **Settings** | Notifications, site preferences, Developer API, account details, sign out. |

`/profile` and `/orders` are old links that **redirect** to `/account` and `/account?tab=orders`. Your badges (for example Verified, Partner, subscription plan badge), notification toggles and contracts (with a count awaiting your signature) are reachable from the account area. A missing badge does not prove a subscription is missing.

### Notifications (Settings)

* **Email**: approval and receipt emails.
* **Discord DMs**: license updates to your linked Discord account. A **DM fixer** helps if the bot can't DM you; a reachability check tests it.
* Changes save automatically. The owner can also see whether you can receive messages and may force-send important notices.

### Site preferences (saved **on this device**, not your account)

Display **currency**, **custom cursor**, **custom event theme** (live sale or a seasonal theme), **interactive emoji**, **language** (via the language menu), hidden wallet balance, recommendations on/off.

### Account details

Your **Account ID** (UUID) is shown here: share it when someone sends you a gift locked to your account. The **Developer API** section links to the docs and generates temporary tokens.

### Cookies and local storage

* Strictly necessary: sign-in storage and a security token.
* Preferences: currency, cart, recently viewed, cached favorites/library/stock status.
* Analytics: a random session ID; **Google Analytics only if you click Accept** in the cookie banner; Vercel Web Analytics/Speed Insights are cookieless.
* No advertising cookies.

### Age

You must be **16+**. See `legal/terms.md`.

## Related documents

- [Library](library.md)
- [Discord linking](discord-linking.md)
- [Subscription management](../billing/subscription-management.md)
