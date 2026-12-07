# ItsMarwan support knowledge base (merged)

Documentation for Milo, the ItsMarwan customer-support assistant. This set merges the original hand-written pack with a second pack generated directly from the site's source code, keeping every topic from both.

* Start with `index.md` (directory map and question routing).
* Use `system-prompt.md` as the assistant's system prompt.
* `getting-started/unknown-answer-policy.md` defines the mandatory no-invention, URL and style rules.
* Each topic file starts with the original summary and then adds an "exact facts" section with constants taken from the code (code lifetimes, rate limits, the 10% Direct Payment tax, refund windows, API limits).
* Live data (prices, plan contents, allowances, stock, sales) is deliberately not stored here. Check the item page, `/subscribe` or the public API.
* Legal wording is summarised from the live pages dated 2026-12-01. If those pages change, update `legal/` and `billing/refunds.md`.

Folders: `getting-started`, `store`, `checkout`, `billing`, `account`, `library`, `support`, `legal`, `technical`, `developer`.
