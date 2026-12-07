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
