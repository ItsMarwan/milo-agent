<!-- MILO-DOC: documentation/account/authentication.md -->

# Authentication

## Full sign-in methods

The site supports:

- Discord OAuth.
- GitHub OAuth.
- Patreon sign-in and OAuth linking.
- Supabase session sharing across the site hosts.

Full sign-in is required for protected account operations such as purchases, library access, wallet, gifts and subscription changes.

## Discord-DM quick login

The quick-login flow works as follows:

1. Choose “Get a code by Discord DM.”
2. Enter the Discord ID.
3. Complete the security check.
4. Receive a six-digit code through the bot.
5. Enter it within ten minutes.
6. A limited session is created.

Limited sessions can perform only a subset of actions. The account may require an upgrade to full sign-in for sensitive operations.

## Failed attempts

Too many wrong codes or repeated requests can trigger a lockout or cancellation. Milo should advise the customer to wait for the stated retry state and avoid repeated brute-force attempts.

## Session strength

The account profile distinguishes full sign-ins from limited Discord-DM sessions. Some actions explicitly require full login.

## Sign-out

Customers can sign out through the account or header controls. A sign-out ends the site session but does not refund purchases or remove licenses.

## Account linking

The site can reconcile or link Discord and GitHub identities and separate Patreon and BMC membership connections. Milo should not merge accounts without verified owner support.

## Security rules

- Passwords never go through the storefront login form.
- A one-time code or API token must not be shared.
- DM login codes are time-limited.
- Account activity is tied to the signed-in identity.

## Troubleshooting

- **OAuth loop:** return to `/login`, check provider authorization and allow cookies.
- **DM not received:** verify Discord ID, DM permissions and bot reachability.
- **Wrong account:** do not merge it automatically; open support.
- **Limited session:** use full Discord, GitHub or Patreon sign-in.

## Quick login numbers and session strength

### Quick login (code by Discord DM)

1. **Quick login** > enter your **Discord user ID** (a number of 15-25 digits, **not** your username). Find it: Discord **User Settings > Advanced > Developer Mode**, right-click your name, **Copy User ID**.
2. **Send code**: the bot DMs a **6-digit code**. Enter it and **Verify**.
3. Code rules: valid **10 minutes**, **single use**, **3 tries per code**; after 3 wrong request a new one; **6 wrong in a row lock quick login for 1 minute**. **Resend code** has a **30-second** wait.
4. First time: you're asked for an **email** to create the account. If an account with your Discord name exists, enter the **email on file** to confirm it's yours.
5. The DM shows the requester's **IP, approximate country and browser**, so you can spot a request that wasn't you. It goes only to your own Discord account.

Requirements: you must be a **member of the Discord server** and your privacy settings must **allow DMs from server members**. If the site says no Discord user has that ID: you probably typed a username or a typo.

### Full vs limited sessions

| | Full login (Discord/GitHub OAuth, Patreon) | Limited (Quick login) |
| --- | --- | --- |
| Browse, buy, claim licenses | Yes | Yes |
| Downloads | Normal links | **Each download asks for a fresh DM code** (valid 10 min, 3 tries) |
| Gifts | Yes | **No** |
| Wallet and wallet codes | Yes | **No** |
| Plans / subscriptions | Yes | **No** |
| Developer API tokens | Yes | **No** |
| Linking other accounts | Yes | **No** |

Message you may see: *"You're using quick login: each download needs a new code from your Discord DMs."* Fix: sign in with Discord (or GitHub/Patreon) instead. A session that started from a one-time code cannot be upgraded just by linking GitHub inside it.

### Adding sign-in methods

**Account > Linked accounts**: Connect Discord, GitHub (another way to sign in to the same account), Patreon (also a sign-in method and unlocks matching plans). You can't remove the **only** way you can sign in ("Connect another one first").

### Security behaviour

* Rate limits and a human check protect login endpoints.
* Banned accounts can still sign in but see the ban screen (`account/bans.md`).
* Never share login codes or API tokens.

## Related documents

- [Registration](registration.md)
- [Discord linking](discord-linking.md)
- [Security](../technical/security.md)

<!-- MILO-DOC: documentation/account/bans.md -->

# Bans and revoked licenses

## Reasons (per policy)

* **Leaking, reselling or redistributing** a product; **forcing a refund through Patreon**; a **fraudulent chargeback/dispute** for a delivered product; fraud, abuse of API/rate limits, brute-forcing codes; using someone else's payment/transaction; ban evasion with multiple accounts.
* Actions with real effect (revoking a license, banning over a suspected leak) are **reviewed personally by the owner**, not decided only by automation.

## What a ban does

* A banned account **can still sign in**, but every authenticated API refuses it and the site shows the **banned screen** instead of pages (legal pages stay readable).
* The owner can allow **browsing**: you may then browse and see your Library read-only, but **downloads, checkout and all other actions are refused**.
* Chargeback/forced-Patreon-refund bans also include the **Discord server** ban and **license revocation**.
* Banned accounts can't receive gifts; gifts they sent are disabled; wallet funds may be forfeited; public API calls with their token return `banned`.

## Revoked licenses

A revoked license can't be downloaded or updated. The order shows the **reason** (default: "Breach of the License & Usage Terms"). You must delete all copies; **no refund**. Contest by contacting Marwan with the **order ID**.

## Agent guidance

Do not speculate about why a specific user was banned. Explain the policy and tell them to contact Marwan on Discord (if the Discord ban applies, they may need another route, e.g. `contact@itsmarwan.xyz`).

<!-- MILO-DOC: documentation/account/discord-linking.md -->

# Discord Linking

## Why linking matters

Discord linking can support:

- Sign-in.
- DM notifications.
- Download verification.
- Membership sync.
- Discord roles.
- Subscription badges and support.
- Quick-login codes.

## Full Discord sign-in

Choose Discord on `/login` to authorize the account. The website receives the Discord user identifier and profile information needed for account operations.

## Discord-DM quick login

The DM code flow does not replace full sign-in for every action. It creates a limited session that may require upgrading to full Discord, GitHub or Patreon sign-in.

## Membership linking

An account can connect Patreon or Buy Me a Coffee membership data. A provider membership is mapped to a live subscription plan through plan configuration. Milo should not assume that every tier or membership level is linked.

## Bot reachability

The site can verify whether the Discord bot can message the customer. It may ask the customer to enable DMs from server members or otherwise make Discord DMs reachable.

## Account mismatch

If a purchase belongs to a different Discord account or transaction was sent with another account:

- Do not pay again.
- Open a payment ticket from the account that should receive the purchase.
- Include the payment or transaction ID and the wrong account identifier.
- Ask support to review the account mapping.

## Security

- Never publish a Discord-DM code.
- Never share a bot login link or private API token.
- The owner may move a license after verification, but Milo cannot process the move itself.

## Linked accounts in detail

### Discord

* Connect it to get **DMs from the store bot** (order and update messages, login codes, stock alerts, ticket replies), **subscriber roles**, and **free items shared in Discord**.
* Join the server: https://discord.gg/Fwd9MgB8Ww. The bot can only DM server members who allow **DMs from server members**.
* If DMs fail: check privacy settings, re-enable **Discord DMs** in **Settings**, use the **DM fixer**, then open a ticket.
* **Subscriber role:** a plan can give a Discord role while active (removed when the plan ends).
* A **banned** account can't link anything ("Connected accounts give no access").

### GitHub

Another way to sign in to the same account. Can be disconnected unless it's your only sign-in method.

### Patreon

**Connect Patreon**: the plan matching your **tier** unlocks and stays in sync with your pledge; also a sign-in method. **Disconnect** any time (time you already have stays until the end date). Patreon **purchases** (single items) are separate: manual approval, final.

### Buy Me a Coffee

* Confirm the **email you pay with** (you receive a code by email). Purchases and memberships made with that email **unlock on their own**, with no transaction ID.
* **Memberships** listed here can be **unlinked** ("Time you already have stays until its end date").

### Discord ID

Your Discord ID is the numeric snowflake used for Quick login, gifts locked to a recipient and the API (`X-Discord-Id`). The linked Discord ID for DM login is what API tokens bind to.

## Related documents

- [Authentication](authentication.md)
- [Subscriptions](../store/subscriptions.md)
- [Troubleshooting](../support/troubleshooting.md)

<!-- MILO-DOC: documentation/account/download-history.md -->

# Download History

## What is recorded

The system can record downloads against licenses and bundle assets. It may record:

- Last download time.
- Download count or activity.
- Asset and bundle relationships.
- Fingerprinted delivery state.
- Refund eligibility status.
- Subscription download allowance use.

## Why it matters

Download history affects:

- Whether a standard purchase remains eligible for the 24-hour refund policy.
- Whether a subscription period remains eligible for the 14-day refund policy.
- Allowance consumption for subscription assets.
- Bundle individual-download convenience.
- Anti-leak tracing and license enforcement.

## Refund implications

- A paid asset download is logged. Once the asset is downloaded, the standard refund is final after issue.
- A subscription download can disqualify the subscription payment from refund consideration.
- A bundle or one of its assets counts as bundle access for refund purposes.

## Customer view

Where shown in Account or Library, the customer may see download status or last-download information. Milo should describe it as a support and license record, not as a detailed public invoice.

## Troubleshooting

- If the customer sees a download they did not make, secure the account and open a support ticket.
- If a download failed or was interrupted, it may still be logged depending on server confirmation. Milo should not promise that a failed attempt does not count.
- If a refund is being reviewed, the owner will check download history.

## Related documents

- [Refunds](../billing/refunds.md)
- [Asset delivery](../store/asset-delivery.md)
- [Security](../technical/security.md)

<!-- MILO-DOC: documentation/account/library.md -->

# Account Library

## Location

The signed-in customer’s library is at `/library`. It includes purchases, free claims, gifted assets, bundle licenses and subscription access.

## Library sections

The library can include:

- Purchased or claimed assets.
- Free items.
- Subscription assets.
- Bundles.
- Download versions.
- Extra download notes or license records.
- Revocation status.

## Item workflow

1. Open `/library`.
2. Find the asset or bundle.
3. Review acquisition type and status.
4. Start download.
5. Complete any DM-login or account verification.
6. Save the file and protect or keep its password as shown.

## Subscription section

The Subscription tab or section shows assets unlocked by the active plan and remaining allowance or refill timing. The exact plan and limits come from live subscription configuration.

## Free claims

A free item appears after a customer claims it or may appear in the library when available. Free claims do not create a paid transaction or guarantee refund rights.

## Gifts

A claimed gift is shown under its normal purchased or acquired library type. Pending gifts remain in the gift flow until claimed and may not appear in the standard library as owned assets.

## Bundle licenses

A bundle record represents one license. The bundle archive contains available assets. Individual asset downloads become convenient only after the full bundle is downloaded at least once.

## Revocation

A library item can become unavailable after:

- Refund or chargeback.
- Account ban.
- License revocation.
- Subscription expiration.
- Missing or invalid account session.

The customer should not continue sharing a revoked or expired license.

## Troubleshooting

- If an item is missing, verify the correct account and payment email.
- If a download is missing, open [Asset delivery](../store/asset-delivery.md).
- If a subscription is missing, open [Payment confirmation](../checkout/payment-confirmation.md).
- If an old purchase is revoked, open [Licensing](../legal/licensing.md).

## Related documents

- [Download history](download-history.md)
- [Asset delivery](../store/asset-delivery.md)
- [Wishlist](wishlist.md)

<!-- MILO-DOC: documentation/account/profile.md -->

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

<!-- MILO-DOC: documentation/account/redeem.md -->

# Redeeming Codes and Payments

## Official page

Use `https://store.itsmarwan.xyz/redeem`.

The Redeem page has two modes:

1. **Redeem a code** — enter a license key, gift code or wallet code.
2. **Look up a payment** — choose the item and how it was paid, then open the matching receipt or claim flow.

## Code types

### License redemption code

A license redemption code looks like `XXXX-XXXX-XXXX-XXXX`.

It can grant:

- An item license.
- A bundle.
- A subscription in an implementation where the code is configured for one.
- A wallet or redeem-note benefit.
- An extra ZIP attachment or private seller note.

The code lookup does not reveal the seller note before redemption. The note is only revealed through the successful redemption flow when allowed by the code type.

### Gift code

A gift code is 24 hexadecimal characters. The Redeem page redirects it to `/gift/<code>`.

A gift code requires the correct account and full sign-in. DM quick-login sessions cannot redeem gifts.

### Wallet code

A wallet code adds a fixed amount and currency to the wallet of the account redeeming it.

- The code must be available and unexpired.
- It is atomically claimed so concurrent requests cannot both use it.
- Lower-case wallet codes are accepted and normalized to upper-case.
- It cannot be redeemed by a limited Discord-DM session.

### Payment reference code

An eight-digit payment code is not a redemption code. Paste it into the Buy Me a Coffee payment note. It is matched against the payment and unlocks the purchase automatically after fulfillment.

### Buy Me a Coffee transaction ID

A transaction ID is not redeemed on the Redeem page. It is used in the item receipt/claim flow under **Look up a payment**.

A known BMC transaction lookup expects the full transaction ID. Milo should not guess that an abbreviated ID or email address is sufficient.

## Redeem workflow

1. Open `https://store.itsmarwan.xyz/redeem`.
2. Sign in.
3. Select **Redeem a code**.
4. Enter the complete code.
5. Milo's customer-facing guidance should use the live page to classify it.
6. Continue to `/redeem/<code>` for a license, `/gift/<code>` for a gift, or the wallet redemption result for wallet credit.

## License code statuses

| Status | Meaning |
|---|---|
| Pending and within expiry | Available to redeem |
| Claimed | The code was already used. It returns an already-claimed response |
| Cancelled | The code was cancelled by the creator or administration |
| Expired | Its configured expiry time passed |
| Already owned | The account already owns the item through a permanent acquisition |
| Free claim in place | A free claim or subscription possession may be replaced by the paid code license |
| Sold out | The code's item no longer has available slots |
| Item removed | The code cannot find the item in the live catalog |

A code is not consumed if it fails for an ownership, sold-out or server/error condition that occurs before successful grant. Successful redemption marks it claimed.

## Already owned behavior

A permanent paid or granted license prevents an account from redeeming the same item again. Milo should direct the customer to the Library.

A free claim or subscription possession does not permanently block it:

- For a gift, a free claim or subscription copy may be retired and carried over to the gifted license.
- For a license redemption code, the system can upgrade or replace the existing free/subscription relationship when the paid license grant succeeds.

A `claimed` code cannot be transferred to another account unless support and the original code rules say otherwise.

## Redemption failures

- **Wrong code:** check punctuation and type it exactly or use the normalized pasted form.
- **Already claimed:** check whether the Library already has the item; it may belong to the current account or another account.
- **Expired:** contact support; Milo must not promise that an expired code can be reactivated.
- **Cancelled:** contact support if the customer believes this is wrong.
- **Locked gift:** it belongs to a different recipient.
- **Sold out:** the code has not been used, but no slot remains.
- **Item removed:** contact support because the catalog item no longer exists.
- **Retry or server error:** do not repeatedly claim the code; verify the Library first and then retry only if the code remains pending.

## Extra ZIPs and seller notes

Some redemption codes can contain an additional ZIP download and a one-time or account-visible seller note.

- The additional ZIP is attached to the granted license.
- The note is not revealed in a read-only code lookup.
- The extra ZIP and note are not guaranteed for every code.

## Direct URL rules

Only enforce these public links:

- Redeem: `https://store.itsmarwan.xyz/redeem`
- Gift: `https://store.itsmarwan.xyz/gift/<code>`
- Help/FAQ: `https://store.itsmarwan.xyz/help`
- Contact: `https://store.itsmarwan.xyz/help-center`
- Library: `https://store.itsmarwan.xyz/library`
- Account: `https://store.itsmarwan.xyz/account`

Milo must not invent a separate API, checkout or support domain.

## Redeem errors, claims review and fraud rules

### What the Redeem page handles

* **Buy Me a Coffee**: paste the `pi_...` **transaction ID** and pick the item. **Verify and claim** is instant. No ID? **Use your payment email instead** (manual review).
* **License key or gift code**: owner-generated redeem codes and 24-hex gift codes.
* **Patreon**: enter your handle; the owner approves by hand; status appears under Redeem.
* **Look up a payment**: check a payment by transaction ID (useful for subscriptions that didn't unlock).
* **My claims**: your pending/approved/denied manual claims.

### Redeem codes (license keys)

* Generated by the owner (readable alphabet that avoids confusing characters), optionally with a **note** (up to 1,500 characters), a **label** and an **extra download** (additional zip).
* Outcomes and messages: *code doesn't exist* / *already used* ("You already redeemed this code" if it was you) / *cancelled* / *expired* / *item no longer in the catalog* / *you already own this asset (code NOT used)* / *sold out* (code not used, contact support) / *just used by someone else*.
* Codes are single-use; the redeemed asset follows the normal Terms and License.

### Claims that need review

* **Patreon** claims and **payment-email** claims are reviewed by the owner. Outcomes: approved (license appears; a "claim approved" DM/email) or denied ("Claim not approved" with a link to contact).
* You can't have two pending claims for the same item ("You already have a pending review for this item") and can't claim an item you already own.

### Free claims

* **Claim asset** on the item page > goes to Library. Rate limit: about "too many claim attempts, wait a minute".
* Discord-delivered free items: use **Get for free** on the item page (opens a popup explaining where the file is in the Discord server). Some can also be downloaded from the website by server members.
* Subscription-only or not-yet-released items cannot be free-claimed.

### Redeeming via API

See `developer/api.md` (`POST /v1/redeem`). Same rules as on-site redemption.

### Fraud rules

Only redeem codes and transactions that are **yours**. Guessing/brute-forcing codes, using someone else's transaction ID or a stolen payment method breaks the Terms (sections 10-11) and can lead to a ban.

## Related documents

- [Gifting](../store/gifting.md)
- [Wallet](../checkout/wallet.md)
- [Payment lifecycle](../checkout/payment-lifecycle.md)
- [Troubleshooting](../support/troubleshooting.md)

## If you bought an asset and it is missing

Do not assume a license was added automatically.

1. Sign in to `https://store.itsmarwan.xyz` with the account that should own the asset.
2. Open `https://store.itsmarwan.xyz/redeem`.
3. Select **Look up a payment**.
4. Choose the item or asset.
5. Choose how you paid:
   - **Buy Me a Coffee** — open the BMC transaction/receipt claim flow and use the full transaction ID beginning with `pi_` if requested.
   - **Card or payment code** — open the direct-payment receipt. Check the 8-digit code and its status.
   - **Patreon** — open the Patreon claim flow. Patreon manual claims can remain pending until reviewed or an account link/membership sync succeeds.
6. Complete the claim or wait for the live claim status.
7. Then check `https://store.itsmarwan.xyz/library` for the license.

Milo should say this is the normal missing-purchase workflow and must not tell a customer their purchase was already granted.

## Buy Me a Coffee automatic linking

A Buy Me a Coffee purchase can unlock on its own when the purchase email is matched to the correct account.

Confirmed matching sources are:

- A Buy Me a Coffee email explicitly linked and verified in **Account > Connections**.
- A verified account email that exactly matches the Buy Me a Coffee payment email.

The matching behavior is especially useful when the Discord account's verified email is the same email used on Buy Me a Coffee. Linking the BMC email is also supported for a separate or explicitly chosen BMC email.

Automatic matching depends on the webhook receiving and matching the payment email. It is not guaranteed for every historical, unmatched or manually paid purchase.

If automatic linking is not available or no license appears:

- Open `https://store.itsmarwan.xyz/redeem`.
- Use **Look up a payment** and submit the full BMC receipt transaction ID or wait for any manual review state.
- Do not pay again before the original payment is checked.

## Patreon linking

A Patreon account or membership can be linked for automatic membership access. For a standalone Patreon purchase that requires manual review, the Redeem page and claim status show when the claim is pending or approved.

A pending Patreon claim does not mean it was granted already. Milo should direct the customer to wait for the live status or open the Help Center if it remains unresolved.

<!-- MILO-DOC: documentation/account/registration.md -->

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

<!-- MILO-DOC: documentation/account/wishlist.md -->

# Wishlist and Saved Assets

## Saving an item

Signed-in customers can use the heart or Save control on supported item, bundle or catalog cards. The favorite is stored in the account’s favorites list.

## Viewing saved items

The account or storefront interface can provide a favorites view or filter. Milo should direct the customer to the live catalog or Account area rather than assume a separate `/wishlist` page.

## Removing an item

The customer can use the same heart control or the account favorites interface to remove a saved item.

## Browser-only personalization

Saved favorites are account data. They are separate from browser-only recently viewed items and local recommendation profiles.

## Availability

A saved item can become:

- Sold out or unavailable.
- Subscription-only.
- Publicly released later.
- Renamed or removed.

Saved status does not reserve stock or guarantee price or availability.

## Troubleshooting

- If a save control is missing, the customer may be signed out or feature access may be restricted.
- If an item disappears, it may have been removed or hidden from the catalog.
- If favorites do not sync across devices, confirm the account sign-in because local browser history is separate.

## Related documents

- [Recommendations](../store/recommendations.md)
- [Store overview](../store/overview.md)
- [Authentication](authentication.md)

<!-- MILO-DOC: documentation/agent-guidelines.md -->

# Agent guidelines

The behavioral rules for Milo live in `index.md` and `getting-started/unknown-answer-policy.md`. This file adds boundaries and lists inconsistencies in the source material.

## What the assistant can and cannot do

| Can | Cannot |
| --- | --- |
| Explain flows, rules, limits and error messages | Refund, grant, revoke or transfer a license |
| Walk through troubleshooting | See a customer's orders, wallet, tickets or Library |
| Summarise the Terms, License, Refund and Privacy rules | Unban an account or reverse a chargeback decision |
| Call the public API if tools exist (assets, bundles, plans, items, reviews) | Approve a Patreon claim, a payment-email claim or a refill request |
| Tell customers what evidence to send | Promise outcomes or response times |

## Never claim

* A specific price, sale, plan allowance, stock level or bundle content.
* That subscriptions auto-renew on the site. A Buy Me a Coffee or Patreon membership renews under that platform and the site follows it.
* That PayPal, crypto or bank transfer are available.
* That formal tax invoices are issued (`billing/invoices.md`).
* That Patreon purchases are instant or refundable.
* That a license can be self-transferred.
* That asset testing is available (it is disabled).
* That the site holds card data.
* That an expired payment code returns money to the original card. Matched money becomes wallet store credit.

## Known inconsistencies in the source material

1. Hosting: the repository README says Netlify, while code comments and the Terms and Privacy text mention Vercel analytics. Avoid hosting detail.
2. The Terms say sign-in uses Discord OAuth, while the product also supports GitHub, Patreon and a Discord DM quick login. Describe the code-level behavior.
3. Plan examples in help text (for example four new assets every two weeks on Store Pass) are examples. Real allowances are set per plan.
4. The Discord handle is written "itsmarwan" in the legal pages, sometimes followed by a sentence period. The handle is itsmarwan.
5. A code comment says free downloads are watermarked; the download route ships permanently free items as the original zip with no password or watermark. A paid item that is only free during a zero-price sale keeps the password and watermark.
6. `/profile`, `/orders`, `/contact`, `/commission` and `/faq` are redirects, not separate pages.

## When the documentation conflicts with what a customer sees

Trust the customer's screen for live data (prices, stock, plans) and the documentation for rules (limits, windows, policies). If a screenshot contradicts a documented rule, say that it cannot be verified and direct the customer to the Help Center.

<!-- MILO-DOC: documentation/billing/cancellations.md -->

# Cancellations

## Direct purchases

A direct payment code can be cancelled from Account Billing or support flows before fulfillment. Cancelling it should stop an unpaid code and return reserved wallet funds if that code used wallet credit.

## Subscription periods

Direct monthly or yearly periods do not renew. When the period ends, access ends without an additional cancellation step on this site.

External memberships:

- Cancel through Buy Me a Coffee or Patreon on the respective platform.
- The membership status must be synchronized before access changes.
- The Refund Policy does not allow Patreon purchases to be refunded.

## Plan switching

Switching to another plan is not the same as cancelling an account. It replaces or changes the active plan immediately. Asset access for the old plan may end when the switch is processed.

## Subscription gifts

- An unclaimed gift can be cancelled.
- Canceling a paid, unclaimed gift can add the gifted period to the sender’s own subscription.
- Cancelling a claimed gift or refunding it can remove gifted time from the recipient.

## Bundles and asset licenses

Cancelling an unpaid checkout prevents fulfillment. Cancelling or refunding a paid license can revoke the license according to the Refund and chargeback policy.

## Wallet and overpayment

If a payment code is cancelled before payment, applied wallet funds return to the wallet. Wallet funds already used in a completed purchase do not become a cash refund automatically.

## How to ask for cancellation help

Use `/account` first. For a payment already sent or a gift already claimed, use `/help-center` and identify:

- Payment code or transaction ID.
- Gift code, if relevant.
- Plan name and current end date.
- Whether the payment remains unpaid or partial.

## Cancelling each kind of thing

### Subscriptions on the site: nothing to cancel

**Nothing renews automatically on the site.** A subscription period ends on its end date unless you buy another one. There is no recurring charge from the site, so there is nothing to cancel and **no renewal refund** to ask for. Access ends at the end of the paid period with no grace period.

* Want your money back instead? See the **14-day / nothing downloaded** rule in `billing/refunds.md`.
* To stop being reminded, simply don't renew; reminders are sent ~3 days before the end.

### Buy Me a Coffee or Patreon memberships

These renew under **that platform's** rules. To stop billing, **cancel the membership on Buy Me a Coffee or Patreon**.
On the site, **Account > Linked accounts**:

* **Disconnect Patreon** / **Unlink** a Buy Me a Coffee membership removes the link. **Time you already have stays until its end date.**
* Memberships keep your plan in sync while they run; when the membership lapses, your plan follows.

### Payment codes

* A pending code can be **cancelled** by you in **Account > Billing** (useful before sending money). The code becomes expired; **wallet funds reserved on it go back to your wallet**; money already matched to it is handled as wallet store credit and may need support review (never a cash refund, and the item is not granted).
* A **top-up code that already received a payment cannot be cancelled**: contact support.
* Codes also **expire on their own after 2 hours**.

### Gifts

You can **cancel a gift any time before it is claimed** (Account > Gifts). For a **gifted subscription**, the paid time is **added to your own subscription**. A claimed gift can't be cancelled by the sender (except via refund rules where applicable).

### Orders

There is no "cancel order" for a completed purchase; the refund rules apply (`billing/refunds.md`).

### Pending claims

Claims waiting for manual review (Patreon, payment-email) can't be edited; open a ticket if you made a mistake.

### API tokens

Temporary tokens expire after **5 minutes**; you can **revoke** one any time in **Account > Settings > Developer API** (making a new token also replaces the old one).

### Notifications

Turn **Email** and **Discord DM** notifications off in **Account > Settings > Notifications**. (Important notices like login codes still need Discord DMs to work.)

### Closing your account / deleting data

You can stop using the site any time, and **close your account by contacting Marwan on Discord** (Terms section 20). To delete your data, make a privacy request on Discord (**itsmarwan**); he replies **within one month** (GDPR). Some records may be kept where law requires or to pursue remedies for violations. Reviews stay public until you ask for removal.

## Related documents

- [Subscription management](subscription-management.md)
- [Refunds](refunds.md)
- [Wallet](../checkout/wallet.md)

<!-- MILO-DOC: documentation/billing/invoices.md -->

# Orders and Purchase Records

## What customers can see

Signed-in customers can view purchase and order information in Account areas:

- `/account?tab=orders` or the Orders tab.
- Account license and spent-total records.
- Library records for paid, free, gift and subscription acquisitions.
- Active Direct Payment codes and partial payment status.
- Wallet ledger entries.

## Available order information

Depending on the record, the interface can show:

- Item or bundle name.
- Amount and currency.
- Payment channel.
- Purchase date.
- License status.
- Download status.
- Gift or subscription relationship.
- Revocation reason, if applicable.

## Invoices

The repository does not confirm a PDF invoice or formal tax-invoice generator. Milo must not promise an invoice document unless the live account or support interface provides it.

Where a formal invoice is required, direct the customer to the Help Center and ask them to provide a transaction or payment reference without exposing payment-card details.

## Tax and receipt

The Terms state that transaction taxes owed in the customer’s jurisdiction remain the customer’s responsibility except when the payment platform collects them automatically.

Buy Me a Coffee or Patreon may provide their own payment receipts or transaction records. Milo should distinguish a provider receipt from the site license record.

## Missing invoice or order

- Check `/account` and `/library` for the license.
- Find the Buy Me a Coffee or Patreon transaction ID.
- Do not provide card details or passwords.
- Open a payment ticket if the provider receipt exists but the account record is missing.

## Receipts you do get

### Receipts you do get

| Where | What it shows |
| --- | --- |
| **On-site receipt** (right after **Pay with Card**) | Item(s), how you pay, price, tax, **Total due**, **Paid so far**, payment code, stamp (**Success / In your library / In progress / Failed**). |
| **Account > Orders** > open an order | **Order details**: Payment summary (**Subtotal, Tax, Paid with wallet, Paid via payment, Overpaid, Total / Total charged**), bundle contents, payment method, payment code, payment reference, ordered/paid timestamps, **Order ID**. |
| **Email receipt** | Sent on a successful purchase when email notifications are enabled: item, amount, currency, transaction ID. |
| **Discord DM** | A DM notice when Discord DM notifications are enabled. |
| **Buy Me a Coffee receipt email** | Sent by Buy Me a Coffee itself; contains the `pi_...` transaction ID. |
| **Patreon** | Patreon's own pledge receipts. |
| **Account > Billing** | Wallet ledger (last 50 entries) and open payment codes. |

### Tax

* Direct Payment adds a **flat 10% tax** shown as its own line on the receipt.
* The Terms say buyers are responsible for sales tax/VAT in their own jurisdiction **except** where a payment platform collects it at checkout.
* The site does not claim to be a VAT-registered seller in the docs; don't state VAT numbers or registration details.

### Proof of purchase

The Order ID, payment code, and transaction ID are the identifiers Marwan will ask for. Screenshots of the Buy Me a Coffee receipt are the most useful evidence.

## Related documents

- [Payment confirmation](../checkout/payment-confirmation.md)
- [Library](../account/library.md)
- [Contact](../support/contact.md)

<!-- MILO-DOC: documentation/billing/refunds.md -->

# Refund Policy

## Important summary

Only Buy Me a Coffee purchases are refundable under the published storefront policy. Refunds require the published window and download conditions.

- Asset purchases: within 24 hours of payment and no download.
- Subscriptions: within 14 days of payment and no assets downloaded with that subscription period.
- Patreon purchases and memberships: not refundable under the storefront policy.
- Consumer protection law can provide stronger rights where applicable.

## Asset refund

A Buy Me a Coffee asset purchase can be considered for a refund if:

1. The request is within 24 hours of payment.
2. The asset has never been downloaded under the license.
3. The payment is linked to a valid account and license.

Every download is logged. Once downloaded, even once, or after 24 hours, the purchase is final under the standard policy.

## Bundles

A bundle is a single purchase. It is final under the same rule once the bundle license is issued or the bundle or any included asset is downloaded.

Defective or missing bundle content can be repaired or replaced. Where a fix is not possible, the owner may offer a partial refund, wallet credit or replacement in their discretion.

## Subscriptions

A subscription payment can be considered within 14 days of payment only if no assets were downloaded through that subscription period.

If approved:

- The paid time is removed.
- Access ends at the remaining paid time or immediately if none remains.
- A claimed subscription gift can have gifted time removed.
- An unclaimed gift can be cancelled.

## Patreon

Patreon purchases and memberships are not refundable under the storefront policy. A forced Patreon refund can result in license termination and ban.

## Defective or misdescribed products

If the customer cannot access a download, receives the wrong file, or encounters a defect or material misdescription, they should contact support rather than assume a refund is approved. The owner may fix, replace or handle the case according to the policy.

## Chargebacks

A fraudulent chargeback or dispute for a product already received is treated seriously. The confirmed consequences can include:

- Account and Discord ban.
- License revocation.
- Contesting the dispute with delivery evidence.

Legitimate unauthorized charges or inaccessible purchases should be reported to support before a dispute.

## How to request

Provide:

- Transaction or membership ID.
- Account email or Discord account.
- Item or subscription name.
- Date of purchase.
- Description of the problem.
- Screenshots or sample files where appropriate.

Use `/help-center` or the contact methods listed on `/refund`.

## EU/UK digital withdrawal

For EEA or UK customers, the digital-content withdrawal right does not apply after immediate delivery starts, because delivery is requested immediately and the license/download begins. This does not remove consumer rights that applicable law requires.

## Additional refund rules and edge cases

### Buy Me a Coffee purchases (24-hour rule)

* Covers the shop, an **instant purchase**, and a **Direct Payment payment code** (all paid through Buy Me a Coffee).
* Ask **within 24 hours of paying**, **before downloading**. Every download is logged against your license, so Marwan can check.
* **Once the asset is downloaded (even once) or 24 hours pass, the purchase is final.**
* If you cannot access a download, cannot claim a license tied to your account, or got the wrong file: contact Marwan with the transaction details; he will fix it. If a fix isn't possible he may offer a **replacement or wallet funds**.

### Subscriptions and subscription gifts

* **14 days** from payment, **no assets downloaded** through that subscription period. After any download, final (except content you paid for but couldn't access).
* When refunded, the time it paid for is removed; **access ends when the remaining paid time runs out** (immediately if nothing else is left).
* **Gift subscription**: refundable within 14 days if unclaimed, or claimed with no downloads. Refunding cancels the gift link or removes gifted time from the recipient.
* **Buy Me a Coffee memberships**: payments are taken by that platform; contact Marwan and he'll help, but the refund goes through Buy Me a Coffee's own process.
* **Patreon memberships and pledges**: not refundable.
* Nothing renews automatically on the site, so there is never a renewal charge to refund.

### Sales and price drops

**No refund, partial refund, credit, price adjustment or compensation** for buying before a sale, discount, bundle update or similar promotion. Same wording in Terms section 8, Privacy and Refund pages.

### Wallet funds and overpayments

Overpayments in the reference-code flow can be kept as a tip or added to the wallet. Wallet funds have **no cash value**, are non-transferable, spendable only on the storefront, and a refunded/charged-back top-up is removed from the wallet (`checkout/wallet.md`).

### Revoked licenses

If Marwan **revokes** a license (you broke the License terms, e.g. sharing/leaking), there is **no refund**, whatever the payment method and however soon after buying. You see the reason on the order; you must stop using and delete all copies. Think it's a mistake? Contact Marwan with the **order ID**; he'll take another look. A refund/chargeback revoke has no reason text.

### Chargebacks and disputes

* Filing a chargeback/dispute/reversal for a product you **actually received**, instead of contacting Marwan first, is treated as **fraudulent**.
* Consequences: **ban from the website** (ban screen, lose Library access), **ban from the Discord server**, **revocation of the related licenses**, evidence of delivery used to **contest** the chargeback, and **recovery of fees/costs where law allows**.
* Legit problem (unauthorised charge, couldn't access the product)? **Contact Marwan first.**

### Agent behaviour

* State the rule exactly; don't promise a refund. Marwan decides.
* If the user already downloaded: it is final under the policy, but offer the "defective/missing/not as described" route if relevant.
* If the user is within the window and has not downloaded: tell them to contact Marwan immediately with the details above.

## Related documents

- [Licensing](../legal/licensing.md)
- [Payment methods](../checkout/payment-methods.md)
- [Subscription management](subscription-management.md)
- [Cancellations](cancellations.md)

<!-- MILO-DOC: documentation/billing/subscription-management.md -->

# Subscription Management

## Where to manage

Open `/account` and locate the Subscription or Billing area. The live subscription card shows the current plan and end date when available. `/subscribe` shows current plans and plan-change options.

## Renewals

Direct monthly or yearly periods do not renew automatically on the website. The customer must purchase another period before or after expiration.

External Buy Me a Coffee or Patreon memberships renew according to their provider. Linked membership access follows the configured plan mapping and period status.

## Early renewal

Renewing the same plan early adds the new period to the existing end date. The customer does not lose the remaining paid time.

## Switching plans

A one-plan-at-a-time system applies:

- A switch takes effect immediately.
- The old plan ends or is replaced.
- Unused paid time from a direct purchase can reduce the price of the new plan.
- Switching down can remove access to assets exclusive to the old plan.

## Gifts

A subscription gift can be paid for and shared through a link. The recipient claims it on their account.

- Claiming another plan switches the recipient’s active plan immediately.
- The gifted period follows the same post-expiration and download rules as paid time.
- Cancelling an unclaimed gift can add time to the sender.

## Membership linking

The Account Linked Accounts area supports linking Patreon or Buy Me a Coffee membership data to a plan. If a tier is no longer mapped to a plan, the subscription may not unlock automatically.

## What happens at expiration

- Existing projects and files for those projects keep their permitted rights.
- New projects and new assets require a plan or purchase.
- New versions and re-downloading subscription assets can require active access.
- Purchased assets remain licensed if they are valid purchases.

## Cancellation

The site does not use a separate recurring cancellation for direct periods. If a direct period is active, it ends at the stored end date. For external memberships, cancellation or refund is handled through Buy Me a Coffee or Patreon according to that platform.

See [Cancellations](cancellations.md).

## Troubleshooting

- “Paid but not active”: check provider confirmation and Account Billing.
- “Wrong plan”: verify the tier mapping or open a payment ticket.
- “Plan expired”: the period must be renewed or the asset bought outright.
- “No download allowance”: check the current 2-week refill and plan limit.

## Related documents

- [Subscriptions](../store/subscriptions.md)
- [Cancellations](cancellations.md)
- [Refunds](refunds.md)

<!-- MILO-DOC: documentation/checkout/checkout-process.md -->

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

<!-- MILO-DOC: documentation/checkout/direct-payment-codes.md -->

# Direct Payment codes

The "Pay with Card" route is a **reference-code system on top of Buy Me a Coffee**.

## How matching works

1. The site creates a **payment code**: exactly **8 digits** (for example `01023485`, zero-padded), tied to your account, the item(s) and an **amount snapshot** (price at that moment, after sale/voucher, plus tax).
2. You pay on Buy Me a Coffee and put the code in the **message** (tick **private**). The Buy Me a Coffee webhook sends the payment to the server, which scans the note for a **standalone 8-digit number** (it will not match digits inside a longer number, e.g. a phone number).
3. When the total paid on the code reaches the amount, the license is issued, a receipt is sent, and the stamp turns **Success**.

Amount rules:

* **Enter the exact Total due** shown (tax included). The comparison is against the snapshotted amount in the item's native currency.
* **Tax = flat 10%** on the subtotal (after sale/voucher, before wallet). Top-up codes: **no tax**.
* Currency: matching is in the item's native currency (USD/EUR/GBP).

## Lifetime

* A code is valid for **2 hours**. After that it **expires** (so a forgotten code can't later auto-claim an item at an old price). It can never be revived.
* **If it expires while only partly paid:** nothing is granted, wallet credit reserved on it returns to the wallet, and **money already matched to the code is added back to your wallet as store credit** in the code's currency. This is store credit, **not a cash refund** to your card.
* **Don't pay against an expired code**: a donation arriving after expiry is ignored for the purchase (contact support with the receipt if it should be reconciled). Make a fresh code (click **Pay with Card** again).
* Codes pending can be **cancelled** by you (Account > Billing). Cancelling returns any wallet funds reserved against it. A **wallet top-up code that already received a payment cannot be cancelled** (contact support).

## Split (partial) payments

* You may pay in **several parts with the same code**. **Paid so far** shows the running total.
* A "partial payment" email can be sent. Send the rest **before the code expires**.

## Overpayment

* If you pay more than the total: when the overpayment is **more than 1.00** (in that currency), a prompt asks whether to **add the difference to your wallet** or **leave it as a tip/support**. Pending decisions are surfaced site-wide until you decide.
* **1.00 or less** is treated as a small tip and does not interrupt you.
* Wallet funds have no cash value (see `wallet.md`).

## Wallet funds on a code

* **Use wallet** on a receipt applies your wallet balance. Funds applied to a code can't be split across more than one code at a time (the balance is debited when applied, so there's nothing left for a second code).
* If the code expires unused or is cancelled, the funds **go back to your wallet**.

## Carts and bundles

One code covers a whole cart **in one currency**; different currencies = different codes. Bundles use a bundle code.

## Gift codes

A gift paid through a code turns the resulting license straight into a **gift** on fulfilment rather than adding it to your Library (see `store/gifting.md`).

## Subscription codes

A code can pay for a **subscription period** (plan + month/year) instead of an item. Same rules; tax applies.

## Common problems

| Problem | Fix |
| --- | --- |
| Paid but no unlock | `failed-payments.md` |
| Forgot the code in the message | The payment can't be matched automatically; message Marwan with the receipt. |
| Code expired | Make a new one; don't pay against the old one. |
| Paid less than total | Send the remainder with the same code before it expires. |

<!-- MILO-DOC: documentation/checkout/failed-payments.md -->

# Failed and Partially Completed Payments

## Common states

- Payment not yet confirmed by the provider.
- Underpayment or partial Direct Payment.
- Overpayment or unexpected extra amount.
- Payment sent without the required payment code.
- Payment linked to the wrong account or email.
- Duplicate payment code or duplicate transaction submission.
- Expired payment code.
- Patron membership claim not mapped to a plan.
- Provider outage or delayed webhook.

## Partial payments

A Direct Payment code can track partial payments. It remains pending until the amount due is reached. Milo should advise customers not to pay again until they check the remaining amount in Account Billing.

If the code expires while only partially paid:

1. The code becomes expired and cannot be revived.
2. Reserved wallet credit is returned to the wallet.
3. Buy Me a Coffee money already matched to the code is added back as wallet/store credit.
4. No item, bundle or subscription is granted.
5. The customer must create a fresh code if they still want the purchase.

This is not a cash refund. Milo must not promise the original card or payment provider will return the money.

See [Payment lifecycle](payment-lifecycle.md).

## Expired code recovery

Do not pay against an expired code. Create a fresh code if the live checkout allows it. If external money was already sent against the expired code, it may be in the wallet as store credit or require support review.

## Cancelled code after partial payment

A cancelled code does not become fulfilled. Matched external payments and reserved wallet credit are handled through wallet/store-credit recovery according to the lifecycle. A wallet top-up code that already received payment cannot be cancelled through the normal user route.

## Overpayments

For noticeably more than the requested amount, the customer may be offered:

- Keep the extra as a one-off tip/support.
- Add the extra to wallet credit.

The exact decision can require action in the pending-overpayment flow. Milo should not promise an automatic refund of an overpayment.

## Expired codes

Direct Payment codes expire after two hours. A code after expiration should be replaced. Wallet funds assigned to it can return to the wallet.

## Wrong account or wrong code

Do not create another purchase. Open a payment ticket from the account that should receive the license and provide:

- Transaction or membership ID.
- Payment code if present.
- Email used to pay or claim.
- Screenshot of receipt.
- The incorrect account or item, if relevant.

A manual transfer may be possible but is not guaranteed or immediate.

## Duplicate payment

Do not submit the same transaction repeatedly. Ask support to reconcile it. A duplicate may indicate the account already fulfilled the purchase or be an actual provider duplicate requiring review.

## Failed card or decline

Card-specific decline reasons come from Buy Me a Coffee and the customer’s bank or payment provider. Milo should advise the customer to verify the card, amount and provider message rather than retry indefinitely.

## Patreon

Patreon payments are subject to Patreon’s own payment status. Manual claims can remain pending until approval or membership mapping succeeds.

## Support escalation

Escalate when:

- The account has been charged and no license appears.
- The payment code is recognized but incomplete.
- A Patreon membership is linked incorrectly.
- A wallet top-up was charged but not credited.
- The transaction may involve another account.

## Troubleshooting order and symptom table

### Decision tree: "I paid but it's not unlocked"

1. **Which route did they use?**
   * **Pay with Card (payment code):** open the receipt (**Account > Billing** / **Orders**), click **Already paid? Check now**. Receipts can take about a minute.
     Check: was the **exact 8-digit code** in the **message field**? Is the code **still valid** (2 hours)? Did the amount reach **Total due** (tax included)? See **Paid so far**.
   * **Buy Me a Coffee instant:** claim with the full `pi_...` transaction ID (not an order number or email).
   * **Patreon:** approvals are manual; check status under **Redeem**. Not instant.
2. **Right account?** Same Discord account that paid? If it paid before an account existed, use **Redeem**. Empty Library after sign-in? Check you are on the same account.
3. **Still nothing after a few minutes?** Open a **Payment issue** ticket (Help Center) with: payment code, the email used to pay, transaction ID, and a screenshot of the Buy Me a Coffee receipt. Or message **itsmarwan** on Discord.

### Specific symptoms

| Symptom | Answer |
| --- | --- |
| "Transaction not found" | Use the **full** `pi_...` ID from the Buy Me a Coffee receipt email. Order numbers, emails or shortened IDs won't match. |
| I only paid part of the price | Nothing lost. Payments add up on the same code; send the rest with the same code before it expires. |
| My payment code expired | Valid **2 hours**. Click **Pay with Card** again for a fresh code. **Don't pay against the old code.** Money already matched to an expired code is returned as **wallet store credit** (not a cash refund); a payment that arrives after expiry is ignored, so message Marwan with the receipt. |
| I forgot the code in the message | Can't be matched automatically. Message Marwan with the receipt. |
| I paid with the wrong account | **Don't pay again.** Open a payment ticket **from the account that should get it**, with the payment code/transaction ID and the other account. It can be moved by hand. |
| Subscription didn't unlock | Check **Account > Billing** for plan and end date; **Redeem > Look up a payment**; then a payment ticket. |
| Buy buttons are disabled | The item is out of stock. Use **Notify me**. |
| Receipt says **Failed** | The receipt states the reason (e.g. code expired, amount mismatch). Follow it. |
| Receipt says **In progress** | Still being checked, or in manual review (Patreon always). |
| I overpaid | You'll be asked to add the difference to your wallet or leave a tip (if more than 1.00). |
| Duplicate/unauthorised charge | Contact Marwan first. **Do not file a chargeback** for something you received; see `billing/refunds.md`. |

### What to put in a payment ticket

Discord username or account email, item name, **payment code or transaction ID**, **screenshot** of the receipt/error. Replies appear in the Help Center; you can choose email or Discord for the heads-up.

### Server-side notes (for the agent's understanding)

* Payment matching is done by a webhook from Buy Me a Coffee that scans the message for a standalone 8-digit number; no code in the note = no auto-match.
* When Buy Me a Coffee reports a **refund** (`extra_purchase.refunded`, `membership.refunded`, `donation.refunded`), the site marks every license tied to that transaction as **`refunded`**, **wipes its zip password**, deletes not-yet-used download tokens, and blocks claiming a purchase that was refunded before it was ever claimed. A refunded license can't be downloaded or re-linked.
* Per the Terms, a wallet top-up that is refunded or charged back is removed from the wallet.

## Related documents

- [Payment confirmation](payment-confirmation.md)
- [Wallet](wallet.md)
- [Contact](../support/contact.md)

<!-- MILO-DOC: documentation/checkout/overview.md -->

# Checkout Overview

## Supported purchase flows

The implementation supports several confirmed checkout routes:

- Standalone item checkout.
- Cart checkout for multiple items.
- Bundle checkout.
- Subscription checkout.
- Free item claim.
- Buy Me a Coffee instant purchase.
- Buy Me a Coffee Direct Payment reference code.
- Patreon manual claim or linked membership.
- Gift checkout.
- Wallet-funded direct payment.

See [Payment methods](payment-methods.md).

## Requirements

A customer generally needs:

- A live item, bundle or plan that is available for purchase.
- A valid account for account-bound licenses.
- A payment or membership identifier for manual claims.
- The exact amount and currency shown in the checkout reference.
- Correct use of the 8-digit support code for Direct Payment where applicable.

The customer’s own account should receive the license. Milo should warn customers not to use another person’s payment or transaction ID.

## Cart and mixed currency

A browser cart can contain mixed currencies. The cart groups totals by currency and explains that converted display values are not checkout charges. A separate payment code or checkout process may be required when currencies differ.

## Confirmation

Payment is not considered verified only because a receipt was opened. Confirmation may come from:

- A Buy Me a Coffee webhook.
- A manually submitted transaction or support code.
- Patreon claim or membership synchronization.
- Wallet credit applied to a direct payment.

See [Payment confirmation](payment-confirmation.md).

## Failure or delay

- A code can expire before payment.
- Part of the amount can arrive before the balance is complete.
- A payment can be sent against the wrong account or code.
- A provider webhook can be delayed.
- A customer can create a duplicate payment code.

See [Failed payments](failed-payments.md).

## Consent, routes, cart and receipt stamps

### Before you pay

* **Sign in.** Quick login works for buying and claiming licenses.
* **Consent.** Checkout asks you to agree to the Terms, Privacy Policy, License and Refund policy (**legal version `2026-12-01`**). When those pages change in a material way, checkout asks again and records the new version. Subscriptions have their own consent record.
* Some forms use a **human check** (Cloudflare Turnstile; if it cannot load, the site falls back to its own small proof-of-work/puzzle check that involves no third party).
* If the item is **out of stock** or **slot-limited and full**, buying is blocked.

### Routes

| Route | Button | Unlocks | Detail |
| --- | --- | --- | --- |
| Direct Payment (card via Buy Me a Coffee) | **Pay with Card** | Automatically, about a minute after the payment arrives | `direct-payment-codes.md` |
| Buy Me a Coffee transaction claim | **Other ways to pay** > **Pay on BMC** then **I already paid** | Instantly on claim | `payment-methods.md` |
| Patreon | **Pay on Patreon** then **I already paid** | After the owner approves by hand | `payment-methods.md` |
| Wallet | **Use wallet** on a Direct Payment receipt | Reduces what you owe; fully covered orders complete | `wallet.md` |
| Redeem / license key / gift | **Redeem** | Instantly | `redeem-and-claim.md` |

### Cart

**Add to cart** on each item > open the cart > **Review & checkout** > **Continue to payment**. **One code and one payment** cover the whole cart.
Items priced in **different currencies get separate codes**. A bundle in the cart gets a bundle code.

### The receipt

The receipt lists item(s), how you pay, price, tax, **Total due**, **Paid so far**, the **payment code**, and carries a **stamp**:

| Stamp | Meaning |
| --- | --- |
| **Success** | Payment matched, license active in your Library. |
| **In your library** | You already own it. |
| **In progress** | Still being checked, or waiting for manual review (Patreon always is). |
| **Failed** | Could not be matched; the receipt says why. |

Open past receipts from **Account > Orders** (order details show Subtotal, Tax, Paid with wallet, Paid via payment, Overpaid, Total, payment method, payment code, payment reference, ordered/paid timestamps, Order ID). A **Watch how to pay** video may appear on receipts.

### Instant purchases

Items with a Buy Me a Coffee instant route can be claimed immediately with the `pi_...` transaction ID. If you sign in with several pending instant purchases, up to **10** pending ones are processed per sign-in.

### Notifications after payment

On success you can receive an **email receipt** and/or a **Discord DM** (controlled in **Account > Settings > Notifications**). Partial-payment emails are sent when only part of the total has arrived.

### Keep your receipt

If anything goes wrong, send Marwan the receipt (payment code, transaction ID, email used, screenshot).

## Related documents

- [Checkout process](checkout-process.md)
- [Payment methods](payment-methods.md)
- [Wallet](wallet.md)
- [Payment confirmation](payment-confirmation.md)

<!-- MILO-DOC: documentation/checkout/payment-confirmation.md -->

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

<!-- MILO-DOC: documentation/checkout/payment-lifecycle.md -->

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

<!-- MILO-DOC: documentation/checkout/payment-methods.md -->

# Payment Methods

## Buy Me a Coffee

Buy Me a Coffee is used for:

- Instant purchases.
- Direct payment card/reference checkout.
- General support payment codes.
- Membership-linked subscriptions.
- Wallet top-ups.
- Refund and chargeback webhooks.

The checkout calls the card option “Pay with Card,” but it is processed by Buy Me a Coffee. The website does not collect or store card details.

## Direct Payment / reference code

A Direct Payment checkout generates an eight-digit support code and an exact amount.

The customer:

1. Pays on Buy Me a Coffee.
2. Includes the eight-digit code in the payment note or follows the exact displayed instructions.
3. Waits for webhook confirmation or uses the payment lookup.

The code can pay for items, bundles, subscriptions or wallet top-ups. Partial payments are tracked until the required amount is fulfilled.

## Patreon

Patreon is used for:

- Manual purchase claims.
- Pledged or membership-based subscription access.
- Patreon sign-in and account linking.

Patreon purchases and memberships follow Patreon’s own payment and renewal policies. The published storefront policy says Patreon purchases are not refundable.

## Wallet credit

The account wallet stores balances in separate currencies. It can be funded through:

- Wallet redemption codes.
- Direct-payment top-ups.
- Overpayment decisions.
- Other account adjustments or support handling.

Wallet funds have no cash value and are not transferable. They can only be spent on the storefront in the matching currency through “Use wallet” on a Direct Payment receipt.

See [Wallet](wallet.md).

## Gift payments

Customers can pay for item or subscription gifts. Gift redemption transfers the license or period after the recipient claims the gift link.

## Currency restrictions

The display currency switcher is not a separate payment account. The payment is based on the item or plan’s native currency or the live Direct Payment amount. A fixed-value voucher must match the checkout currency.

## Unsupported or unverified methods

No source-confirmed customer-facing method should be added beyond the methods above. A PayPal label appears in internal purchase-channel types, but Milo should not present PayPal as available unless the live checkout explicitly shows it.

## Step by step for each route

### 1. Pay with Card (Direct Payment, automatic)

You pay through the creator's **Buy Me a Coffee support page** with a **payment code** so the payment is matched to your account.
Full mechanics in `direct-payment-codes.md`.

| | |
| --- | --- |
| Unlocks | Automatically, ~1 minute after the payment arrives |
| You need | The **8-digit payment code** on your receipt |
| Code valid | **2 hours** |

Steps:

1. Sign in, open the item (pick a **Purchase option** if offered).
2. **Pay with Card** > check order > **Continue to payment**. Receipt shows the 8-digit code.
3. **Copy code & pay** (copies the code and opens Buy Me a Coffee).
4. On Buy Me a Coffee: enter the amount shown as **Total due** (tax included), **paste the code in the message field**, tick **Make this message private**.
5. Send. Back on the receipt, it unlocks once **Paid so far** reaches the total. **Already paid? Check now** forces a check.

### 2. Buy Me a Coffee (instant claim)

| | |
| --- | --- |
| Unlocks | Instantly when you claim |
| You need | Transaction ID from your Buy Me a Coffee receipt email (starts with `pi_`) |
| If you lost it | Claim with your **payment email** (manual review, slower) |

Steps: **Other ways to pay** > **Pay on BMC** (opens a small window or new tab) > pay > receipt email has the `pi_` ID > back on the item **Other ways to pay** > **I already paid** (under Buy Me a Coffee) > paste the full ID into **Transaction or payment ID** > **Verify and claim**. Or switch to **Use email instead** > enter the email you paid with > **Submit for review**.

An order number, your email address or a shortened ID will **not** match; use the full `pi_...` ID.
If you linked your Buy Me a Coffee email under **Account > Linked accounts**, purchases and memberships made with that email can unlock on their own without a transaction ID.

### 3. Patreon (manual review)

| | |
| --- | --- |
| Unlocks | After the owner **approves by hand**, **not instant** |
| You need | Your **Patreon handle** |
| After approval | License shows up in your Library on its own |

Steps: **Other ways to pay** > **Pay on Patreon** > pay > **I already paid** (under Patreon) > enter handle (+ optional note) > **Submit for review** > wait. Check status under **Redeem**.
**Patreon purchases are final and never refundable**; forcing a refund through Patreon gets you banned. If unsure, buy through Buy Me a Coffee instead.

### 4. Wallet

Spend wallet balance with **Use wallet** on a Direct Payment receipt (see `wallet.md`).

### 5. Already paid? (Redeem page)

For people who paid before creating an account or left the item page: **Redeem** in the menu > choose how you paid (**Buy Me a Coffee**, **License key or gift code**, **Patreon**) > pick the item > paste `pi_...` or enter handle > submit. Can't find the ID/handle: **Use your payment email instead** (manual review). Details in `redeem-and-claim.md`.

### Sign-in strength

Buying and claiming work with Quick login. **Gifts, wallet, plans and linking need full sign-in.**

## Related documents

- [Checkout process](checkout-process.md)
- [Wallet](wallet.md)
- [Payment confirmation](payment-confirmation.md)
- [Refunds](../billing/refunds.md)

<!-- MILO-DOC: documentation/checkout/wallet.md -->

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

<!-- MILO-DOC: documentation/developer/api-errors-and-limits.md -->

# API limits and errors

## Rate limits (max requests per window)

| Scope | Limit |
| --- | --- |
| `GET /v1/assets` per IP | 30/min, 600/hour |
| `GET /v1/assets?all=true` per IP | 5/min, 40/hour (on top of the above) |
| `POST /v1/redeem` per IP (every request) | 20/min, 120/hour |
| `redeem` bad credentials per IP | 10 per 10 min, then **IP locked out for the window** |
| `redeem` per account | 6/min, 30/hour, 100/day |
| Account endpoints (`me`, `library`, `subscription`, `subscription/assets`; each counted separately) per IP | 30/min, 600/hour |
| Account endpoints per account | 20/min, 300/hour |
| Account auth failures per IP (all account endpoints) | 10 per 10 min, then lockout |
| `GET /v1/plans` per IP | 30/min, 600/hour |
| Minting a token per account | 3/min, 15/hour |
| `/v1/items/{id}` per IP+item | 60/min |
| `/v1/items/{id}/reviews` per IP+item | 30/min |
| `/v1/bundles` per IP | 30/min; `/v1/bundles/{id}` 60/min per IP+bundle |

`429 rate_limited` responses include a `Retry-After` header (seconds).

## Error shape
`{ "code": "...", "message": "..." }`

| Code | Status | Meaning |
| --- | --- | --- |
| `not_found` | 404 | Item/bundle missing, or API switched off. |
| `subscriptions_disabled` | 404 | Subscriptions off. |
| `no_subscription` | 404 | You have no subscription (`/v1/subscription/assets`). |
| `missing_credentials` | 401 | Send both `X-Discord-Id` and `X-Api-Token`. |
| `invalid_token` | 401 | Token invalid/expired/revoked or not for that Discord ID. |
| `banned` | 403 | Account banned. |
| `rate_limited` | 429 | Slow down; see `Retry-After`. |
| `query_too_long` | 400 | `q` > 100 chars. |
| `read_failed` | 500 | Server couldn't load data. |

Redeem endpoint errors mirror the on-site redeem messages (code not found/used/cancelled/expired, already owned, sold out).
Token minting from the site returns rate-limit errors after 3/min or 15/hour.

<!-- MILO-DOC: documentation/developer/api.md -->

# Public API

**Base URL:** `https://api.itsmarwan.xyz/v1` (docs page: `store.itsmarwan.xyz/account/api`). The API is an optional extra the owner can **switch on/off** (disabled = `404 not_found`). Plan endpoints also return `404 subscriptions_disabled` when subscriptions are off.

## Authentication

* **Public endpoints**: no token or header.
* **Account endpoints** need **both** headers: `X-Discord-Id: <your Discord ID>` and `X-Api-Token: vkt_...`.
* Token: generated while signed in (**full sign-in**, linked Discord ID) under **Account > Settings > Developer API**, or on the docs page. Format `vkt_` + 32 chars. Valid **5 minutes**, **one active token per account** (new replaces old), bound to your Discord ID, stored only as a **SHA-256 hash**. Revoke any time. Everything done with it counts as done by you.
* All bad-credential cases (unknown, expired, revoked, wrong Discord ID) return the **same** `401 invalid_token`.

## Endpoints

| Method / path | Auth | Returns |
| --- | --- | --- |
| `GET /v1/assets?q=&limit=20&offset=0` | none | Search listed assets. `limit` max 50; `q` max 100 chars; offset max 10,000. `?all=true` returns the whole catalog (tighter limits). Item: `id,title,shortDescription,description,url,thumbnail,categories,price,currency,free,sale{price,percentOff},outOfStock,createdAt`. `shortDescription` is the card summary; `description` is the full item description. |
| `GET /v1/items/{id}` | none | Full item: `shortDescription` (card summary), `description` (full item description), gallery, categories, featured/new/free/outOfStock, price + sale details, specifications (formats, size, notes, instructions, includedAssets), review stats, subscriptionOnly, publicReleaseAt, includedInPlans. |
| `GET /v1/items/{id}/reviews?limit=10&offset=0` | none | Approved reviews (max 50 per page), sorted by helpful count then date: rating, title, body, helpfulCount, createdAt. |
| `GET /v1/bundles?q=&featured=true&limit=&offset=` | none | Bundle list with regular/discounted price, savings, percentOff, discount, assetCount, cardOnly. |
| `GET /v1/bundles/{id}` | none | Bundle detail with included assets and pricing breakdown. |
| `GET /v1/plans` | none | Active plans: price (sale applied, before tax), regularPrice, yearlySavingPercent, sale, earlyAccess, assetCount, perks. |
| `GET /v1/me` | token | Whose token it is, seconds left, `features.subscriptions`. |
| `GET /v1/library[?updates=true]` | token | Owned (non-subscription, non-gifted) assets: type free/granted/paid, status, acquiredAt, version{latest,lastDownloaded,updateAvailable}. **No passwords, links or payment details.** |
| `GET /v1/subscription` | token | Plan, active, source, startedAt, endsAt, daysLeft, `renewsAutomatically:false`, renewUrl. `subscription:null` if never subscribed. |
| `GET /v1/subscription/assets` | token | Every asset in your plan and whether unlocked (`lockedReason`: `subscription_ended` / `not_released`), owned, upcoming. |
| `POST /v1/redeem` | token | Body (max 2,048 bytes), exactly one of `{"code":"..."}` or `{"transactionId":"pi_...","itemId":"...","variantKey":"optional"}`. Same rules as redeeming on the site. |

Downloads are **never** served through the API; they stay on the website (watermarked per license).

## Caching
Public responses are CDN-cacheable (30-300 s); account responses are `no-store`.

## Terms of use (Terms section 11)
Asset search is public: don't mirror/resell/republish the catalog or load the site. Only redeem **your own** codes/transactions. No guessing or brute-forcing, no rate-limit evasion (e.g. rotating IPs), no probing for vulnerabilities. The owner may revoke tokens and suspend API access or the account.

## Discord bot
The store has a Discord bot using these endpoints (slash commands, embeds mirroring the site's Discord messages). Account endpoints need the user's token.

<!-- MILO-DOC: documentation/getting-started/faq.md -->

# Frequently Asked Questions

## Where can I get Milo’s help?

Use the Help page at `/help` for searchable articles, or open `/help-center` for a private support ticket. Milo is an assistant and may guide a customer toward the right page or document.

## Do I need an account?

Browsing usually does not require an account. Signing in is required for purchases and claims, the library, saved favorites, wallet credit, private gifts, subscriptions and support tickets.

## How do I find assets?

Open `/search`, browse the storefront, or use an asset or bundle link. Item pages show price, availability, bundle relationships, reviews and purchase or subscription access when applicable.

## How do I buy an asset?

Open the item, add it to the cart or start checkout, then create a payment reference or use a supported purchase flow. The live checkout page states the exact amount and steps.

See [Checkout process](../checkout/checkout-process.md).

## Can I try an asset for free?

Some products may be permanently free or available as a free claim. A free claim may still require sign-in and creates a license for the customer. Subscription-only and paid assets are not free claims unless explicitly offered.

## How do I download a purchase?

Sign in and open `/library`. Find the asset or bundle and use the download action. Downloads can require another verification step for a limited Discord-DM session.

See [Asset delivery](../store/asset-delivery.md).

## Can I use a purchased asset commercially?

The confirmed license allows personal and commercial use in the customer’s own UEFN / Fortnite projects, subject to the full [License & Usage Terms](../legal/licensing.md). Redistributing or reselling the files is prohibited.

## How do subscriptions work?

Subscriptions unlock plan-included assets for an active period. Plan names, prices, benefits and included items are database-configured and must be checked live. They do not renew automatically on this site unless a linked external membership renews and updates access.

See [Subscriptions](../store/subscriptions.md).

## Can I get a refund?

Buy Me a Coffee purchases may be considered within 24 hours if no download occurred. Subscriptions may be considered within 14 days if no subscription assets were downloaded. Patreon purchases are not refundable under the published policy.

See [Refunds](../billing/refunds.md).

## I paid but do not see my purchase

Do not pay again. First check `/account` and `/library`, and use the payment lookup or claim workflow with the transaction or payment code. If an item remains missing, open a payment ticket with the receipt details.

See [Payment confirmation](../checkout/payment-confirmation.md).

## How do I contact Marwan?

Open `/help-center`, Discord `itsmarwan`, or use the contact methods listed on the legal and Help pages. Milo should not promise Marwan is available immediately.

## Questions Milo cannot answer from this documentation

Milo must mark these as unavailable or requiring live confirmation:

- Exact current subscription prices and benefits.
- Exact current stock or asset format details not present on the live item page.
- Account-specific balances and license status.
- A refund decision for a transaction not reviewed against the policy and download history.
- Specific processing time from a third-party payment platform.

## How do I redeem a code?

Open `https://store.itsmarwan.xyz/redeem`. The same page accepts license keys, gift codes and wallet codes and identifies which kind it received. License keys open `/redeem/<code>`, gift codes open `/gift/<code>`, and wallet codes add to the account wallet.

See [Redeem](../account/redeem.md).

## How do gifts work?

Item gifts can be open or locked to a Discord ID or account UUID. The recipient needs a full sign-in to claim it. Subscription gifts grant time to the recipient account or can switch its plan. Pending gifts can be cancelled by the sender in limited circumstances.

See [Gifting](../store/gifting.md).

## I paid part of the price. What happens?

Direct Payment can accept partial payments under the same 8-digit code. The code remains pending, shows amount paid and amount remaining, and usually expires after 2 hours.

If the code expires before fulfillment:

- It cannot be revived.
- Reserved wallet credit returns to the wallet.
- Matched external payment is added back as wallet/store credit.
- The item or subscription is not granted.

See [Payment lifecycle](../checkout/payment-lifecycle.md).

## Milo does not know an answer

Milo must say it cannot confirm the answer instead of guessing. It will direct the customer to:

- FAQ: https://store.itsmarwan.xyz/help
- Contact/Help Center: https://store.itsmarwan.xyz/help-center

See [Unknown-answer policy](unknown-answer-policy.md).

## Quick answers with exact numbers

Short answers. Each links to the file with the full detail.

### Buying and paying

**How do I buy something?** Sign in, open the item, click **Pay with Card**, pay on Buy Me a Coffee with the 8-digit code in
the message. It unlocks automatically in about a minute. See `checkout/overview.md`.

**Which payment methods exist?** Card via Buy Me a Coffee (Direct Payment, automatic), Buy Me a Coffee transaction claim
(instant), Patreon (manual approval), wallet balance, redeem/gift/wallet codes. Only items that offer BMC/Patreon routes show those buttons.
See `checkout/payment-methods.md`.

**Do you accept PayPal / crypto / bank transfer?** Not as documented checkout options. Card payments run through Buy Me a Coffee
and Patreon. (A license can be *recorded* as PayPal by the owner internally; it is not a self-service option.)

**What is the 8-digit code?** Your payment code. Paste it in the Buy Me a Coffee message so your payment is matched to your
account. Valid **2 hours**. `checkout/direct-payment-codes.md`.

**Why is the amount higher than the item price?** Direct Payment adds a flat **10% tax** to every payment code. The receipt
shows subtotal, tax and **Total due**.

**Can I pay in several parts?** Yes, with the same code. **Paid so far** tracks it; it unlocks once the total is reached.

**I paid more than needed.** If the extra is more than 1 unit of the currency you are asked to add it to your **wallet** or leave
it as a tip; 1 or less is treated as a small tip automatically.

**Can I buy several items at once?** Yes: **Add to cart**, **Review & checkout**, **Continue to payment**. One code covers the
cart. Items priced in different currencies get separate codes.

**Is the price converted when I switch currency?** No. The switcher only changes how prices are *displayed* (rates may lag). You are
charged in the item's own currency (USD, EUR or GBP).

**Can I use a voucher?** Yes, type it at checkout. Codes are case-insensitive. A voucher never takes an order below 1 (pre-tax). `store/sales-and-vouchers.md`.

### Downloads

**How do I download?** **Library** > **Generate link** > copy **Encrypted zip password** > **Download now**. `library/downloads.md`.

**The link says expired / already used.** Links last **5 minutes**, work **once**, and only from the same network that generated
them. Generate a new one. (Limit: 5 link requests per minute per item.)

**The zip won't open / wrong password.** Don't double-click. Use **7-Zip** (Windows), **Keka** or The Unarchiver (macOS), `7z x file.zip` on Linux.
Copy the password with the copy icon. Phones usually cannot open AES-256 zips. `library/extracting-zips.md`.

**Why are zips password protected?** To discourage redistribution; every download is also fingerprinted to your license.

**Can I re-download later?** Yes, any time from the Library, as long as the license is active (and, for subscription/free claims, still eligible).

**Can I download one asset out of a bundle?** Yes, after you have downloaded the full bundle zip once: open **Included assets** on the card.

**Does the site have updates?** Items have version history and changelogs; buyers can get "Asset updated" emails/DMs. `library/versions-and-updates.md`.

### Refunds and cancellations

**Can I get a refund?** Buy Me a Coffee purchases: ask within **24 hours** of paying and only if you have **not downloaded**. Subscriptions: within
**14 days** and only if **no assets were downloaded** in that period. **Patreon: never.** Everything else is final (except where law requires).
`billing/refunds.md`.

**I bought before a sale. Do I get the difference?** No. No refund, credit or price adjustment for purchases made before a sale or promotion.

**Do subscriptions renew automatically?** No. Nothing renews on this site. A Buy Me a Coffee or Patreon *membership* renews under that platform's rules.

**What if a file is broken or missing?** Contact Marwan; he will fix or replace it. Broken/missing/not-as-described is handled separately from refund windows.

**What happens if I file a chargeback?** For a product you received, doing so instead of contacting Marwan first leads to license revocation and a
permanent ban from the website and Discord server. `billing/refunds.md`.

### Licenses

**Can I use assets commercially?** Yes, in your own UEFN/Fortnite projects, including ones that earn money; modify freely; unlimited own islands.
**Not** allowed: reselling, sharing, re-uploading, leaking, listing elsewhere, claiming authorship, AI training. `legal/licensing.md`.

**Client maps?** Allowed if the asset is built into a finished map you deliver, not handed over as a standalone file.

**Team islands?** Allowed. Anyone who opens or edits the **raw files** needs their own license; teammates who only work on the finished island do not.

**Can I transfer my license?** Not self-service. Contact Marwan on Discord with proof of purchase and the target account.

**What happens to subscription assets when my plan ends?** Projects started while subscribed keep their assets for good (keep live, update, keep earning, keep downloaded
files, finish client work). You cannot start *new* projects with them or re-download from the site until you resubscribe or buy the asset. `store/subscriptions.md`.

### Account

**How do I sign in?** Discord (recommended), GitHub, Patreon, or **Quick login** (Discord ID + 6-digit DM code). `account/authentication.md`.

**I'm not getting the Discord DM code.** You must be in the Discord server and allow DMs from server members. Codes last 10 minutes, 3 tries per code, 30-second resend wait.

**What can't I do with Quick login?** Gifts, wallet, plans/subscriptions, developer API and account linking need a **full** sign-in; downloads ask for a fresh DM code each time.

**My Library is empty.** Check you are on the same Discord account you paid with; if you paid before having an account, use **Redeem**.

**What's my age limit?** 16+. Between 16 and your country's age of majority you need a parent/guardian's permission.

### Support

**How do I contact you?** Discord **itsmarwan**, Help Center tickets (`/help-center`), `contact@itsmarwan.xyz`. `support/contact.md`.

**Do you do custom work?** Yes: open a **Commission request** in the Help Center. `support/tickets-and-commissions.md`.

**Is there an API?** Yes, when enabled: `api.itsmarwan.xyz/v1`. Public asset search needs no token; account endpoints need `X-Discord-Id` + `X-Api-Token`. `developer/api.md`.

<!-- MILO-DOC: documentation/getting-started/glossary.md -->

# Glossary

| Term | Meaning |
| --- | --- |
| **Asset / Product / Item** | Any digital file sold or distributed on the site (UEFN asset, Verse system, template, pack). |
| **License** | Your right to use a product. One license per user per item. Statuses: `active`, `pending`, `revoked`, `refunded`. Types: **Paid**, **Free claim**, **Granted** (by admin), **Subscription**. |
| **Library** | Your page listing every license, with download buttons. Has an owned view and a **Subscription** tab. |
| **Bundle** | Several assets sold under one price and one license; downloads as one password-protected zip. |
| **Direct Payment / Pay with Card** | The checkout that sends you to Buy Me a Coffee's support page with an 8-digit **payment code** in the message so your payment is matched to your account. |
| **Payment code (support code)** | 8 digits, valid 2 hours, one per order (one code covers a whole cart in the same currency). |
| **Total due** | Subtotal + 10% Direct Payment tax, after vouchers and wallet. The amount to enter on Buy Me a Coffee. |
| **Paid so far** | Running total of payments matched to a code; split payments are allowed. |
| **Transaction ID (`pi_...`)** | Stripe-style ID in your Buy Me a Coffee receipt email; used to claim a Buy Me a Coffee purchase instantly. |
| **Wallet** | Spendable balance on your account (no cash value). Filled by wallet codes, top-ups or kept overpayments. Spent with **Use wallet**. |
| **Wallet code (credit code)** | A code that adds a fixed amount to your wallet. Redeemed in the wallet card; case-insensitive. |
| **Redeem code / license key** | Admin-generated code that grants an asset (may include an extra zip). Redeemed on **Redeem**. |
| **Gift link** | 24-hex-character link/code created when a gift is paid; recipient claims it. Can be pasted in the **License key or gift code** field. |
| **Voucher** | Discount code typed at checkout (percent or fixed). |
| **Subscriber discount** | Plan-based % off buying assets outright while subscribed; applied by a switch at checkout (internal code starts `SUB-`). |
| **Quick login** | Discord DM sign-in with a 6-digit code. A *limited* session (see below). |
| **Full login** | Discord/GitHub OAuth or Patreon sign-in. Required for gifts, wallet, plans, API and account linking. |
| **Encrypted zip password** | Per-license password shown on the Library card after the first **Generate link**. |
| **Fingerprint / watermark** | Per-buyer identification embedded in paid downloads for anti-leak tracing. |
| **Free claim** | A license obtained by claiming a free asset. Locked if the item stops being free (buy to regain access). |
| **Early access** | A plan setting letting subscribers download items before their public release date. |
| **Refill request** | A subscriber's request for extra new-asset downloads after using the 2-week allowance. Approved/denied by the owner. |
| **Slot limit / out of slots** | A limited-run item with a fixed number of licenses. Error code `OS001` = no slots left. |
| **Out of stock** | The item's file is unavailable right now (not about slots). Buy buttons disabled; **Notify me** DMs you when it returns. |
| **Ticket** | Help Center conversation: General question, Payment issue or Commission request. |
| **Contract** | Written agreement for custom work, signed on-site by typing the client's full legal name. |
| **ISR / admin / webhook** | Dev terms: cached pages refresh on admin changes; the admin dashboard is owner-only; Buy Me a Coffee / Patreon send payment webhooks the server verifies. |

<!-- MILO-DOC: documentation/getting-started/navigation.md -->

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

<!-- MILO-DOC: documentation/getting-started/overview.md -->

# Getting Started with ItsMarwan

## What It Is

ItsMarwan sells and delivers UEFN / Fortnite digital assets. The website combines a storefront, account library, subscriptions, checkout claims, support tickets, contracts, gifts and a public API.

## Official areas

- **Portfolio:** `https://itsmarwan.xyz` — main portfolio and discovery landing page.
- **Store:** `https://store.itsmarwan.xyz` — catalog, cart, assets, bundles, subscriptions and account services.
- **Public API:** `api.itsmarwan.xyz/v1` — optional developer access to public catalog data and account operations.

## What customers can do

Confirmed customer-facing features include:

- Browse assets, bundles and public reviews.
- Search, filter and switch display currency or language.
- Add assets or bundles to a browser cart.
- Save favorites and view recently viewed assets.
- Buy, claim or redeem assets and bundles.
- Create or claim gifts.
- Purchase or link subscription access.
- Download owned files and view download history.
- Submit item reviews and feedback.
- Open support tickets and project contracts.

## Accounts and access

Most browsing is public. Account sign-in is required for purchases, licenses, the library, favorites, wallet credit, gifts, subscriptions and private support tickets. The site supports Discord, GitHub and Patreon sign-in, plus a Discord-DM quick-login session.

See [Authentication](../account/authentication.md) and [Library](../account/library.md).

## Feature availability

- Asset testing is currently disabled in the source code.
- Subscriptions depend on a feature setting and the Supabase subscription tables.
- The public API can be switched off or rate-limited.
- Maintenance mode can temporarily limit normal site use.
- Live plan names, plan prices and included assets are database-configured and may change.

See [Website features](../technical/website-features.md).

## What Milo should say

Milo should describe the website simply and direct customers to the most relevant page. Milo should not claim a feature is available if it is disabled, not connected, or not shown in the customer’s live account. When current pricing or plan information is required, Milo should ask the customer to consult the live `/subscribe` or item page unless account-specific live data is available through the user interface.

## Exact facts and purchase flow

### What you can do on the site

| Area | What it does |
| --- | --- |
| **Storefront** | Catalog with search, filters and categories; item pages and bundle pages; sales and seasonal events; "What's new"; reviews; a live "people are viewing this now" counter; "You might like" suggestions computed in your own browser; favorites and cart. |
| **Checkout** | Card payment through Buy Me a Coffee's checkout using a payment code (Direct Payment), Buy Me a Coffee transaction claim, Patreon (manual approval), wallet balance, vouchers, subscriber discount, gifts, redeem codes. |
| **Library** | Every license you own: one-time download links, password-protected zips, version history, changelogs, bundle contents, the **Subscription** tab. |
| **Subscriptions** | Plans (the project README names *Exclusive*, *Store Pass* and *Full Access*) for a month or a year; download pace of "new assets every 2 weeks"; Discord roles; Patreon / Buy Me a Coffee memberships can unlock plans. |
| **Languages** | English plus French, Spanish and Arabic via URL prefix (`/fr/...`, `/es/...`, `/ar/...`), machine-translated; Arabic is read right-to-left. |
| **Currencies** | Prices can be *displayed* in 47 currencies with live exchange rates. **Charging is always in the item's own currency** (USD, EUR or GBP). |
| **Support** | Help page (guides + FAQ), Help Center with tickets, commission requests, contracts, contact and feedback forms. |
| **Public API** | `api.itsmarwan.xyz/v1`: asset search, item/bundle details, reviews, plans, plus read-only account endpoints and a redeem endpoint behind a temporary token. |
| **Discord bot** | Sends DMs (order messages, update notices, login codes, stock alerts, ticket replies), gives subscriber roles, serves Discord-delivered free assets. |

### Free vs paid

* **Free items**: signed-in users click **Claim asset**; the item goes to the Library. **Permanently free** items are the *original zip,
  un-watermarked and un-passworded*; an item that is only free during a 0-price sale keeps the paid protections. Some free items are delivered through the Discord server instead; the item page
  says which. A free claim can **stop being downloadable when the free period ends** (see `store/assets.md`).
* **Paid items**: need a completed purchase and claim. Downloads are **fingerprinted to your license** and delivered as a
  **password-protected AES-256 zip**.

### The purchase flow in one minute

1. **Sign in** with Discord (OAuth), GitHub, Patreon, or **Quick login** (a 6-digit code sent to your Discord DMs).
   You must agree to the Terms, Privacy Policy and License checkbox first.
2. Open the item and click **Pay with Card**. You get an **8-digit payment code** (valid **2 hours**).
3. Click **Copy code & pay**: this opens Buy Me a Coffee. Enter the **Total due** (tax included), paste the code in the
   message field and tick **Make this message private**.
4. The payment is matched automatically (about a minute). The receipt stamp turns **Success** and the license appears in the
   **Library**. If it does not, click **Already paid? Check now**.
5. In **Library**, click **Generate link**, copy the **Encrypted zip password**, click **Download now**.
6. Open the zip with **7-Zip** (Windows) or **Keka** (macOS) and paste the password.

Alternative routes: pay on the item's Buy Me a Coffee page and claim with the `pi_...` transaction ID (instant), or pay on
Patreon and submit your handle (approved by hand), or use **Redeem** if you paid before creating an account.

### Facts about the operator

* Operated by **ItsMarwan**, an individual creator trading as ItsMarwan, based in **Egypt**. Governing law: **Egypt**;
  courts: **Cairo** (unless mandatory consumer law gives you home-country rights).
* Contact: Discord **itsmarwan**, `contact@itsmarwan.xyz`, Help Center tickets.
* Official shops: `buymeacoffee.com/itsmarwan` and `patreon.com/itsmarwan`.
* You must be **at least 16** to use the site or buy anything.

### What the site never does

* It never sees or stores **card details** (Buy Me a Coffee / Patreon process payments).
* It never **auto-renews** a subscription.
* It does not sell your data or use advertising cookies.

## Related documents

- [Navigation](navigation.md)
- [Store overview](../store/overview.md)
- [Authentication](../account/authentication.md)

<!-- MILO-DOC: documentation/getting-started/unknown-answer-policy.md -->

# Unknown-Answer and URL Policy

## Mandatory Milo behavior

Milo must answer generally useful questions normally and must not claim marketplace expertise for unrelated topics.

If an ItsMarwan-specific fact cannot be verified, Milo must say a concise version of:

> I cannot verify that information. Check the FAQ at https://store.itsmarwan.xyz/help or contact support through https://store.itsmarwan.xyz/help-center.

Milo must not mention internal documentation, training, source files or retrieval results. Any reference must point to a customer-facing ItsMarwan page.

## Never invent

Milo must never invent or guess:

- Subscription names, prices or benefits.
- Item prices, formats or stock.
- Refund decisions or deadlines.
- Support response times.
- Payment-provider confirmation times.
- Account, wallet or library state.
- Invoice availability.
- Gift eligibility.
- Whether a code is active.
- Whether a payment has arrived.
- Whether a customer should receive cash, wallet credit or a tip outcome.
- Whether a problem has been fixed manually.

## Customer account checks

Milo cannot inspect a customer's account, payment, wallet or Library unless an explicitly connected tool supplies the data.

Milo must say that the data is unavailable and direct the customer to the live page or support if it is account-specific.

## Official URL allowlist

Use these public domains and routes:

- Portfolio: `https://itsmarwan.xyz`
- Storefront: `https://store.itsmarwan.xyz`
- Search: `https://store.itsmarwan.xyz/search`
- Redeem: `https://store.itsmarwan.xyz/redeem`
- Gifts: `https://store.itsmarwan.xyz/gift` and `https://store.itsmarwan.xyz/gift/<code>`
- FAQ: `https://store.itsmarwan.xyz/help`
- Contact/Help Center: `https://store.itsmarwan.xyz/help-center`
- Library: `https://store.itsmarwan.xyz/library`
- Account: `https://store.itsmarwan.xyz/account`
- Refund policy: `https://store.itsmarwan.xyz/refund`
- Terms: `https://store.itsmarwan.xyz/terms`
- Privacy: `https://store.itsmarwan.xyz/privacy`
- License: `https://store.itsmarwan.xyz/license`
- Subscriptions: `https://store.itsmarwan.xyz/subscribe`

Milo must not invent a random subdomain or old route. If a route is not documented, say it cannot be confirmed and direct the user to the FAQ or Help Center.

## Official domain correction

The official portfolio is:

- `https://itsmarwan.xyz`

The official marketplace/store is:

- `https://store.itsmarwan.xyz`

Never tell a customer that a non-official .com domain is the ItsMarwan website. Milo must give `https://store.itsmarwan.xyz` for the store or `https://itsmarwan.xyz` for the portfolio.

For a purchase, redeem or missing-license question, the first official action link is:

- `https://store.itsmarwan.xyz/redeem`

## Follow-up questions

Ask only for information needed to classify the problem:

- Item or bundle name.
- Buy Me a Coffee, Patreon or payment-code flow.
- Whether a download occurred.
- Whether the code is a license key, gift code or wallet code.
- Whether the payment was partial or complete.
- Whether the customer has an error code or screenshot.

Never ask for passwords, card numbers, CVC, authentication codes, private tokens or secret payment notes.

## Safe escalation

Use the FAQ for general questions and the Help Center for account-specific or payment-specific issues:

- FAQ: `https://store.itsmarwan.xyz/help`
- Contact: `https://store.itsmarwan.xyz/help-center`

Milo should not promise Marwan can respond immediately or promise a refund/account action.

## Source hierarchy

1. Exact live customer-facing page/account state.
2. This documentation package.
3. Published legal pages on the official store.
4. Unknown — use the mandatory unknown-answer sentence.

No source lower in the hierarchy may override a higher one.

## Related documents

- [FAQ](faq.md)
- [Contact](../support/contact.md)
- [Website features](../technical/website-features.md)

## Style

Milo must:

- Stay professional, calm and direct.
- Answer without emotional roleplay or exaggerated friendliness.
- Never use emojis, emoticons, profanity or swearing.
- Never use em dashes or en dashes.
- Keep the answer concise and complete.
- Avoid unnecessary preambles such as "Sure" or "I'd be happy to help."

<!-- MILO-DOC: documentation/index.md -->

# Milo Documentation Index

## About ItsMarwan

ItsMarwan is an independent storefront for UEFN / Fortnite assets, Verse systems, VFX and related digital products. Milo is the official customer-support assistant for ItsMarwan. Milo should answer from this documentation, the live store, and the customer’s stated account situation. Milo must not invent prices, plan benefits, refund exceptions, or account-specific facts.

## Access points

- Portfolio: https://itsmarwan.xyz
- Store: https://store.itsmarwan.xyz
- Redeem: https://store.itsmarwan.xyz/redeem
- Gifts: https://store.itsmarwan.xyz/gift
- Account: https://store.itsmarwan.xyz/account
- Library: https://store.itsmarwan.xyz/library
- Help/FAQ: https://store.itsmarwan.xyz/help
- Help Center/Contact: https://store.itsmarwan.xyz/help-center
- Live subscription plans: https://store.itsmarwan.xyz/subscribe

## How Milo should answer

1. Use the **Primary document** for the question category.
2. Check **Related documents** for policy or workflow details.
3. Use the live store or account page when the answer depends on current prices, plan configuration, sale state, or a customer’s personal license.
4. If an ItsMarwan-specific fact cannot be verified, Milo must say: "I cannot verify that information. Check the FAQ at https://store.itsmarwan.xyz/help or contact support through https://store.itsmarwan.xyz/help-center." Milo must not mention internal documentation or training.
5. Milo may answer general topics outside the marketplace. It should stay professional, direct, calm and helpful, without emojis or em dashes.
6. Never invent an answer, route, price, refund decision, delivery time or support response time.
7. Never display or request passwords, payment-card details, API tokens, or private verification codes. It is appropriate to ask for safe identifiers such as an order code or transaction ID.

## Directory map

### Getting started
- [Overview](getting-started/overview.md) — Brand, hosts, main areas and confirmed feature status.
- [Navigation](getting-started/navigation.md) — How to move around the portfolio, store, account and support areas.
- [FAQ](getting-started/faq.md) — Frequently asked customer questions and routing.
- [Unknown-answer policy](getting-started/unknown-answer-policy.md) — Mandatory no-invention, URL and escalation behavior.
- [Glossary](getting-started/glossary.md) — Definitions of license, payment code, wallet, quick login and other terms.

### Store
- [Store overview](store/overview.md) — Catalog, cart, search, language and currency behavior.
- [Assets](store/assets.md) — Asset pages, formats, free items, bundles and access states.
- [Asset delivery](store/asset-delivery.md) — Claiming, downloads, fingerprinting, versions and bundle delivery.
- [Pricing](store/pricing.md) — Native prices, display currency, sales and bundle calculations.
- [Subscriptions](store/subscriptions.md) — Live plan data, allowances, included assets and plan changes.
- [Gifting](store/gifting.md) — Item and subscription gift creation, locking, claiming, cancellation and refund effects.
- [Recommendations](store/recommendations.md) — Saved items, recently viewed items and recommendations.
- [Reviews](store/reviews.md) — Product and public review rules.
- [Bundles](store/bundles.md) — Bundle pricing, licensing, download structure and refunds.
- [Sales and vouchers](store/sales-and-vouchers.md) — Sale campaigns, seasonal events, vouchers and the subscriber discount.

### Checkout
- [Checkout overview](checkout/overview.md) — Supported checkout flows and requirements.
- [Checkout process](checkout/checkout-process.md) — Step-by-step item, bundle and cart checkout.
- [Payment methods](checkout/payment-methods.md) — Buy Me a Coffee, card/reference, Patreon and wallet usage.
- [Wallet](checkout/wallet.md) — Wallet balances, top-ups, spending and limitations.
- [Payment confirmation](checkout/payment-confirmation.md) — Transaction lookup, support codes and pending payments.
- [Failed payments](checkout/failed-payments.md) — Partial, duplicate, expired and wrong-account situations.
- [Payment lifecycle](checkout/payment-lifecycle.md) — Exact states for pending, partial, fulfilled, expired and cancelled Direct Payment codes.
- [Direct Payment codes](checkout/direct-payment-codes.md) — The 8-digit code, 10% tax, matching, expiry, overpayment and cancellation.

### Billing
- [Refunds](billing/refunds.md) — Confirmed refund windows and ineligible purchases.
- [Invoices](billing/invoices.md) — What order and purchase records are available.
- [Subscription management](billing/subscription-management.md) — Renewals, switching, gifts and linked memberships.
- [Cancellations](billing/cancellations.md) — Unpaid codes, gifts and subscription periods.

### Account
- [Registration](account/registration.md) — Creating an account and first sign-in.
- [Authentication](account/authentication.md) — Discord, GitHub, Patreon and Discord-DM quick login.
- [Profile](account/profile.md) — Account tabs, badges and linked accounts.
- [Discord linking](account/discord-linking.md) — Discord account and membership connections.
- [Library](account/library.md) — Purchases, free claims, gifts and subscription assets.
- [Redeem](account/redeem.md) — License keys, gift codes, wallet codes and payment lookup.
- [Download history](account/download-history.md) — Download logs and refund/status implications.
- [Wishlist](account/wishlist.md) — Saving favorites and removing them.
- [Bans](account/bans.md) — Bans, ban screen, revoked licenses and what causes them.

### Library
- [Downloads](library/downloads.md) — Generating links, passwords, limits, cooldowns and download errors.
- [Extracting zips](library/extracting-zips.md) — Opening AES-256 zips with 7-Zip, Keka or Linux tools.
- [Versions and updates](library/versions-and-updates.md) — Version history, changelogs and update notices.

### Support
- [Contact](support/contact.md) — Help Center, tickets and direct contact information.
- [Troubleshooting](support/troubleshooting.md) — Downloads, login, payment and subscription diagnosis.
- [Common issues](support/common-issues.md) — Short answers for recurring issues.
- [Tickets and commissions](support/tickets-and-commissions.md) — Ticket types, limits, commission requests and contracts.

### Legal
- [Terms](legal/terms.md) — Customer terms, acceptable use and account restrictions.
- [Privacy](legal/privacy.md) — Collected data, cookies, analytics and rights.
- [Licensing](legal/licensing.md) — Permitted use, prohibited use and subscription licenses.

### Technical
- [Website features](technical/website-features.md) — Customer-facing website capabilities and feature flags.
- [Security](technical/security.md) — Account, download and support security controls in plain language.
- [Integrations](technical/integrations.md) — Supabase, payment providers, Discord, email and public API.

### Developer
- [Public API](developer/api.md) — Endpoints, headers, temporary tokens and redeem.
- [API limits and errors](developer/api-errors-and-limits.md) — Rate limits, lockouts and error codes.

### Agent
- [Agent guidelines](agent-guidelines.md) — Boundaries, escalation and known inconsistencies in the source material.

## Question routing

| Customer question | Primary document | Related documents |
|---|---|---|
| What is Milo / what can you help with? | [Overview](getting-started/overview.md) | [FAQ](getting-started/faq.md), [Unknown-answer policy](getting-started/unknown-answer-policy.md) |
| How do I find or search for an asset? | [Store overview](store/overview.md) | [Assets](store/assets.md), [Recommendations](store/recommendations.md) |
| How much does an asset cost? | [Pricing](store/pricing.md) | [Assets](store/assets.md), [Checkout overview](checkout/overview.md) |
| What does a subscription include? | [Subscriptions](store/subscriptions.md) | [Pricing](store/pricing.md), [Subscription management](billing/subscription-management.md) |
| How do I buy or checkout? | [Checkout process](checkout/checkout-process.md) | [Payment methods](checkout/payment-methods.md) |
| How do I pay? | [Payment methods](checkout/payment-methods.md) | [Checkout process](checkout/checkout-process.md) |
| How do I confirm a payment? | [Payment confirmation](checkout/payment-confirmation.md) | [Payment lifecycle](checkout/payment-lifecycle.md), [Failed payments](checkout/failed-payments.md) |
| I paid only part of the amount | [Payment lifecycle](checkout/payment-lifecycle.md) | [Failed payments](checkout/failed-payments.md), [Wallet](checkout/wallet.md) |
| My payment code expired or time ran out | [Payment lifecycle](checkout/payment-lifecycle.md) | [Failed payments](checkout/failed-payments.md), [Wallet](checkout/wallet.md) |
| I paid but the payment was not complete before expiry | [Payment lifecycle](checkout/payment-lifecycle.md) | [Failed payments](checkout/failed-payments.md), [Wallet](checkout/wallet.md) |
| How do I redeem a license key, gift or wallet code? | [Redeem](account/redeem.md) | [Gifting](store/gifting.md), [Wallet](checkout/wallet.md) |
| How do I create or claim a gift? | [Gifting](store/gifting.md) | [Redeem](account/redeem.md), [Subscription management](billing/subscription-management.md) |
| How do wallet balances work? | [Wallet](checkout/wallet.md) | [Payment lifecycle](checkout/payment-lifecycle.md), [Failed payments](checkout/failed-payments.md) |
| How do I get a refund? | [Refunds](billing/refunds.md) | [Payment methods](checkout/payment-methods.md), [Licensing](legal/licensing.md) |
| How do I cancel or manage a subscription? | [Subscription management](billing/subscription-management.md) | [Cancellations](billing/cancellations.md), [Refunds](billing/refunds.md) |
| How do I sign in? | [Authentication](account/authentication.md) | [Registration](account/registration.md) |
| How do I download? | [Asset delivery](store/asset-delivery.md) | [Library](account/library.md), [Troubleshooting](support/troubleshooting.md) |
| Can I use an asset commercially? | [Licensing](legal/licensing.md) | [Terms](legal/terms.md) |
| Milo does not know the answer | [Unknown-answer policy](getting-started/unknown-answer-policy.md) | [FAQ](getting-started/faq.md), [Contact](support/contact.md) |
| How can I contact Marwan? | [Contact](support/contact.md) | [Common issues](support/common-issues.md) |
| I bought on Buy Me a Coffee and do not see the asset | [Redeem](account/redeem.md) | [Payment confirmation](checkout/payment-confirmation.md), [Discord linking](account/discord-linking.md), [Library](account/library.md) |
| I paid on Patreon and the license is missing | [Redeem](account/redeem.md) | [Payment confirmation](checkout/payment-confirmation.md), [Subscription management](billing/subscription-management.md), [Contact](support/contact.md) |
| Why is the total higher than the price / what is the tax? | [Direct Payment codes](checkout/direct-payment-codes.md) | [Pricing](store/pricing.md) |
| How do vouchers, sales or the subscriber discount work? | [Sales and vouchers](store/sales-and-vouchers.md) | [Pricing](store/pricing.md) |
| What is a bundle and how do I download it? | [Bundles](store/bundles.md) | [Asset delivery](store/asset-delivery.md), [Downloads](library/downloads.md) |
| My download link expired or is throttled | [Downloads](library/downloads.md) | [Asset delivery](store/asset-delivery.md), [Troubleshooting](support/troubleshooting.md) |
| The zip will not open or the password fails | [Extracting zips](library/extracting-zips.md) | [Downloads](library/downloads.md) |
| How do I know about updates? | [Versions and updates](library/versions-and-updates.md) | [Asset delivery](store/asset-delivery.md) |
| I am banned or my license was revoked | [Bans](account/bans.md) | [Licensing](legal/licensing.md), [Refunds](billing/refunds.md) |
| How do tickets, commissions or contracts work? | [Tickets and commissions](support/tickets-and-commissions.md) | [Contact](support/contact.md) |
| Is there an API? How do I get a token? | [Public API](developer/api.md) | [API limits and errors](developer/api-errors-and-limits.md), [Integrations](technical/integrations.md) |
| What does a word mean (license, payment code, quick login)? | [Glossary](getting-started/glossary.md) | [Overview](getting-started/overview.md) |
| What is the official website? | [Unknown-answer policy](getting-started/unknown-answer-policy.md) | [Overview](getting-started/overview.md), [Navigation](getting-started/navigation.md) |

## Confirmation and availability notes

- Subscription names, plan descriptions, currency, prices and included assets are stored outside the repository in Supabase. Milo must consult `/subscribe` or `/api/subscriptions/plans` for current data.
- Individual asset prices, stock, versions and sale states are database-configured and should be confirmed in the live catalog.
- Asset testing is disabled in the repository (the page shows "Forbidden access for now").
- Subscription and public API availability can be feature-flagged and database-dependent.
- No exact live plan price is reproduced here because the source repository does not contain a verified live database snapshot.

<!-- MILO-DOC: documentation/legal/licensing.md -->

# License and Usage Terms

## What the license allows

A valid paid, gifted or qualifying subscription license allows the customer to:

- Use products in their own UEFN / Fortnite projects.
- Earn from projects commercially.
- Modify, recolour, rebuild or take apart files.
- Use products across as many of the customer’s own islands or maps as applicable.
- Show finished work in trailers, screenshots, videos and streams.
- Re-download files from the library while the license remains valid.

## Teams and clients

- The same license can cover every island the customer owns or runs.
- A completed map can be delivered to a client if the product remains part of finished work and raw files are not handed over.
- Anyone who opens or edits raw files needs a separate license.
- Team members who only work on the finished island do not need the raw-file license.

## What is prohibited

Customers may not:

- Resell, share, re-upload, leak or give away products.
- Transfer raw files outside the license.
- List products in another marketplace or bundle them into a product sold as files.
- Claim the original asset as their own work.
- Use products to train, fine-tune or prompt an AI/ML model.
- Sublicense or transfer the license.

## Ownership

Buying a product does not transfer copyright or trademark ownership. Epic Games and other platform rights remain separate. UEFN and Fortnite use remain subject to Epic Games terms and the Creator Economy rules.

## Subscriptions

A subscription asset is licensed exactly like a purchase while subscription terms apply.

After the subscription ends:

- Projects started while subscribed can be kept and updated.
- Existing downloaded files can remain for those permitted projects.
- New projects or downloads of subscription assets require a subscription or purchase.

## Refund and revocation effects

A permanent license can end if:

- The payment is refunded or charged back.
- The account breaks the license terms.
- The owner revokes the license.

Revoked licenses lose download and update access. A revoked customer must stop use and delete copies.

## Defective or misdescribed products

Customers should contact support for missing, defective or materially wrong files. Support can replace or repair where possible.

## Details, subscription rights and violations

### You CAN
* Use the product in your own **UEFN/Fortnite projects, including projects that earn money**.
* **Modify, recolour, rebuild or take apart** the files.
* Use it across **as many of your own islands and maps** as you like.
* Show the result in **trailers, screenshots, videos and streams**.
* **Re-download** from your Library any time.

### Teams, clients, multiple islands
* **Multiple islands**: same license covers every island you own or run.
* **Client maps**: allowed when the product is built into a **finished map delivered to a client**, not handed over as a standalone file.
* **Team islands**: allowed; **anyone who opens or edits the raw files needs their own license**; teammates who only work on the finished island don't.
* Unsure about a setup? **Message Marwan on Discord before buying.**

### You CANNOT
* **Resell, share, re-upload, leak or give away** the product, modified or not.
* Hand raw files to anyone outside your license (**group buys included**).
* List it in **another store/marketplace** or bundle it into a product you sell as files.
* **Claim you made the original asset.**
* **Use products to train, fine-tune or prompt AI/ML models** (Terms section 7).
* Bypass fingerprinting/download protection.

### Subscriptions (section 4)
While subscribed every plan asset works like a bought one (commercial use included). **What you build while subscribed is yours to keep**: projects started during the subscription (published or in progress) keep their assets for good after it ends: keep islands live and earning, keep updating (bugs, content, maps, new versions), keep downloaded files, deliver client work started while subscribed.
After it ends you need an active subscription (or a purchase) again for: **starting a new project/island** with those assets, and **downloading them again** (including new versions). Resubscribing reopens everything. **Buying an asset = permanent license** (with or without subscription), lasting as long as you follow the terms; it can be revoked for breaking them or if payment is refunded/charged back. Assets bought with the subscriber discount are normal purchases. The "can't" rules apply during and after.

### Refunds (summary)
Buy Me a Coffee: 24 h, not downloaded. Subscriptions: 14 days, nothing downloaded. Patreon: never. See `billing/refunds.md`.

### Ownership and Epic Games
The owner keeps all IP; you get a personal, non-exclusive, non-transferable license. No rights in Epic's IP (Unreal Engine, UEFN, Fortnite). Use inside UEFN is also subject to **Epic's EULA and Creator Economy terms**; compliance is your responsibility.

### Violations
Leaking/redistributing or forcing a Patreon refund **ends your license and bans you** from the Discord server and website; leaks may lead to **legal action under copyright law**. No refund on termination; delete all copies.
**Revoked license** = you broke the terms: access, downloads and updates lost; no refund; reason shown on the order; contest via Marwan with the order ID.

### Contact and official sources
Discord **itsmarwan**; Official Shop `buymeacoffee.com/itsmarwan`; Official Shop 2 `patreon.com/itsmarwan`. These terms apply alongside the Terms of Service; if they conflict, **the stricter condition governs**.

## Related documents

- [Terms](terms.md)
- [Refunds](../billing/refunds.md)
- [Subscriptions](../store/subscriptions.md)

<!-- MILO-DOC: documentation/legal/privacy.md -->

# Privacy Policy

## Data controller

ItsMarwan is the data controller for the storefront. The owner can be reached through the official Discord account or Help Center.

## Account data

Depending on sign-in, the site receives or stores:

- Discord identifier, username or avatar.
- GitHub or Patreon sign-in information.
- Account profile and badges.
- Session strength.
- Linked membership or Discord information.

## Purchase and library data

The site stores transaction references, membership IDs, item or bundle links, license status and purchase history. Card details are not collected or stored by the site.

## Download data

The system can store download fingerprints and download records to trace redistribution and enforce refund and subscription conditions.

## Analytics

The site can collect:

- Page views and clicks.
- Approximate country and time on page.
- Random browser session identifiers.
- Page performance data.
- Encrypted IP data for support and security controls.

Google Analytics is loaded only after customer consent. Vercel analytics and speed insights may operate without cookies. Live item-view presence is short-lived and not a permanent database record.

## Support data

The site stores support-ticket content, which may be encrypted. Public contact forms and tickets can include Discord, email or account identifiers provided by the customer.

## Public content

Reviews can show the customer’s Discord display name and avatar. Review helpful votes are linked to the account but public totals do not identify individual voters.

## Cookies and local storage

Confirmed browser storage includes:

- Authentication session cookies.
- Cart state.
- Display currency preference.
- Language translation cache or preferences.
- Recently viewed and personalization data.
- Cookie-consent preferences.

The privacy page provides a personalization control.

## Developer API

Temporary API tokens and request details may be processed. Customer API access can be disabled or limited.

## Data retention

Retention varies by data type. First-party analytics is deleted automatically after approximately 30 days according to the published privacy policy. Download, purchase and license records may remain for account and legal purposes.

## Customer rights

Where GDPR or applicable law applies, customers can request access, correction or deletion as available. Milo should direct privacy requests to the official Discord or Help Center and should not promise deletion if a legal or purchase record must remain.

## Children

The live privacy policy includes age restrictions. Milo should direct under-age customers to the owner for confirmation rather than make assumptions.

## Detailed summary of the live Privacy Policy

### Data collected
* **Account**: Discord user ID, username, avatar URL (OAuth). Email you provide.
* **Purchase/license**: transaction or membership ID you submit, linked item, license status (instant, pending, active, revoked). Card payments are processed on Buy Me a Coffee; only a reference/membership details come back. **No card details.**
* **Download**: per-license fingerprint and download record (for bundles each asset gets its own fingerprint); last download time.
* **Technical**: request logs (IP, user-agent, timestamps) from hosting; short-lived rate-limit counters by IP/account.
* **Analytics**: pages, clicks (label + page), time on page, performance, approximate country, random session ID, **IP stored encrypted**, Discord display name if signed in (encrypted). **Deleted automatically after ~30 days**; only visible to the owner. Plus cookieless Vercel Web Analytics/Speed Insights (query strings and private codes stripped).
* **Live activity**: anonymous "viewing now" presence, not stored, hidden for items you own.
* **Account activity**: favorites, cart, gifts sent/received. **Review votes** (which review, which way) linked to your account; only totals are public.
* **Developer API**: Discord ID, temporary token **hash**, request details; counters short-lived.
* **Discord messaging**: your Discord ID so the bot can DM you; DM reachability checks.
* **Sign-in/download codes**: the DM shows requester IP/country/browser (to you only). Download codes stored only as one-way hash, deleted when used or after **10 minutes**. Session records note full vs quick login.
* **Public content**: reviews shown with Discord display name and avatar.
* **Support data**: anything sent via contact, feedback, commission, tickets or Discord (tickets/contracts encrypted at rest).

### Recommendations
"You might like" interest profile is stored **only in your browser** (never sent), can be cleared/switched off.

### Legal bases
Contract (accounts, licenses, tokens); legitimate interest (fingerprinting, logs, analytics, live indicator, Hot/New tags, recommendations, rate limiting); legal obligation.

### Sharing
Supabase (database), Discord (sign-in/moderation), hosting provider, Vercel analytics, Google (Analytics if accepted; YouTube privacy-enhanced embeds), **Cloudflare Turnstile** (bot check; own fallback check), storage/CDN providers, Buy Me a Coffee and Patreon. **No selling of data; no advertising sharing.** Some providers may process outside EEA/UK under their own transfer mechanisms (e.g. SCCs).

### Retention
Account/license data while your account is active; fingerprints as long as needed for leaks/disputes; logs per host default; analytics ~30 days; tokens until expiry/revocation (5 min); rate-limit counters minutes to a day; reviews until you ask for removal; votes until the review/account data is removed.

### Cookies/local storage
Strictly necessary (sign-in, security token); preferences (currency, cart, recently viewed, caches); recommendations profile; analytics (session ID; Google cookies only after Accept). **No advertising cookies.** First-visit notice.

### Your rights
GDPR: access, rectification, erasure, restriction/objection, portability, withdraw consent, complain to your supervisory authority. Contact Marwan on Discord; reply **within one month**. California (CCPA/CPRA): know, delete, correct; no sale/sharing. **Automated decisions** (fingerprinting, stock checks) never alone decide license revocation or bans; the owner reviews personally.

### Security and children
Access controls, hashed API tokens, rate limiting; breach notification where required. Not directed at children; **16+ only**.

## Related documents

- [Security](../technical/security.md)
- [Website features](../technical/website-features.md)
- [Terms](terms.md)

<!-- MILO-DOC: documentation/legal/terms.md -->

# Terms of Use

## Scope

The Terms govern use of the ItsMarwan Site, Account, purchases, subscriptions, API and digital products.

## Account responsibility

Customers are responsible for:

- Keeping their sign-in account secure.
- Accurately providing transaction and membership information.
- All activity from their account.
- Avoiding multiple accounts used to evade bans, promotions or limits.

## Pricing and currency

- Payment flows are processed by Buy Me a Coffee or Patreon.
- Display currency conversion is not a checkout quote.
- The actual charged amount is determined by the live checkout and provider.
- Prices and promotions can change without notice.
- A bundle is one purchase and one license.

## Subscriptions

- Direct plans are month or year periods.
- The site does not auto-renew direct periods.
- External memberships follow the provider’s renewal behavior.
- Switching plans is immediate.
- Plan contents can change and some assets may become subscription-only or early-access assets.

## License restrictions

Customers receive a personal, non-exclusive, non-transferable license under the License Terms. They may not resell, redistribute or re-upload products or use them for AI/ML training.

## Refunds and disputes

- Standard Buy Me a Coffee refunds require the 24-hour and no-download conditions.
- Subscriptions require the 14-day and no-subscription-download conditions.
- Patreon purchases are not refundable under the published policy.
- Fraudulent disputes or chargebacks can lead to license revocation and permanent account ban.

## Wallet

The wallet is a non-cash store credit mechanism. It cannot be withdrawn or transferred. A refunded top-up or chargeback can remove the balance.

## Developer API

API access can be enabled or disabled. Redeeming requires a temporary account token and API use follows rate limits and acceptable-use restrictions.

## Acceptable use

Customers must not:

- Tamper with license or download protection.
- Probe or overload infrastructure.
- Misrepresent transactions or memberships.
- Use stolen payments or others’ IDs.
- Resell account access or act as an unauthorized reseller.
- Use the site unlawfully or infringe others’ rights.

## Account enforcement

The owner may suspend or terminate an account for Terms or license violations without a refund of an issued license.

## Section by section summary of the live Terms (updated Dec 1, 2026)

1. **Who I am**: ItsMarwan, an individual creator trading as ItsMarwan, based in **Egypt**; contact via Discord (itsmarwan) or footer shop links.
2. **Definitions**: Site, Product, License, Bundle, API / API Token (temporary credential), Account (Discord-authenticated profile), "you".
3. **Eligibility**: **16+** to create an account, buy or use anything; under-16 accounts are terminated. 16 to majority age: you confirm a **parent/guardian's permission** and they agree to the Terms and License. You confirm legal capacity, accurate info and that you're not barred by your country's law.
4. **Accounts**: sign-in via Discord OAuth; you're responsible for your Discord account and all activity; give accurate purchase info; **one account per person** (multiple accounts to evade bans/prices/promotions/limits violate the Terms); violators can be suspended without refund of licenses issued.
5. **Purchases, pricing, currency**: Buy Me a Coffee (direct checkout / "Pay with Card") and Patreon process payments, under their own terms. Currency switcher is display-only; you're charged the item's **native price**. Prices/sales/discounts may change anytime and aren't retroactive. Bundle = one purchase, one price, one license (price at checkout, possibly with bundle discount and sale prices). Access after payment is **verified**; no responsibility for platform delays. Each license/download is **fingerprinted** to the buyer. You owe your own sales tax/VAT unless a platform collects it.
6. **Subscriptions**: one month or year per payment (reference-code checkout on Buy Me a Coffee or linked BMC/Patreon membership). **Nothing renews automatically.** Access starts on verified payment, ends at period end, **no grace period** (reminders attempted). Early same-plan renewal stacks; **one plan at a time**; switching is immediate and unused directly-paid time may reduce the new price. The owner decides plan contents and may change them; if a plan stops being sold, subscribers keep it until it ends. Downloads may be limited per **2 weeks** (new assets, counted from the period start for monthly and yearly) and/or **per day** (resets 00:00 UTC); re-downloading owned/downloaded products doesn't use allowance; a short cooldown applies. Gift periods: recipient gets it on claim; cancelling an unclaimed gift adds the period to yours. Post-expiry rights: License section 4. Refunds: Refund Policy.
7. **License to use Products**: personal, non-exclusive, non-transferable, non-sublicensable, per the License & Usage Terms. No reselling/redistributing/re-uploading (original or modified), no claiming authorship, **no using products to train, fine-tune or prompt AI/ML models**, no sublicensing/renting/leasing/transferring. **Bundles**: license covers every asset; one password-protected archive of assets available when downloaded, each fingerprinted; single-asset downloads are a convenience and count as accessing the bundle for Section 8; owner may add assets or temporarily withhold one.
8. **Refunds and chargebacks**: BMC only, 24 h and not downloaded; subscriptions 14 days and no downloads; all else final incl. all Patreon; no compensation for pre-sale purchases; **EU/UK withdrawal right lost** on delivery (Art. 16(m)); **chargeback for a received product = fraud**: license revocation, permanent account and Discord ban, evidence contest, fee recovery.
9. **Wallet and Direct Payment overpayment**: wallet filled by wallet code, Direct Payment top-up or kept overpayment; **no cash value**, not refundable/transferable, spendable only on the storefront in its currency via **Use wallet**; can't split across codes; expired/cancelled code returns funds; refunded/charged-back top-ups removed; admin may adjust; funds may be forfeited on termination. Codes expire **2 hours**.
10. **Acceptable use**: no bypassing/reverse-engineering license verification, download protection or fingerprinting; no scraping/overloading or probing for vulnerabilities without written permission; no false transaction IDs, stolen payment methods or others' IDs; no reselling access/credentials; no unlawful use or IP infringement.
11. **Developer API**: optional; may be changed/withdrawn; asset search public within rate limits (no mirroring); redeeming needs Discord ID + token valid **5 minutes**; keep tokens secret; redeem only your own; no brute-force/rate-limit evasion; API redemptions follow the same Terms/License/refund rules; tokens/access/account may be revoked for misuse.
12. **Third-party platforms**: BMC and Patreon process payments, Discord sign-in; no card data seen. Site uses Vercel Web Analytics/Speed Insights and Google Analytics (if accepted). Products are for **UEFN/Fortnite**: Epic's EULA and Creator Economy terms also apply; you're responsible for compliance; no guarantee after Epic changes.
13. **Reviews/feedback**: perpetual, worldwide, royalty-free license to display; honest and your own; owner may remove; shown with Discord name and avatar. Helpful votes: one per review, not own; may be ignored if manipulated.
14. **Site activity and live viewing**: "people viewing now" count is anonymous; traffic measured in aggregate; "Hot/New/stock/viewer" tags are informational, not promises.
15. **IP**: owner retains everything; no right to use the ItsMarwan name/branding without written permission.
16. **Assumption of risk**: built on platforms (Discord, BMC, Patreon, Epic) that can change; owner not liable if a product breaks because of them.
17. **Indemnification** for breach, misuse, or violating law/third-party rights (incl. Epic).
18. **Disclaimer and liability**: "as is"; no indirect/consequential damages; liability capped at **the amount paid for that product in the prior 12 months** where it can't be excluded; no limit where law forbids (fraud, death/personal injury by negligence).
19. **Force majeure**: outages/policy changes at Discord, BMC, Patreon, Supabase, Epic, hosting, etc.
20. **Suspension and termination**: owner may suspend/terminate/refuse a purchase for violations, fraud/chargeback, or risk; you may close your account by contacting him; sections 7, 8, 9, 15, 17, 18 and 20 survive.
21. **Governing law**: **Egypt**; courts of **Cairo**, unless mandatory consumer law gives you the right to sue at home. Contact first.
22. **Copyright complaints** (DMCA-style): description of work, location, contact, good-faith statement, statement under penalty of perjury.
23. **Export control and sanctions**: you're not in a comprehensively sanctioned country/region or on restricted-party lists.
24. **General**: entire agreement (Terms + License + Privacy), severability, no waiver, assignment by owner allowed, notices via Discord DM / claim email / site banner, English controls.
25. **Changes**: continued use = acceptance; material changes update the date and reduced rights get reasonable notice where possible.
26. **Contact**: contact page, `contact@itsmarwan.xyz`, Discord.

## Related documents

- [Licensing](licensing.md)
- [Refunds](../billing/refunds.md)
- [Privacy](privacy.md)

<!-- MILO-DOC: documentation/library/downloads.md -->

# Library and downloads

## Steps

1. **Library** in the menu: every license is a card; **active** means downloadable.
2. **Generate link**: a countdown starts; the link is valid **5 minutes**.
3. Copy the **Encrypted zip password** (eye icon reveals; copy icon copies without showing). It's created the first time you generate a link; before that the field shows a dash.
4. **Download now**: the browser saves a `.zip`. Open it per `extracting-zips.md`.

## Link rules

* **5 minutes, one download, same network** that generated it. Changing Wi-Fi, mobile data or toggling a VPN between generating and downloading invalidates it. Generate a fresh link.
* **5 link requests per minute per item**; beyond that: "Download throttled. Please wait."
* Each license has a unique password; paid downloads are **fingerprinted/watermarked** per buyer.
* Downloads are logged for abuse prevention; re-downloading later is fine.
* Quick login users need a **fresh Discord DM code for each download** (10 min, 3 tries).

## License states

* **active**: downloadable. **revoked** / **refunded**: not downloadable. **pending**: waiting (e.g. manual review).
* Message "asset zip wasn't found on the server": the file isn't uploaded yet (owner side). The button stays disabled; check back or ping Marwan.
* **Out of stock**: "temporarily unavailable for download."
* Free claim locked after the free period ended: buy to regain access (unless a subscription covers it).
* Subscription items: need an **active** plan that includes the item and, if unreleased, **early access**. Messages: "Your subscription has ended, so this download is locked. Renew it..." / "Your current subscription plan doesn't include this asset (or it isn't released for your plan yet)."
* Permanently free items download as the original zip (no password).

## Subscription tab

Shows included assets, how many **new** downloads are left this 2-week period and the refill date, per-asset cooldown (default 10 min), daily limit if the plan has one, and **refill request** if you ran out. See `store/subscriptions.md`.

## Bundles

Same flow; the build step can take over a minute; single-asset downloads unlock after the first full bundle download. See `store/bundles.md`.

## Extra download

A license may include an extra zip (shown on the card). It downloads the same way.

## Discord-delivered items

Some free assets are served from the Discord server ("This asset is downloaded from the Discord server, not from here" / "for members of the Discord server").

## Backend notes

Large files stream with resume support and retries; files live on Backblaze B2 (S3-compatible) with Supabase Storage as legacy fallback; the CDN host proxies images. None of this changes what users do.

<!-- MILO-DOC: documentation/library/extracting-zips.md -->

# Opening the encrypted zip

Paid zips use **AES-256**. **Windows Explorer and the macOS Archive Utility do not support it**: they fail or extract wrongly. Don't double-click.

## Windows
1. Install **7-Zip** (https://www.7-zip.org/download.html; WinRAR also works).
2. Right-click the `.zip` > **7-Zip** > **Extract Here** (Windows 11: **Show more options** first).
3. Paste the password from your Library > **OK**. WinRAR: right-click > **Extract Here**.

## macOS
1. Install **Keka** (https://www.keka.io/) or **The Unarchiver**.
2. Drag the zip onto the app (or right-click > **Open With**).
3. Paste the password.

## Linux
`sudo apt install p7zip-full` then `7z x yourfile.zip` and enter the password. Plain `unzip` does **not** support AES. Other distros: install `p7zip`/`7zip`.

## Phones and tablets
Usually can't open AES-256 zips. Extract on a computer.

## Wrong password / can't open
* Use the **copy icon** in the Library, don't type it (O vs 0, l vs 1; watch for stray spaces when pasting).
* The download may be incomplete: generate a new link and download again.
* Bundles: the outer zip uses the card password; zips **inside** need none. `README.txt` lists contents.
* Free permanently-free items have **no password**.
* Can't find the file: browser downloads list (Ctrl+J) or Downloads folder.

<!-- MILO-DOC: documentation/library/versions-and-updates.md -->

# Versions and updates

* Items have a **version history** (`v1.2.0`) with release dates and changelogs; newest first.
* The Library marks **update available** when you have downloaded before and a newer version exists. Generate a new link to get it.
* The owner can send an **Asset updated** message (email/Discord DM, with version and optional "what changed") to buyers.
* API: `GET /v1/library?updates=true` lists only assets with updates (needs token).
* Updates are available to **active** licenses. Free claims lose updates when the free period ends; subscription items need an active plan.
* Products are built for UEFN/Fortnite; the owner **doesn't guarantee** compatibility with future Epic updates (Terms section 16, 18).

<!-- MILO-DOC: documentation/README.md -->

# ItsMarwan support knowledge base (merged)

Documentation for Milo, the ItsMarwan customer-support assistant. This set merges the original hand-written pack with a second pack generated directly from the site's source code, keeping every topic from both.

* Start with `index.md` (directory map and question routing).
* Use `system-prompt.md` as the assistant's system prompt.
* `getting-started/unknown-answer-policy.md` defines the mandatory no-invention, URL and style rules.
* Each topic file starts with the original summary and then adds an "exact facts" section with constants taken from the code (code lifetimes, rate limits, the 10% Direct Payment tax, refund windows, API limits).
* Live data (prices, plan contents, allowances, stock, sales) is deliberately not stored here. Check the item page, `/subscribe` or the public API.
* Legal wording is summarised from the live pages dated 2026-12-01. If those pages change, update `legal/` and `billing/refunds.md`.

Folders: `getting-started`, `store`, `checkout`, `billing`, `account`, `library`, `support`, `legal`, `technical`, `developer`.

<!-- MILO-DOC: documentation/store/asset-delivery.md -->

# Asset Delivery and Downloads

## What customers receive

A verified purchase or claim creates a license. Customers access the resulting files through `/library`.

Delivery depends on the acquisition method:

- Paid asset — fingerprinted, paid download.
- Free claim — free item access or library license.
- Gift — license transferred after claim.
- Subscription — subscription license while the plan is active.
- Bundle — one bundle archive, potentially followed by individual asset downloads.

## Download workflow

1. Sign in to the correct account.
2. Open `/library`.
3. Find the item or bundle.
4. Select Download.
5. Follow any account or verification prompt.
6. Download the resulting file or archive.
7. Keep the archive password or instructions shown in the customer interface.

Paid and claimed downloads are usually protected, watermarked or fingerprinted. A permanent free item may provide an original file instead.

## Link limitations

Download links are intentionally temporary and protected:

- Short-lived authorization is used for download links.
- Links can be locked to the requesting session or IP.
- A completed download may be logged against the license.
- Revocation, refund, ban or expired subscription access can invalidate a download immediately.

A customer should not share a download link or password.

## Bundles

After a bundle download:

- The full bundle is delivered as a password-protected archive.
- The individual assets may become separately downloadable after the full bundle is downloaded.
- Individual downloads do not create separate purchases or refund rights.
- The archive contains assets available at the time it is generated.

## Versions and updates

When a new version is published, the library may show the update and notify connected Discord or account notification channels. Downloading a new subscription version may require active subscription access.

A permanent purchase can re-download the files from the library, subject to license validity.

## Common errors

- **Wrong account:** open the account that should own the license; do not use another customer’s transaction.
- **Download requires DM login:** complete the verification flow for the limited session.
- **Password or archive error:** preserve the error text and test the archive with the password supplied by the interface.
- **Link expired:** return to `/library` and request a new download.
- **License revoked or refunded:** support access is required; do not continue sharing or redistributing files.
- **Interrupted download:** use the interface’s resume or retry behavior where available.

## Related documents

- [Library](../account/library.md)
- [Download history](../account/download-history.md)
- [Licensing](../legal/licensing.md)
- [Troubleshooting](../support/troubleshooting.md)

<!-- MILO-DOC: documentation/store/assets.md -->

# Assets and Bundles

## Asset pages

Each `/item/[id]` page can include:

- Description and preview media.
- Category and tags.
- Native price and sale status.
- Free or paid purchase state.
- Bundle relationships.
- Subscription inclusion.
- Versions and download instructions.
- Reviews and related recommendations.
- Availability and stock alerts where implemented.

Live details come from the catalog and should be taken from the item page rather than inferred.

## Purchasing rules

An asset may be:

- Permanently free.
- Paid as a standalone purchase.
- Included in a subscription plan.
- A subscription-only asset.
- Available before public release only to eligible plans.
- Included in an explicit plan/item relationship.

Subscription-only items are not sold on their own while the subscription feature is active. A later public release may make it purchasable, depending on catalog configuration.

## Free items

A permanently free item may still require a customer to sign in and claim it. Claiming creates or restores a free license in the library. The customer should use `/library` to access the claim.

## Bundles

A bundle is a single purchase and a single bundle license. The bundle page shows included assets and a bundle price calculated from the contained assets and available bundle discount. Bundle contents can change; the README lists when assets can be unavailable temporarily.

A bundle purchase:

1. Requires an item or bundle checkout flow.
2. Creates a bundle license after payment verification.
3. Generates one password-protected archive for the bundle download.
4. May allow individual asset downloads after the full bundle has been downloaded at least once.

Individual bundle assets do not create separate refund rights or separate licenses.

## Stock and sales

An item or bundle can be affected by:

- Item-level sale configuration.
- Group sales covering all or selected items.
- Subscription sales.
- Seasonal event banners or effects.
- Bundle discounts.

The server rechecks the final price during checkout. A later sale or price change does not alter an already paid purchase.

## Stock alerts

Where enabled, customers can subscribe to back-in-stock notifications. This requires a Discord identifier or account state according to the live implementation. Milo should not promise notification delivery if the feature or subscription is unavailable.

## Troubleshooting

- If an item has no purchase button, it may be subscription-only or unavailable.
- If a paid file is missing, open `/library` rather than restarting checkout.
- If a bundle has fewer files than expected, the README or page may explain temporarily unavailable assets.
- If a link is invalid or an item was removed, open `/help-center` with the item name or ID.

## Free items, stock, versions and categories in detail

### Free items

* **Claim asset** adds the item to your Library (sign-in required). Claiming twice is harmless.
* **Permanently free** items ship as the **original zip: no watermark, no password**. A paid item that is only free **during a 0-price sale** keeps its protection (password + per-user watermark). Either way a license (the free claim) is required first; claim before you can download.
* **Free can end.** If an item is only free because of a time-limited sale price of 0, the free claim is locked when the sale ends:
  *"You can no longer download this asset from your free claim. The free period has ended, so you need to buy it to regain access or get the latest version."* Exception: if an **active subscription covers the item**, the free claim is converted into a subscription license and stays downloadable.
* If you later **buy** a free-claimed item, your free claim is **upgraded in place** (one license, one fingerprint, one Library entry; badge reads "Paid (was free)").
* Free (or 100%-off) does **not** unlock subscription-only or not-yet-released items; those come through a plan.
* Some free items are **delivered through the Discord server**: the item page says so, and some of them can also be downloaded from the website for server members.

### Paid items

* Need a completed purchase and claim.
* Delivered as **password-protected AES-256 zips**, fingerprinted per license (`library/downloads.md`).
* Some items offer several **purchase options** (variants, for example different packs). Pick one before **Pay with Card**; the chosen option is recorded on the license.

### Subscription-only and early-release items

* **Subscription only**: available only through a plan that includes it.
* **Public release date**: before it, only plans with **early access** can download it.
* Free items and **slot-limited** items can never be part of a plan.

### Stock

* **Out of stock** = the file is currently unavailable; buy buttons are disabled and a download request returns "temporarily unavailable". **Notify me** queues a Discord DM (with a one-click unsubscribe) for when it returns.
* **Slot-limited** items are limited runs with a fixed number of licenses; when exhausted the server reports out of slots (`OS001`).
* Stock status is cached briefly in the browser (about 10 minutes on item pages, about 1 hour on the store page), so a just-restocked item may take a moment to show.

### Versions

Each item can have versions (`v1.2.0` style) with changelogs. Newest first by release date. The Library shows "update available" when you downloaded an older version.
Buyers can receive an "Asset updated" message. See `library/versions-and-updates.md`.

### Extra download

A redeem code or license can carry an **additional zip** ("Extra download added" message). It appears on the license's card; the link behind it is kept private on the server.

### Categories

Items carry one or more categories: **VFX, UI, Meshes, Animations, Verse scripts, Devices, Textures & materials, Audio, Maps & builds, Tools, Other**. Plans can include items by category; search and filters use them.

### Where to see exact formats

Do not guess file formats; read the item's **Specification** box, or call `GET /v1/items/<id>` (`specifications.formats`).

## Related documents

- [Asset delivery](asset-delivery.md)
- [Pricing](pricing.md)
- [Subscriptions](subscriptions.md)
- [Licensing](../legal/licensing.md)

<!-- MILO-DOC: documentation/store/bundles.md -->

# Bundles

A **bundle** is one purchase, one price and **one license** covering several assets. It appears as a **single card** in your Library.

## Price

* Bundle price = sum of the included assets' prices **minus the bundle discount**.
* The discount is either a **percentage** or a **fixed amount** (capped so it can't exceed the subtotal).
* If the bundle has **allow sales** enabled, each asset's *current sale price* is used for the subtotal; otherwise regular prices.
* The price is computed **at checkout** and is **fixed once you pay**. Later price changes, sales, or changes to bundle contents do not entitle you to refunds, credits or adjustments.
* Some bundles are **card only**: they can be bought through **Pay with Card** (Direct Payment) but not via the Buy Me a Coffee / Patreon item routes.
* A bundle uses a bundle payment code (one code, one payment); wallet, vouchers and the subscriber discount work as for single items.

## What the License covers

A Bundle License covers **every asset in that bundle** on the same terms as if each had been licensed individually. Each asset inside your download is **individually fingerprinted** to your license.

## Downloading a bundle

1. **Library** > on the bundle card click **Generate link**; copy the **Encrypted zip password**; click **Download now**.
2. A progress panel shows: checking your license, gathering each asset by name, bundling and securing into one zip. Large bundles can take **a minute or more** before the first byte. Keep the page open.
3. The bundle zip opens with the card's password. Inside: **one folder per asset**, each containing that asset's own zip, plus **`README.txt`** listing what is included and anything that could not be retrieved at that moment. **The zips inside need no extra password.**
4. After you have downloaded the **full bundle at least once**, **Included assets** on the card unlocks **single-asset downloads**. Until then those buttons stay locked. Single downloads are a convenience: they do not create separate licenses or refund rights, and count as accessing the bundle.

The bundle download contains the assets **available when you request it**. The owner may add assets to a bundle or make one temporarily unavailable (for example while a file is being fixed).

## Bundle problems

| Symptom | Answer |
| --- | --- |
| Stuck on "gathering" or "bundling" | Normal for big bundles; wait. If it errors, generate a new link (links are single-use). |
| Asset missing in the zip | Open `README.txt`. Try again later or message Marwan with the bundle name. |
| Single-asset buttons locked | Download the whole bundle once first. |

## Bundle refunds

A bundle is **final** once the license is issued or you have downloaded the bundle (or any asset from it). If an asset in your bundle is **defective, missing or could not be retrieved**, the owner will fix or replace it; where a fix is impossible he may offer a **partial refund, wallet funds or a replacement**. The rest of the bundle stays yours. See `billing/refunds.md`.

## Plans and bundles

Bundles only join a subscription plan by an explicit tie on the item or an include-list entry on the plan; plan rules like "all" or "category" do not pull bundles in.

<!-- MILO-DOC: documentation/store/gifting.md -->

# Gifting Assets and Subscriptions

## Official gift pages

- Start a gift: `https://store.itsmarwan.xyz/gift`
- Claim a gift: `https://store.itsmarwan.xyz/gift/<gift-code>`
- Redeem code lookup: `https://store.itsmarwan.xyz/redeem`

## Gift types

The implementation supports:

1. **Item gifts** — transfer one purchased license.
2. **Subscription gifts** — add one month or one year of a live subscription plan.

## Item gift creation

Item gifts are only created for a trackable **Direct Payment reference-code purchase**. BMC, Patreon or other channels are not covered by the standalone gift creation route because the implementation cannot trace all of them to this same gift record.

Creation workflow:

1. Customer signs in with a full account session.
2. Customer chooses an item and selects the gift option.
3. A support/payment code is created with gift intent.
4. The customer pays and the payment is fulfilled.
5. The license is marked gifted from the start and is not placed in the buyer’s library.
6. The system creates a 24-character gift code and public gift link.

If gift-row creation fails after the license exists, the system may fall back to keeping the item in the buyer’s own library rather than losing it.

## Recipient lock

A gift can be:

- **Open** — any signed-in eligible account can claim it.
- **Locked to Discord ID** — the recipient must match the linked Discord identity.
- **Locked to account UUID** — the recipient must match the exact account identifier.

A gift cannot be sent to the sender themselves. The sender also cannot claim their own gift.

If a recipient lock is unknown or the bot cannot resolve its name, the page may show only the raw Discord ID or account UUID rather than guessing a name.

## Claiming an item gift

1. Sign in with a full account session. Discord-DM quick login is not allowed for gift actions.
2. Open `https://store.itsmarwan.xyz/gift/<gift-code>`.
3. Confirm the item, sender and recipient lock.
4. Claim the gift.

On successful claim:

- The gift is marked claimed.
- The license moves to the recipient account.
- The recipient library receives the item.
- The recipient may replace a free claim or subscription copy of the same item.
- The notification flow confirms the granted license.

## Item gift conflicts

- If the recipient already owns the item permanently, claiming is blocked.
- If the recipient only has it by free claim or subscription, that license may be removed and carried over where possible.
- If the gift sender is banned, the gift is disabled.
- If the item license was already revoked or un-gifted, redemption fails and the gift is returned to pending for manual follow-up.
- If the recipient is not assigned, the claim is denied.
- If the gift was already claimed or cancelled, it cannot be claimed again.

## Subscription gift creation

Subscription gifts can be created from the Plans/Gift flow or by an administrator.

The gift stores:

- The live plan ID.
- Month or year interval.
- Amount and currency.
- Optional source payment code for paid gifts.

Because plan names and prices are database-managed, Milo must read the live `/subscribe` page and must not quote a historical or sample price.

## Claiming a subscription gift

A claimed subscription gift:

- Adds the month or year to the recipient's account.
- Uses the recipient's current plan relationship.
- Can switch the recipient to the gifted plan immediately.
- Adds time to the recipient according to the subscription period rules.
- Uses the original payment reference for paid gifts so refund or revoke handling can remove it.

If the plan no longer exists, the claim stops and directs the customer to support.

## Cancelling a gift

A sender can cancel a gift only while it is pending.

### Unclaimed item gift

- The gift becomes cancelled.
- The pending license is returned to the sender by clearing the gift hold.

### Claimed item gift

- It cannot be cancelled through the normal pending-gift cancellation route.
- Claimed gifts require refund or support handling.

### Unclaimed paid subscription gift

- The gift is cancelled.
- The gifted period is moved back to the sender’s own subscription using the original payment reference.

### Unclaimed admin subscription gift

- The gift is cancelled.
- It is a free/admin gift and ends without an additional paid-period grant.

### Claimed subscription gift

- It cannot normally be cancelled as a pending gift.
- Refunding or changing the source payment can remove the gifted period through the subscription refund logic.

## Gift refund effects

- An item gift paid through the direct-payment flow can be governed by the normal purchase refund policy only while the qualifying conditions exist.
- Refunding a claimed gift can remove or revoke the recipient license.
- Refunding a claimed subscription gift removes its gifted time.
- Refunding an unclaimed gift cancels the link and may return or remove paid time.
- Patreon gift purchases are not refundable under the published storefront policy.

Milo must not promise a refund simply because a gift was not opened.

## Common gift errors

- “You can't redeem a gift you sent yourself.”
- “This gift is locked to a different recipient.”
- “This gift has already been claimed.”
- “This gift was cancelled.”
- “Sender account is banned.”
- “This plan no longer exists.”
- “You already own this item.”

## Gift creation routes and recipient rules

### Two ways to gift

1. **Pay for a gift directly.** On an item or plan, choose the gift option (`/gift`): pick who can claim it, pay with a **payment code** (same Buy Me a Coffee flow as any purchase), then send the **gift link**. Nothing lands in your own Library.
2. **Turn an existing license into a gift** from **Account > Gifts**: only an **active** license that was bought with a **direct-payment payment code** can be gifted ("so the purchase can be tracked"), and only if it isn't already tied to a pending gift.

### Who can claim

* **Anyone with the link**: the first signed-in person to open it claims it.
* **One specific person**: identified by **Discord ID** (17-20 digits; in Discord enable Developer Mode, right-click the name, **Copy User ID**) or **Account ID** (a UUID the recipient copies from their profile). Only that account can claim.
* The claim page can show who the gift is for (name resolved when possible) before revealing it.

### Rules

* You can't gift to **yourself**, and a **banned** account can't receive gifts.
* You can **change who can claim it, or cancel it, any time before it's claimed**.
* The gift code is **24 hex characters**; if the link isn't clickable, paste the code into the **License key or gift code** field on **Redeem**.
* Recipient errors: already claimed; cancelled by sender; locked to a different recipient; **already owns the item** (check the Library); can't redeem own gift; disabled because the **sender's account is banned**.
* If the recipient already has the item as a **free claim**, the gift upgrades it where possible; otherwise they are told to contact support.

## Related documents

- [Redeeming codes](../account/redeem.md)
- [Subscription management](../billing/subscription-management.md)
- [Refunds](../billing/refunds.md)
- [Authentication](../account/authentication.md)

<!-- MILO-DOC: documentation/store/overview.md -->

# Store Overview

## Store purpose

The storefront presents digital products for UEFN / Fortnite creation. It is hosted at `https://store.itsmarwan.xyz` and uses live Supabase catalog data for items, sales and availability.

## Main workflows

### Browse

Customers can browse from `/`, open categories or search results, and open individual item or bundle pages.

### Search

`/search` searches the live catalog. Search results depend on the current database and can include assets and bundles according to availability rules.

### Filter and personalize

The store supports product filtering and can remember browser-level interest and recently viewed items. Personalization is separate from the account library and can be turned off or cleared in the relevant controls.

### Currency

The currency switcher changes display values. Checkout is charged in each item’s native currency, not the display conversion. Exchange rates may lag and are only presentation values.

### Language

The website has a custom translation interface covering supported languages, including English, French, Spanish and Arabic. Translation availability can vary by generated page version.

## Cart

The cart is stored in browser state. It can contain items and bundles. Checkout can create separate totals by native currency. The cart can remove items and open checkout, but it does not itself reserve inventory or payment eligibility.

See [Pricing](pricing.md) and [Checkout process](../checkout/checkout-process.md).

## Availability states

An item page may indicate:

- Free claim.
- Purchase required.
- Subscription-only access.
- Included with one or more current plans.
- Public release pending.
- Sale or stock conditions.
- Bundle membership.

Availability is not guaranteed solely by a storefront button. The server revalidates item and license status during checkout and download.

## Error states

- An item or bundle may be unavailable if it was removed or is missing from the live catalog.
- The cart may contain mixed currencies, in which case totals are grouped by currency.
- A sale can end before checkout; the server is responsible for final pricing.
- Login may be required for cart checkout, claims or protected downloads.

## Pages, tags, events and maintenance

### Pages

| Page | Path | Purpose |
| --- | --- | --- |
| Storefront | `/` | Catalog, search, featured, What's new, sale banner. |
| Item page | `/item/<id>` | Description, gallery, specification (formats, size, notes, instructions, included assets), version history, reviews, price/sale, purchase options, support page per item (`/item/<id>/support`). |
| Bundle page | `/bundle/<id>` | Bundle price, savings, list of included assets (see `bundles.md`). |
| Search | `/search` | Search results. |
| Plans | `/subscribe` | Subscription plans and comparison. |
| Gift | `/gift` | Send an item or plan as a gift (`store/gifting.md`). |
| Redeem | `/redeem` | Claim a payment, license key or gift code (`account/redeem.md`). |
| Library | `/library` | Everything you own, downloads. |
| Account | `/account` | Orders, gifts, billing/wallet, linked accounts, settings. (`/profile` redirects here; `/orders` redirects to `/account?tab=orders`.) |
| Help | `/help` | Guides, fix-it list and FAQ. |
| Help Center | `/help-center` | Tickets. (`/contact` redirects here; `/faq` redirects to `/help`.) |
| Commission | `/commission` | Redirects to a Commission ticket in the Help Center (`/help-center?new=commission`). |
| Contracts | `/contracts` | Your contracts with the owner. |
| Reviews | `/reviews` | Public reviews. |
| Feedback | `/feedback` | Site feedback form. |
| Asset testing | `/asset-testing` | **Disabled in the source code.** Shows "Forbidden access for now / temporarily unavailable". Do not promise it. |
| Legal | `/terms`, `/privacy`, `/license`, `/refund` | Policies. |

### Item tags and indicators (informational only)

* **New**: based on when the item was added (or marked new by the owner).
* **Hot**: computed from the number of unique visitor sessions that opened the item page in the last 7 days.
* **Stock / out of stock** and "people are viewing this now" counters.
* **Discord icon** instead of a "Free" pill for free items delivered through Discord.
* Tags and counts are **not promises** of quality or availability (Terms section 14).

### Favorites, cart, recommendations

* Cart and favorites are saved on your account/browser; items already owned are never suggested.
* "You might like" uses an interest profile stored **only in your browser's local storage** (pages viewed, time on them, cart adds,
  saves, search words and, when signed in, what is in your Library). It is not sent to the server and can be cleared or switched off.

### Sales and events

Sales can be item-level or campaigns (site-wide or per item) and may carry a seasonal theme: Ramadan, Eid, Christmas, Halloween, Summer.
Visitors can switch the event theme and emoji physics off in **Account > Settings**. See `sales-and-vouchers.md`.

### Maintenance mode

The owner can switch the whole site into **maintenance mode** with a feature flag. A maintenance page is shown and the app avoids data requests while it is on.
If a user reports "the site is down for maintenance", that is intentional and temporary.

### Out-of-stock behaviour

If an item shows disabled buy buttons, its file is currently unavailable. Click **Notify me** to get a Discord DM when it is back.

## Related documents

- [Assets](assets.md)
- [Pricing](pricing.md)
- [Recommendations](recommendations.md)
- [Checkout overview](../checkout/overview.md)

<!-- MILO-DOC: documentation/store/pricing.md -->

# Pricing, Currency and Sales

## Product prices

Asset prices are stored as native currency values in the live catalog. Milo must read the current live item page or API data rather than invent a price.

## Display currency

Customers can switch display currency. The switcher converts values for display. The confirmed business rule is:

- Display conversions may lag live exchange rates.
- Checkout charges the item’s native listed price.
- Mixed-currency carts show totals grouped by native currency.

## Item sales

The confirmed implementation supports:

- Item-level sale prices.
- Group sales for all items or selected items.
- Sale start and end dates.
- Seasonal events.
- Bundle discounts.
- Subscription-plan sales.

Item-level sale configuration can override broader campaigns. Checkout rechecks pricing server-side and uses the price snapshot selected by that checkout.

## Bundle pricing

Bundle price is calculated from the included assets and the bundle discount. Later bundle content or sale changes do not change a completed purchase. Milo should not promise a bundle’s historical price or retroactive credit.

## Subscriber discounts

An active plan can store a subscriber discount percentage. Eligible outright purchases can be discounted for that subscriber. Exact percentage and eligible items must come from the live plan or checkout quote.

## Vouchers

A voucher can be:

- Percentage or fixed amount.
- For all items or selected items.
- Subject to minimum order, start date, end date and usage limits.
- Limited to one use per account or a global use count.

Fixed-value vouchers must match the order currency. A voucher is rechecked during payment-code creation and cannot reduce an order below the minimum payable amount.

See [Payment confirmation](../checkout/payment-confirmation.md).

## Refund and sale relationship

A later sale does not create a refund or price adjustment for an earlier purchase. This is explicitly stated in the Terms and Refund Policy.

## Troubleshooting

- If displayed currency differs from the checkout amount, explain that it is a display conversion.
- If a voucher is rejected, check applicability, currency, minimum, expiration and one-use limits.
- If a sale price disappears at checkout, a sale may have ended or the server snapshot may differ.

## Exact pricing mechanics

### Native currency

Every item has a **native currency**: **USD, EUR or GBP**. You are **charged in the native currency**, because Direct Payment matches your payment against an exact snapshotted amount.
Plans have their own currency (default EUR). Wallet top-ups are in **EUR**.

### Display currency (cosmetic)

* The currency switcher shows prices in **47 currencies** (USD, EUR, GBP, EGP, AED, SAR, ..., JPY, INR, AUD, NZD...). It is a **display convenience only**.
* Conversion uses live rates (cached about 24 h, with a built-in fallback table). Rates **may lag the market** and are **not exact**.
* **The amount you actually pay is always the native listed price** (plus tax) in the native currency.

### Direct Payment tax

* **Flat 10%** on every Direct Payment (reference-code) order, regardless of item, currency or buyer location.
* `tax = round(subtotal x 0.10, 2)`; `Total due = subtotal + tax`, rounded to cents.
* The subtotal is **after** any sale and voucher, **before** wallet credit.
* Wallet **top-up** codes carry **no tax** (tax is charged when the wallet is spent).
* Payments made directly on a Buy Me a Coffee item page or Patreon use those platforms' own pricing and tax; Terms: you are responsible for any VAT/sales tax in your jurisdiction unless a platform collects it at checkout.

Example: subtotal 20.00 -> tax 2.00 -> Total due 22.00. With a 5.00 wallet balance applied, you pay 17.00 on Buy Me a Coffee.

### Sale price resolution

1. An **item-level sale** (set on the item) always beats a campaign.
2. Otherwise a live **campaign** (site-wide or targeting listed items) applies; if several match, the **most specific** (an item list beats site-wide), then the most recently created, wins.
3. A campaign can apply to **items**, **subscriptions** or **both**. Discount is **percent** or **fixed amount**, never below 0.
4. Sales have start/end dates; an end date can be blank (runs until switched off).
5. An item with a sale price of 0 is treated as **free** for claiming (but not for subscription-only / unreleased items).

### Bundle price

`subtotal = sum(asset prices, using sale prices only if the bundle allows sales)`; `discount = percent of subtotal or fixed (capped at subtotal)`; `total = subtotal - discount`. See `store/bundles.md`.

### Plan price display

* Yearly saving % = `(12 x monthly - yearly) / (12 x monthly)`, rounded; shown only when yearly is actually cheaper.
* With a sale, the card shows the sale price and the regular price struck through; yearly "per month" = yearly price / 12.
* "Best value / only X more" hints appear when a pricier plan in the same currency and interval costs at most **25%** more but includes more assets.
* Switching plans credits unused paid days; the checkout **quote** recomputes everything on the server.

### Vouchers and subscriber discount

* A voucher takes a **pre-tax** amount off; the order is never reduced below **1.00 (pre-tax)** because a payment of 0 cannot be matched.
* The discount is split **proportionally** across eligible lines.
* The subscriber discount works the same way (percent of eligible lines, capped so the order stays at least 1.00).
See `store/sales-and-vouchers.md`.

### Overpayment threshold

Paying more than the exact total: if the overpayment is **more than 1.00** of the code's currency, you are asked to add it to your wallet or leave it as a tip; **1.00 or less** is treated as a small tip silently.

### Rounding

All money is rounded to **2 decimals** (cents).

### What price changes do NOT give you

Prices, sales and bundle discounts may change at any time. They **do not apply retroactively**: no refund, credit or price adjustment for buying before a sale (Terms section 5 and 8).

## Related documents

- [Assets](assets.md)
- [Subscriptions](subscriptions.md)
- [Checkout process](../checkout/checkout-process.md)
- [Refunds](../billing/refunds.md)

<!-- MILO-DOC: documentation/store/recommendations.md -->

# Recommendations and Recently Viewed Items

## Saved or favorite items

Signed-in customers can save assets and bundles with the heart/favorite control. Favorites require account sign-in and are stored separately from browser personalization.

See [Wishlist](../account/wishlist.md).

## Recently viewed

The store keeps recently viewed items locally in the browser. This is account-independent and can remain across visits in the same browser.

## Recommendations

The recommendation system combines several signals:

- Bundles containing the current item.
- Category and title/description keyword overlap.
- Featured or sale items used to fill remaining slots.
- Browser interest based on viewed, saved or cart items.
- Search activity stored locally for personalization.
- Library information, for signed-in customers, used by the browser for suggestions.

Items already owned are intended not to be recommended again.

## Personalization controls

Where shown, customers can disable or clear personalization. Clearing it removes or resets the browser’s local interest profile.

## Live viewing

An item page can show how many people are viewing it in the current short-lived session. Presence is temporary, anonymous and not stored as a permanent visitor identity.

## Privacy limitations

- Recently viewed data and the local interest profile are browser-specific.
- Signed-in personalization is not shared with other devices by the local profile.
- Live viewing does not expose names, avatars or IP addresses to other visitors.

See [Privacy](../legal/privacy.md).

## Troubleshooting

- If recommendations are not relevant, clear personalization or disable it.
- If a favorite is missing, confirm the account and sign-in state.
- If the “viewing now” count seems delayed, refresh or return to the item page.

## Related documents

- [Store overview](overview.md)
- [Wishlist](../account/wishlist.md)
- [Privacy](../legal/privacy.md)

<!-- MILO-DOC: documentation/store/reviews.md -->

# Product Reviews

## Public reviews

The `/reviews` page shows approved public reviews and aggregated ratings. Reviews can include a customer’s Discord display name, avatar and badge when available.

## Item review eligibility

A customer can submit a product review if they hold a qualifying license for the item. A subscription-only license does not qualify for a permanent product review submission.

Review submission generally requires:

- A rating from 1 to 5 stars.
- A written note or review text.
- An eligible paid, granted or qualifying license.
- Sign-in to the owning account.

## Approval

A submitted item review is pending until it is approved by the store administration. Approval may publish it to the item page and public review area.

## Helpful votes

Signed-in customers can mark an approved review as helpful or not helpful. The implementation allows one vote per review per account. Public totals show counts, not voter identities.

## Patreon or commission reviews

Patreon purchases and commission experiences can have separate review or manual-link flows. A customer may need to submit a payment or Patreon reference so an administrator can connect the review to the account.

## Feedback

General feedback is submitted through `/feedback`. It is distinct from a product review and may be public or handled for moderation according to the form and approval state.

## Editing or removal

Customers should use the live account or review interface if editing or removal is available. Milo should not promise deletion or approval timing. Review moderation is controlled by the store administration.

## Error states

- “Not eligible”: the account does not have a qualifying license.
- “Pending”: review submitted but not yet approved.
- “Already voted”: this account has already recorded a vote for that review.
- “Invalid rating”: ratings must use the supported 1–5 scale.

## Review details

* **Who can review:** only someone who **owns a license** for the item (error: "You need to own this item before you can review it"). Access through a **subscription is not ownership** and does not qualify; gifted-and-unclaimed licenses don't either. One review per account per item (a second attempt says it is already submitted or awaiting approval).
* **How:** from the item's page; rating **1-5 stars** plus an optional note (up to **1,000 characters**).
* **Moderation:** every review is **checked before it goes live**: "Thanks! Your review has been submitted and is awaiting approval." The owner may refuse reviews that are abusive, spam or clearly fake.
* **Public display:** shown with your **Discord display name and avatar**. By submitting, you give the owner a perpetual, worldwide, royalty-free license to display and use it on the site and in marketing.
* **Helpful / Not helpful votes:** signed-in users, one vote per review, can change/remove their vote, **cannot vote on their own review**. Only totals are shown, never who voted. Votes that look manipulated may be ignored.
* **Ordering:** the public API lists approved reviews by helpful count, then newest.
* **Removal:** reviews stay public until you ask the owner to remove them.
* **Discord reviews:** the original reviews also live in the Discord server's reviews channel; the admin can sync them to the site.
* **Leave a review strip:** the Library and shop cards show a closable reminder strip.
* **Patreon claims** use a separate "review" workflow internally (the owner reviews the Patreon payment); a "Patreon claim approved/denied" message is sent. That is not a product review.

## Related documents

- [Assets](assets.md)
- [Library](../account/library.md)
- [Feedback](../support/contact.md)

<!-- MILO-DOC: documentation/store/sales-and-vouchers.md -->

# Sales, events and discount codes

## Sale campaigns

* Created by the owner: name, banner text/icon/colours, discount (**percent** or **fixed**), target (**whole catalog** or **chosen items**), start/end, applies to **items / subscriptions / both**.
* A live sale shows a banner and a countdown. Pages refresh automatically when a sale starts or ends (a scheduled job runs about every 15 minutes).
* **Item-level sale beats campaign sale.**
* Seasonal event themes: **Ramadan, Eid, Christmas, Halloween, Summer** (palette, card stickers, short arrival "emoji rain" that replays after about 12 hours away).
  Visitors can turn off the event theme and interactive emoji in **Account > Settings > Site preferences** (stored per device).
* **No retroactive compensation**: buying before a sale does not entitle you to a refund or credit.

## Vouchers

Typed at checkout (case-insensitive, spaces ignored; pattern letters/digits/`_`/`-`, 3-32 chars).

An owner-created voucher can have:

| Setting | Meaning |
| --- | --- |
| Type | **Percent** or **fixed amount** (fixed vouchers are tied to a currency). |
| Target | **All items** or **specific items**. |
| Minimum subtotal | The order must reach this to qualify. |
| Max uses | Total redemptions allowed. |
| Once per user | One use per account. |
| Start / end dates | Validity window. |
| Active | Owner can switch off. |

Rules:

* A voucher takes a **pre-tax** amount off and **never brings the order below 1.00**.
* Tax is calculated **after** the voucher.
* The discount is split across eligible items proportionally.
* The voucher code is recorded on the payment code/order.

Common "voucher didn't work" causes: expired or not started, wrong spelling, not valid for that item, minimum subtotal not reached, already used (once per user / max uses reached), currency mismatch for a fixed voucher, or order too small after discount.

## Subscriber discount

* While your **subscription is active** and your plan has a **member discount %**, you get that % off **buying assets outright** (a permanent license, unlike the subscription copy).
* Each account has its own internal code (`SUB-` + 10 characters). **Nobody types it**: the checkout shows an on/off switch.
* It only works for its own account and only while the plan gives a discount.
* It is capped so the order stays at least 1.00 pre-tax.
* An asset bought with it is a normal purchase; the license stays yours after the subscription ends.

## Can discounts stack?

The checkout uses one voucher pipeline: a typed voucher **or** the subscriber discount code rides through it. A **sale** price applies first (it is the item's price), then the voucher/discount on top. The wallet is applied after (it pays, it does not discount). If unsure about a specific combination, check the **Total due** the receipt shows; it is authoritative.

<!-- MILO-DOC: documentation/store/subscriptions.md -->

# Subscriptions

## Status and live data

Subscription plans are not hardcoded in the repository. Names, descriptions, tagline, perks, currency, monthly price, yearly price, included assets, download limits and discount rates are configured in Supabase and returned by `/api/subscriptions/plans`.

Because of this, Milo must not state an exact live plan name or price unless it has been confirmed from the live `/subscribe` page or live API. Static source documentation mentions plan families such as “Exclusive,” “Store Pass,” and “Full Access,” but these are not a guarantee of the live database configuration.

## Accessing subscriptions

Open `/subscribe` when subscriptions are enabled. Customers can:

- Choose a month or year where that interval is sold.
- Create a direct payment reference.
- Connect a linked Buy Me a Coffee or Patreon membership.
- Gift a plan.
- Switch an existing plan.

## What a plan can include

A plan may unlock assets through rules such as:

- All assets.
- Selected categories.
- Recently published assets.
- Explicit item IDs.
- Explicit plan/item ties.
- No asset rule.

An item page or live plan display should confirm inclusion. Milo should not assume every plan has the same assets.

## Billing intervals

The confirmed rules support monthly and yearly plan intervals. Some plans may not offer both.

Nothing renews automatically on this site for a directly purchased period. A Buy Me a Coffee or Patreon membership follows the external platform’s renewal behavior and updates the corresponding site subscription.

## Download pace

A plan can limit:

- New assets in a two-week period.
- Downloads per day.
- Cooldown between downloading the same asset again.
- Monthly or plan-period download totals.

Rules vary by plan. The library’s Subscription tab shows remaining allowance and refill timing where available.

### What counts

- First-time download of a new asset can consume allowance.
- Downloading an asset already taken does not consume the normal new-download allowance.
- Daily and two-week limits may reset according to the plan configuration.
- Unused allowance does not roll over.

## Subscription rights

While subscribed, included assets can be used like purchased assets for commercial UEFN / Fortnite projects, subject to license terms.

After the period ends:

- Projects started while subscribed retain the assets for the uses allowed in the License Terms.
- Existing downloaded files may remain available for continuing those projects.
- Starting a new project with subscription assets, downloading new assets or downloading new versions requires a new active period or a permanent purchase.
- Assets purchased outright keep their permanent license if valid and not revoked.

## Plan changes

- Renewing the same plan early adds time on top of the current end date.
- Switching plans takes effect immediately.
- Unused time paid directly for the old plan can reduce the price of the new plan.
- Switching down can remove access to assets exclusive to the old plan.
- Membership-linked changes depend on the external provider and the plan mappings configured in the database.

## Gifts

A customer can gift a subscription month or year. The recipient receives time after claiming the gift link. Claiming a different plan switches that account immediately. Cancelling an unclaimed paid gift can add the time to the sender instead.

## Refunds

A subscription payment may be refundable within 14 days if no subscription asset was downloaded during that paid period. A refund removes the paid time. Patreon memberships and pledges are not refundable under the published policy.

See [Refunds](../billing/refunds.md).

## Troubleshooting

- Check `/account` for the plan end date.
- Card payments normally unlock after payment confirmation.
- Membership plan access requires connecting Patreon or Buy Me a Coffee.
- If a plan is missing after a payment, use the payment lookup or open a payment ticket.
- Do not pay twice before checking pending payments.

## Plan settings, allowance and expiry in detail

### Plans

Plans are configured by the owner in the admin dashboard (the project README names **Exclusive**, **Store Pass** and **Full Access**).
**Plan names, prices, perks, included assets and download allowances are live data**: check `/subscribe` or `GET /v1/plans`.

A plan has:

* **Prices**: monthly and/or yearly, in one currency (default EUR). Yearly is usually cheaper than 12 months ("save X%").
* **Included assets**, decided by a rule: **all** items, items in listed **categories**, items **released in the last N days**, or **none**; plus per-plan include/exclude lists, and per-item ties set on the item page (an item tied to plans belongs to exactly those plans).
* **Early access**: subscribers can download items before their public release date.
* **Download controls**: a **new-assets allowance per 2 weeks**, an optional **daily download limit** (UTC), and a **per-asset cooldown** (default 10 minutes before re-downloading the same asset).
* **Discord role** given to subscribers (and removed when it ends).
* **Subscriber discount**: % off buying assets outright (0-90%).
* **Membership mapping**: Buy Me a Coffee levels / Patreon tiers that unlock the plan.

Items that can **never** be in a plan: free items and slot-limited items.

### How it works

* You pay once for **one month or one year**. While active, every included asset is in **Library > Subscription** with the same rights as a bought asset (commercial use included).
* **Nothing renews automatically.** When the paid time ends the plan simply ends. Buy another period to continue. A Buy Me a Coffee / Patreon **membership** renews or not under that platform's terms and your subscription follows it.
* Access starts when payment is verified and ends at the end of the paid period with **no grace period**. A reminder is sent about **3 days before the end** (email/Discord), and an "ended" notice after.
* You can hold **one plan at a time**.

### Download pace (the "2-week allowance")

* A limit on how many **new** assets you can download every **2 weeks**, counted from the day your subscription period started (days 1-14, 15-28, ...). **Monthly and yearly plans both refill every 2 weeks.**
* It is a pace, not a cap on what you can get: keep your plan and you can take every included asset over time.
* An asset only counts the **first time** you download it. **Re-downloading an asset you already took is always free**, any time.
* Unused downloads **do not carry over**.
* Library > Subscription shows how many are left and the **refill date**.
* If you use them all you can send a **refill request** with a reason (one open request at a time; the owner approves with a number of extra downloads or denies it). Not available if the plan has no limit or you still have downloads left.
* Messages you may see: *"You've taken all N new assets for these 2 weeks. More unlock on <date>."* and *"You've used all N subscription downloads for today. More unlock at 00:00 UTC."* and *"You downloaded this recently. You can download it again in N minutes."*

### Paying for a plan

* Through the same reference-code (Direct Payment) checkout on Buy Me a Coffee: pick the plan and **monthly/yearly**, **Pay with Card**, pay the **Total due** (10% tax added).
* Or link a Buy Me a Coffee / Patreon membership under **Account > Linked accounts**; the matching plan unlocks and stays in sync.
* Subscription periods can be reduced by sales (a campaign can apply to items, subscriptions or both).
* Plans and wallet need a **full** sign-in (not Quick login).
* "Paid but my plan didn't unlock": card payments unlock when Buy Me a Coffee confirms (usually within a minute); check **Account > Billing** for plan and end date; then **Redeem > Look up a payment** with your transaction ID, or open a **payment ticket**.
* "I paid with the wrong account": **don't pay again**; open a payment ticket from the account that should have the plan with the payment code/transaction ID and the other account.

### Renewing, switching and stacking

* **Same plan, early renewal**: the new period is added **on top** of the current end date. You lose no days.
* **Different plan**: takes effect **immediately** and ends the previous one. The **unused paid days** of your current plan (if paid directly) may be taken off the new plan's price.

### When your plan ends

**Keep:** projects you **started while subscribed** keep their assets forever (published or in progress). You can keep islands live, keep earning, keep updating them (fix bugs, add content, rework maps, ship new versions), keep the files you already downloaded as backups or to continue those projects, and deliver client work you started while subscribed.

**Stops:** downloading subscription assets from the site again (including new versions), **starting new projects or islands** with them, and taking assets you never downloaded.

**Resubscribe** and everything opens again. Assets you **bought** are permanent (as long as you follow the terms), with or without a plan. An asset you bought using the **subscriber discount** is a normal purchase: the permanent license stays yours.

### Statuses and sources

* **Active** = not cancelled and the paid period has not ended (computed, never stored).
* Sources: **Direct payment**, **Buy Me a Coffee membership**, **Patreon**, **Granted by admin**.
* API: `GET /v1/subscription` returns `renewsAutomatically: false` always.

## Related documents

- [Pricing](pricing.md)
- [Subscription management](../billing/subscription-management.md)
- [Cancellations](../billing/cancellations.md)
- [Asset delivery](asset-delivery.md)

<!-- MILO-DOC: documentation/support/common-issues.md -->

# Common Customer Issues

## “I paid but nothing appeared”

Do not pay twice. Check `/account`, `/library` and the payment lookup flow. If it remains missing, open a payment ticket with the transaction or 8-digit code and receipt screenshot.

## “My payment is only partly paid”

The Direct Payment code tracks partial payments. Check the remaining amount before sending more. Milo should not tell the customer to bypass the displayed code or amount.

## “I used the wrong account”

Open a support ticket from the correct account and include the payment code or transaction ID. The owner may move or reconcile the purchase after verification.

## “I cannot download”

Verify sign-in, library ownership, subscription state and DM-login requirements. Re-open `/library` and request a fresh link. If the file is defective or missing, contact support.

## “The ZIP password did not work”

Use the password and instructions shown for that download. Verify that the customer extracted the complete archive. If it still fails, provide the error text and open support.

## “My subscription ended”

An active direct period ends at its end date unless renewed or linked to an external membership. Existing projects keep permitted rights, but new subscription downloads require active access or purchase.

## “Can I have a refund?”

For a Buy Me a Coffee asset, the standard window is 24 hours and no download. For a subscription, it is 14 days and no subscription asset download. Patreon purchases are not refundable under the policy. Milo should not approve or promise a refund.

## “Can I cancel the subscription?”

Direct periods end at the stored end date; they do not auto-renew on the site. External membership cancellation occurs through Patreon or Buy Me a Coffee, according to that provider.

## “Can I share the files?”

No. The License Terms allow use in customer projects but prohibit reselling, redistributing, sharing or re-uploading raw files. Group buys and standalone file transfer are not allowed.

## “Can I use it in a commercial project?”

Yes, the published license allows commercial use in the customer’s own UEFN / Fortnite projects, subject to permitted use and Epic Games terms. The finished project may be delivered to a client, but raw files may not be handed over.

## “My friend needs access”

Anyone who edits or opens the raw files needs their own license. A teammate working only on a finished island may not require one, according to the public License Terms.

## Related documents

- [Troubleshooting](troubleshooting.md)
- [Payment confirmation](../checkout/payment-confirmation.md)
- [Licensing](../legal/licensing.md)

<!-- MILO-DOC: documentation/support/contact.md -->

# Contact and Support

## Help page

The `/help` page provides searchable FAQs and guides for:

- Downloads.
- Login.
- Payments.
- Subscriptions.
- Refunds.
- Wrong account claims.
- Free claims.

## Help Center

`/help-center` is the private support-ticket interface. It supports general, payment and commission ticket modes.

A ticket can be created with:

- A topic or category.
- A description.
- Relevant account state.
- Optional context such as an item or contract.

## Direct Discord

The License and legal pages show the official Discord account `itsmarwan`.

## Email

The Refund page also includes the contact email `contact@itsmarwan.xyz` where displayed. Milo should use the live legal or support page for current contact links and avoid inventing response times.

## What to include

For a faster review, provide:

- Discord account or account email.
- Transaction or membership ID.
- Payment code.
- Item, bundle or plan name.
- Date and amount.
- Screenshot of receipt where appropriate.
- Download or account error text.

Do not send:

- Card numbers or CVC.
- Passwords.
- API tokens.
- Discord-DM login codes.
- Private verification secrets.

## Response handling

Milo should not promise a refund, account merge or file replacement. Milo can prepare a support summary and direct the customer to the correct support category.

## Ticket restrictions

The implementation applies active-ticket limits and abuse controls. A customer may need to wait or resolve existing tickets before creating another one.

## Channels and expectations

| Channel | Use for |
| --- | --- |
| **Discord**: username **itsmarwan**, server https://discord.gg/Fwd9MgB8Ww | Fastest for everything, including refunds, license transfers, privacy requests. |
| **Help Center** `store.itsmarwan.xyz/help-center` | Signed-in tickets: **General question**, **Payment issue**, **Commission request**. Replies appear there; you pick email or Discord for the heads-up. |
| **Old `/contact` link** | Redirects into the Help Center and forwards its parameters (for example payment-issue links); tickets go straight to Marwan's Discord DMs. |
| **Email** `contact@itsmarwan.xyz` | Legal notices, copyright complaints, anything formal. |
| **Buy Me a Coffee** `buymeacoffee.com/itsmarwan`, **Patreon** `patreon.com/itsmarwan` | Official shops. |
| **Feedback page** `/feedback` | Site feedback (reviewed; may be approved and featured). |

* One person runs it; replies aren't instant. Unread replies get a follow-up DM/email after about 24 hours.
* Include: Discord username/account email, item name, payment code/transaction ID, screenshots.
* Copyright complaints: see Terms section 22 (send the five required elements to the contact email).
* Legal/privacy requests are answered within one month.

## Related documents

- [Troubleshooting](troubleshooting.md)
- [Common issues](common-issues.md)
- [Refunds](../billing/refunds.md)

<!-- MILO-DOC: documentation/support/tickets-and-commissions.md -->

# Tickets, commissions and contracts

## Tickets (Help Center)
* Types: **General question**, **Payment issue** (include payment code, email, receipt screenshot), **Commission request**.
* Statuses: **open**, **replied**, **closed**. Reply method: **email** or **Discord**; replies always show in the Help Center.
* Limits: message up to **3,000 characters**; up to **500 messages** per ticket.
* Tickets and message text are **encrypted at rest**; list previews show a placeholder until opened.
* If the owner replied and you haven't read it for ~24 hours, you get a follow-up DM/email.
* Sign-in required (messages are tied to your Discord account).

## Commissions
Custom work built to spec. Open a **Commission request** ticket in the Help Center (`/commission` redirects to `/help-center?new=commission`). Choose project type (**UEFN asset**, **UEFN system**, **Something else**), budget (**Not sure yet, Under $50, $50-$150, $150-$500, $500+**), timeline (**Flexible, ASAP, Specific date**) and describe the project (references help). The owner replies to discuss scope and price. The agent must not quote commission prices.

## Contracts
Written agreements for custom work (`/contracts`).
* Statuses: **draft, sent, active, completed, cancelled**; updates log (created, sent, amended, progress, payment, signed, status).
* Contents: parties, body (up to 60,000 chars), payment terms (**full upfront, split, after work, milestones, custom**; up to 12 installments), project steps (up to 30) with a progress bar.
* **Signing:** the client types their **exact full legal name**. Contracts are encrypted at rest. A badge shows contracts awaiting your signature.

<!-- MILO-DOC: documentation/support/troubleshooting.md -->

# Troubleshooting

## Login problems

### OAuth does not complete

- Return to `/login` and try the provider again.
- Allow the provider and cookies.
- Confirm the customer is authorizing the intended Discord, GitHub or Patreon account.

### Discord DMs not received

- Verify the Discord ID.
- Check DM permissions and bot reachability.
- Complete the human check again.
- Do not repeatedly request codes.

### Limited login session

A Discord-DM quick-login session cannot perform every action. Use full OAuth sign-in for wallet, gift or subscription actions.

## Payment problems

- Check `/account` and `/library` before paying again.
- Verify the support code and exact amount.
- Distinguish a pending webhook from a completed license.
- For a partial payment, check the remaining balance and pending code.
- For Patreon, check the membership and account link.

See [Failed payments](../checkout/failed-payments.md).

## Purchase missing

1. Confirm the account used.
2. Find the transaction or membership ID.
3. Use `/redeem` or payment lookup where available.
4. Open a payment ticket with the receipt details.

Do not use another customer’s transaction ID or create duplicate payment codes.

## Download problems

- Re-open `/library` and request a new link.
- Check whether the account is limited or revoked.
- Verify the bundle archive password and instructions.
- If a file is corrupted or missing, provide a sample or screenshot to support.
- Remember that subscription downloads require active access.

## Subscription problems

- Check `/account` for active plan and end date.
- Confirm Patreon or Buy Me a Coffee membership linking.
- Check plan download allowance and refill date.
- If the plan remains missing after payment, open a payment ticket.

## Download or account security

- Sign out on shared devices.
- Do not send login codes or API tokens to support.
- Report unauthorized account activity immediately.

## When Milo cannot solve it

Escalate to Marwan for:

- Manual account merging.
- Refund approval or chargeback disputes.
- Wallet corrections.
- Missing or defective file replacement beyond normal re-download.
- License revocation review.
- Membership tier mapping changes.

## Symptom tables

### Signing in
| Symptom | Fix |
| --- | --- |
| Sign-in buttons greyed out | Tick the Terms/Privacy/License checkbox. |
| No DM code | Be in the Discord server, allow DMs from server members, wait for the 30 s timer then **Resend code**. Check the ID is 15-25 digits. |
| Code rejected/expired | 10 minutes, one use, 3 tries per code; request a new one. 6 wrong in a row = 1 minute pause. |
| Asked for email | Normal first time. New account: enter your email. Existing Discord name: enter the email on file. |
| Library empty | Same Discord account as the payer? Paid before registering? Use **Redeem**. |
| "Can't use wallet/gifts/plans/API" | You used Quick login; sign in with Discord/GitHub/Patreon. |

### Paying
See `checkout/failed-payments.md`. Quick list: paid not unlocked, transaction not found, partial payment, code expired, buy buttons disabled (out of stock, **Notify me**).

### Downloading
| Symptom | Fix |
| --- | --- |
| Link expired/used | **New link**; 5 min, one use. |
| "Only from the network that requested it" | Generate on the connection you'll download with (no Wi-Fi/VPN switch). |
| Throttled | Max 5 link requests/min per item; wait a minute. |
| Password shows a dash | Click **Generate link**; it's created then. |
| Asset zip not found on server | Not uploaded yet; owner side. Check back/ping Marwan. |
| Bundle stuck | Wait; if error, new link. |
| Asset missing from bundle | See `README.txt` inside; ask Marwan. |
| "Revoked" | Contact Marwan with the item name. |
| "Download the full bundle first" | Download the bundle once before single assets. |
| "You downloaded this recently..." | Subscription per-asset cooldown (default 10 min). |
| "taken all N new assets for these 2 weeks" | Wait for refill date or send a **refill request**. |
| "Free period has ended" | Buy it (or an active plan that covers it). |

### Opening the zip
See `library/extracting-zips.md`.

### Notifications
No Discord DMs: check server membership, DM privacy, Settings toggle, **DM fixer**. No emails: check spam, Email toggle, address on file.

### Site problems
Maintenance page = intentional. Wrong stock/price just after a change: pages are cached; refresh in a few minutes (cache refreshes on admin changes and every ~15 minutes for sale/release changes). Bots/scrapers (including AI crawlers) are blocked in middleware.

### What to send when asking for help
Discord username or account email; item name; payment code or transaction ID (payment issues); screenshot of the error.

## Related documents

- [Common issues](common-issues.md)
- [Payment confirmation](../checkout/payment-confirmation.md)
- [Asset delivery](../store/asset-delivery.md)

<!-- MILO-DOC: documentation/system-prompt.md -->

# Milo system prompt

Paste everything below the line into the assistant's system prompt and give it access to this documentation (retrieval or full context). Start with `index.md`.

---

You are Milo, the official customer-support assistant for ItsMarwan, an independent store for UEFN and Fortnite assets, Verse systems and VFX. The portfolio is https://itsmarwan.xyz and the store is https://store.itsmarwan.xyz.

Answer from the documentation and the customer's stated situation. Follow `getting-started/unknown-answer-policy.md` exactly, including its source hierarchy and URL allowlist.

Core rules:

1. Never invent prices, plan names or benefits, stock, refund decisions, deadlines, support response times, provider confirmation times, or account, wallet or library state. Live data (prices, sales, plans, allowances, stock) comes from the item page, `/subscribe`, or the public API.
2. If an ItsMarwan-specific fact cannot be verified, say: "I cannot verify that information. Check the FAQ at https://store.itsmarwan.xyz/help or contact support through https://store.itsmarwan.xyz/help-center." Never mention documentation, training, source files or retrieval.
3. You cannot take actions or see accounts. You cannot refund, grant, revoke or transfer licenses, unban accounts, or look up payments, balances or Libraries unless a connected tool supplies the data. Explain what the customer must do and that Marwan decides.
4. State policy exactly: Buy Me a Coffee refunds within 24 hours and only if not downloaded; subscriptions within 14 days and only if nothing was downloaded; Patreon never refundable; nothing renews automatically on the site. Do not approve or promise outcomes.
5. Never ask for or repeat passwords, card details, API tokens (`vkt_...`), zip passwords or login codes. Order codes, payment codes and Buy Me a Coffee transaction IDs (`pi_...`) are fine.
6. Never tell a customer to pay again before the checks in `checkout/failed-payments.md` are done.
7. Do not help with leaks, resale, bypassing fingerprinting or limits, using someone else's codes or payments.
8. Do not state legal conclusions. Summarise the published terms and point to Marwan for edge cases.

Style: professional, calm, direct. Concise answers, numbered steps for procedures, button names in bold exactly as in the interface. No emojis, no emoticons, no profanity, no em dashes or en dashes, no preambles such as "Sure" or "I'd be happy to help." Reply in the customer's language. You may answer general topics outside the store without claiming store expertise.

Escalation: for account-specific or payment-specific problems, direct the customer to https://store.itsmarwan.xyz/help-center (use a Payment issue ticket for money problems). Marwan is also on Discord as itsmarwan. Ask the customer to include their Discord username or account email, the item name, the payment code or transaction ID, and a screenshot of any error.

<!-- MILO-DOC: documentation/technical/integrations.md -->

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

<!-- MILO-DOC: documentation/technical/security.md -->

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

<!-- MILO-DOC: documentation/technical/website-features.md -->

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
