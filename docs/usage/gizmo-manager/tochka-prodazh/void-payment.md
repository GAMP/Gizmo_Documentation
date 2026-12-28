---
title: Void payment
order: 8
searchPhrases:
  - Void
  - Refund
  - Cancel order
  - Cancel top-up
---

The screen voids a paid order or a deposit top-up and, if needed, refunds the money. The same screen is used for invoices and for deposits.

## Where it opens

-  Voiding an order: the **Void** row menu item on the [Orders](./zakazy/_index.md) tab or in the user card, <cmd text="Actions"/> -> **Refund** in the [Order card](./zakazy/kartochka-zakaza.md), and canceling a paid reservation. Requires the **Void** permission. Additional permissions in the same group limit which invoices can be voided: **Void closed shift invoices**, **Void past day invoices**, **Void non owned invoices**, **Void used time invoices** and **Void non current branch invoices** -- see [Permission card](./../../../configure/operators-and-permissions/permissions/permission-card.md). In the order card the item is unavailable if the order is on hold, processing, canceled, already voided or has several invoices.

-  Voiding a top-up: **Void** in the row menu on the [Deposits](./deposits.md) tab or in the user card, <cmd text="Actions"/> -> **Refund** in the deposit operation card. Requires the **Void deposit** permission. Available only for a top-up that has not been voided yet.

**IMAGE: Void payment screen with the refund method selection**

## Fields

On the left are the payment details: **Amount**, for a deposit -- **Payment method**, **Operator**, **Date**, and the user with the current balance. When voiding a top-up there is a **Print Receipt** checkbox.

**Select refund method** -- where to return the money:

-  **Original Payments** -- refund the same way the customer paid. For a deposit top-up this is the only option. For an order it is offered if the order was paid with several payments: each one is refunded in full to its own method.

-  A payment method -- for an order paid with one payment: the original method and, without fiscal mode, also **Deposit** (except for temporary guest accounts).

-  **No Refund** -- void without returning money.

**Refund amount** -- a field with a maximum. Shown only if a partial refund is allowed: for an order paid with one payment, and for a top-up unless the full-amount rule applies (see below). Otherwise the whole amount is refunded.

<cmd text="Refund"/> -- makes the operation. While it runs you cannot leave the screen. On success "Refund was successful" or "Void was successful" is shown, and <cmd text="OK"/> returns you to the original screen.

## Limitations

-  The maximum refund for a top-up is the available deposit balance: the spent part cannot be refunded.

-  For a reservation the refund amount is limited by the reservation's cancellation terms.

## Fiscal mode

If fiscal mode is enabled for the branch:

-  refunding to **Deposit** is not available;

-  if **Treat Deposits as Service** is on, a top-up is refunded only in full;

-  a refund receipt is printed after the void. If the receipt fails to print or its status cannot be confirmed, the operation still stays completed and a warning is shown -- handle the receipt manually or check it on the device.
