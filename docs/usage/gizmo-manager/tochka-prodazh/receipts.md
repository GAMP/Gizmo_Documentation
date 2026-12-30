---
title: Receipts
order: 1.5
searchPhrases:
  - Fiscal receipts
  - Unprinted receipts
  - Reprint receipt
---

The tab shows the fiscal receipts for orders and deposit top-ups and their print status. Use it to find receipts that failed to print and print them again.

The tab opens in the **POS** section and is visible only if fiscal mode (a fiscal printer) is enabled for the operator's branch -- see [Taxes and Currency](./../../../configure/organization/taxes-and-currency.md). Without fiscal mode the tab is hidden, and opening it by a direct link takes you to the **Sales** tab. Viewing it requires the **View transactions** permission.

**IMAGE: Receipts tab with the receipt type switch and the list of receipts**

## Receipt types

A switch above the list selects the receipt type. The first type is selected by default.

-  **Order payments** -- sale receipts for order payments.

-  **Order refunds** -- refund receipts for orders.

-  **Order payments (unprinted)** -- only the sale receipts that were not printed.

-  **Order refunds (unprinted)** -- only the refund receipts that were not printed.

-  **Deposit payments** -- receipts for deposit top-ups.

-  **Deposit payments (unprinted)** -- only the unprinted receipts for deposit top-ups.

## Search and filters

The search button to the right of the switch opens the search box and filters. In the search box, enter the **ID** from the column of the same name; numbers only. Filters:

-  **Shift number** -- the shift the receipt was created in.

-  **Terminal** -- the register.

-  **Companion** -- the Gizmo Companion that prints the receipt.

<cmd text="Clear all"/> resets the filters, <cmd text="Cancel"/> closes the search.

## Columns

-  Status -- a colored dot. The legend opens from the button in the column header (**Receipt statuses**): **Success** -- printed, **Error** -- printing failed, **Pending** -- not printed yet.

-  **ID** -- the invoice number; for top-ups, the number of the deposit payment. It may differ from the operation number in the header of the operation card.

-  **Date** -- date and time.

-  **Type** -- **Income** or **Outcome**.

-  **Operator** -- who made the operation.

-  **Shift number** -- the shift of the operation.

-  **Terminal** -- the register.

-  **Companion** -- the Gizmo Companion that prints the receipt.

-  **Payment method** -- the number of payment methods; click it to see the list.

-  **Total** -- the receipt amount.

## Actions

-  <cmd text="Print receipt"/> -- the printer button in the row of a receipt with the **Error** or **Pending** status. Available only while the operator's own shift is open. The status is updated after printing.

-  **Go to source** -- a row menu item that opens the order or the deposit operation the receipt belongs to. Double-clicking the row does the same.

> [!NOTE]
>
> A printed receipt (status **Success**) cannot be printed again.

The order card is described in [Order card](./zakazy/kartochka-zakaza.md), the deposit operation card -- in [Deposits](./deposits.md).
