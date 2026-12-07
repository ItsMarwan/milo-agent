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
