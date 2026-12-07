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
