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
