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
