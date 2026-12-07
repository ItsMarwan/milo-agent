# Orders and Purchase Records

## What customers can see

Signed-in customers can view purchase and order information in Account areas:

- `/account?tab=orders` or the Orders tab.
- Account license and spent-total records.
- Library records for paid, free, gift and subscription acquisitions.
- Active Direct Payment codes and partial payment status.
- Wallet ledger entries.

## Available order information

Depending on the record, the interface can show:

- Item or bundle name.
- Amount and currency.
- Payment channel.
- Purchase date.
- License status.
- Download status.
- Gift or subscription relationship.
- Revocation reason, if applicable.

## Invoices

The repository does not confirm a PDF invoice or formal tax-invoice generator. Milo must not promise an invoice document unless the live account or support interface provides it.

Where a formal invoice is required, direct the customer to the Help Center and ask them to provide a transaction or payment reference without exposing payment-card details.

## Tax and receipt

The Terms state that transaction taxes owed in the customer’s jurisdiction remain the customer’s responsibility except when the payment platform collects them automatically.

Buy Me a Coffee or Patreon may provide their own payment receipts or transaction records. Milo should distinguish a provider receipt from the site license record.

## Missing invoice or order

- Check `/account` and `/library` for the license.
- Find the Buy Me a Coffee or Patreon transaction ID.
- Do not provide card details or passwords.
- Open a payment ticket if the provider receipt exists but the account record is missing.

## Receipts you do get

### Receipts you do get

| Where | What it shows |
| --- | --- |
| **On-site receipt** (right after **Pay with Card**) | Item(s), how you pay, price, tax, **Total due**, **Paid so far**, payment code, stamp (**Success / In your library / In progress / Failed**). |
| **Account > Orders** > open an order | **Order details**: Payment summary (**Subtotal, Tax, Paid with wallet, Paid via payment, Overpaid, Total / Total charged**), bundle contents, payment method, payment code, payment reference, ordered/paid timestamps, **Order ID**. |
| **Email receipt** | Sent on a successful purchase when email notifications are enabled: item, amount, currency, transaction ID. |
| **Discord DM** | A DM notice when Discord DM notifications are enabled. |
| **Buy Me a Coffee receipt email** | Sent by Buy Me a Coffee itself; contains the `pi_...` transaction ID. |
| **Patreon** | Patreon's own pledge receipts. |
| **Account > Billing** | Wallet ledger (last 50 entries) and open payment codes. |

### Tax

* Direct Payment adds a **flat 10% tax** shown as its own line on the receipt.
* The Terms say buyers are responsible for sales tax/VAT in their own jurisdiction **except** where a payment platform collects it at checkout.
* The site does not claim to be a VAT-registered seller in the docs; don't state VAT numbers or registration details.

### Proof of purchase

The Order ID, payment code, and transaction ID are the identifiers Marwan will ask for. Screenshots of the Buy Me a Coffee receipt are the most useful evidence.

## Related documents

- [Payment confirmation](../checkout/payment-confirmation.md)
- [Library](../account/library.md)
- [Contact](../support/contact.md)
