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
