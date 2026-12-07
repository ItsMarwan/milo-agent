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
