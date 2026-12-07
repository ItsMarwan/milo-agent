# Pricing, Currency and Sales

## Product prices

Asset prices are stored as native currency values in the live catalog. Milo must read the current live item page or API data rather than invent a price.

## Display currency

Customers can switch display currency. The switcher converts values for display. The confirmed business rule is:

- Display conversions may lag live exchange rates.
- Checkout charges the item’s native listed price.
- Mixed-currency carts show totals grouped by native currency.

## Item sales

The confirmed implementation supports:

- Item-level sale prices.
- Group sales for all items or selected items.
- Sale start and end dates.
- Seasonal events.
- Bundle discounts.
- Subscription-plan sales.

Item-level sale configuration can override broader campaigns. Checkout rechecks pricing server-side and uses the price snapshot selected by that checkout.

## Bundle pricing

Bundle price is calculated from the included assets and the bundle discount. Later bundle content or sale changes do not change a completed purchase. Milo should not promise a bundle’s historical price or retroactive credit.

## Subscriber discounts

An active plan can store a subscriber discount percentage. Eligible outright purchases can be discounted for that subscriber. Exact percentage and eligible items must come from the live plan or checkout quote.

## Vouchers

A voucher can be:

- Percentage or fixed amount.
- For all items or selected items.
- Subject to minimum order, start date, end date and usage limits.
- Limited to one use per account or a global use count.

Fixed-value vouchers must match the order currency. A voucher is rechecked during payment-code creation and cannot reduce an order below the minimum payable amount.

See [Payment confirmation](../checkout/payment-confirmation.md).

## Refund and sale relationship

A later sale does not create a refund or price adjustment for an earlier purchase. This is explicitly stated in the Terms and Refund Policy.

## Troubleshooting

- If displayed currency differs from the checkout amount, explain that it is a display conversion.
- If a voucher is rejected, check applicability, currency, minimum, expiration and one-use limits.
- If a sale price disappears at checkout, a sale may have ended or the server snapshot may differ.

## Exact pricing mechanics

### Native currency

Every item has a **native currency**: **USD, EUR or GBP**. You are **charged in the native currency**, because Direct Payment matches your payment against an exact snapshotted amount.
Plans have their own currency (default EUR). Wallet top-ups are in **EUR**.

### Display currency (cosmetic)

* The currency switcher shows prices in **47 currencies** (USD, EUR, GBP, EGP, AED, SAR, ..., JPY, INR, AUD, NZD...). It is a **display convenience only**.
* Conversion uses live rates (cached about 24 h, with a built-in fallback table). Rates **may lag the market** and are **not exact**.
* **The amount you actually pay is always the native listed price** (plus tax) in the native currency.

### Direct Payment tax

* **Flat 10%** on every Direct Payment (reference-code) order, regardless of item, currency or buyer location.
* `tax = round(subtotal x 0.10, 2)`; `Total due = subtotal + tax`, rounded to cents.
* The subtotal is **after** any sale and voucher, **before** wallet credit.
* Wallet **top-up** codes carry **no tax** (tax is charged when the wallet is spent).
* Payments made directly on a Buy Me a Coffee item page or Patreon use those platforms' own pricing and tax; Terms: you are responsible for any VAT/sales tax in your jurisdiction unless a platform collects it at checkout.

Example: subtotal 20.00 -> tax 2.00 -> Total due 22.00. With a 5.00 wallet balance applied, you pay 17.00 on Buy Me a Coffee.

### Sale price resolution

1. An **item-level sale** (set on the item) always beats a campaign.
2. Otherwise a live **campaign** (site-wide or targeting listed items) applies; if several match, the **most specific** (an item list beats site-wide), then the most recently created, wins.
3. A campaign can apply to **items**, **subscriptions** or **both**. Discount is **percent** or **fixed amount**, never below 0.
4. Sales have start/end dates; an end date can be blank (runs until switched off).
5. An item with a sale price of 0 is treated as **free** for claiming (but not for subscription-only / unreleased items).

### Bundle price

`subtotal = sum(asset prices, using sale prices only if the bundle allows sales)`; `discount = percent of subtotal or fixed (capped at subtotal)`; `total = subtotal - discount`. See `store/bundles.md`.

### Plan price display

* Yearly saving % = `(12 x monthly - yearly) / (12 x monthly)`, rounded; shown only when yearly is actually cheaper.
* With a sale, the card shows the sale price and the regular price struck through; yearly "per month" = yearly price / 12.
* "Best value / only X more" hints appear when a pricier plan in the same currency and interval costs at most **25%** more but includes more assets.
* Switching plans credits unused paid days; the checkout **quote** recomputes everything on the server.

### Vouchers and subscriber discount

* A voucher takes a **pre-tax** amount off; the order is never reduced below **1.00 (pre-tax)** because a payment of 0 cannot be matched.
* The discount is split **proportionally** across eligible lines.
* The subscriber discount works the same way (percent of eligible lines, capped so the order stays at least 1.00).
See `store/sales-and-vouchers.md`.

### Overpayment threshold

Paying more than the exact total: if the overpayment is **more than 1.00** of the code's currency, you are asked to add it to your wallet or leave it as a tip; **1.00 or less** is treated as a small tip silently.

### Rounding

All money is rounded to **2 decimals** (cents).

### What price changes do NOT give you

Prices, sales and bundle discounts may change at any time. They **do not apply retroactively**: no refund, credit or price adjustment for buying before a sale (Terms section 5 and 8).

## Related documents

- [Assets](assets.md)
- [Subscriptions](subscriptions.md)
- [Checkout process](../checkout/checkout-process.md)
- [Refunds](../billing/refunds.md)
