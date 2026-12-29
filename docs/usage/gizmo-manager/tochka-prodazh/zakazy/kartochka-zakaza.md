---
title: Order card
order: 1
searchPhrases:
  - Order card
  - Order contents
---

The card opens when you double-click a row in the [order log](./_index.md). It holds the order contents, the payment breakdown and the user information.

## Header

The top part shows the order number, the date it was placed and two status labels:

-  payment -- **Paid**, **Partially Paid** or **Payment pending**; for a voided order -- **Voided**;

-  delivery -- **Delivered** or **Undelivered**.

On the right are the order processing buttons:

-  <cmd text="Accept order"/> -- for an order on hold;

-  <cmd text="Cancel order"/> -- for an order on hold or in progress;

-  <cmd text="Complete order"/> -- for an accepted order.

The <cmd text="Actions"/> menu:

-  **Print card** -- prints the order card.

-  **Refund** -- opens the [Void payment](./../void-payment.md) screen. Visible only with the **Void** permission. Unavailable if the order is on hold, processing, canceled, already voided or has several invoices.

## Order items

The order items are split into two groups: **Undelivered (N)** and **Delivered (N)**. Each item shows its name, unit price, quantity, amount and payment status.

Next to the group header are the <cmd text="Deliver all items"/> button, which closes the delivery of the whole order, and the <cmd text="Deliver items"/> button, which opens the [Delivering order items](./delivery.md) screen for handing out items one by one.

## Payment breakdown

Next to the payment status label is the <cmd text="Payment"/> button -- it is shown if part of the amount is still unpaid and the order is not on hold, canceled or voided, and goes to the payment screen. On the payment screen the method that the user chose in the client is already selected. If the user chose a method that is available in the client but turned off for the Manager (for example, **Deposit**), it is still shown and selected for this order, and the payment goes through. The register cart on the [Sales](./../prodazhi.md) tab does not offer such a method.

-  **Subtotal** -- the cost of the items without taxes and discounts.

-  **Taxes** -- the tax charged.

-  **Fee** -- the payment method fee.

-  **Discount** -- the discount applied.

-  **Minimal payment** -- the amount required to process the order.

-  **Total** -- the final amount due.

-  **Paid** -- the amount paid.

-  **Total left** -- the unpaid part of the amount. In the log it is shown in the **Outstanding** column.

-  **Refunded** -- the amount refunded.

**Fee**, **Discount** and **Minimal payment** are shown only if they are set for the order.

Below the breakdown are the order receipts (visible to an operator with the **View transactions** permission) and the order event history.

## User information

-  **Client** -- who placed the order.

-  **Branch** -- the branch where the order was placed.

-  **Host** -- the gaming station the order came from.

-  **Preferred payment method** -- the method the user chose.

-  **Notes** -- the user's comment on the order. If there is no comment, "No notes from customer" is shown.
