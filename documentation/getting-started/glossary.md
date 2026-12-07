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
