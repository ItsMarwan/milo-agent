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
