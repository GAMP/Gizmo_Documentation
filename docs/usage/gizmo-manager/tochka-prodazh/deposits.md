---
title: Deposits
order: 4
searchPhrases:
  - Deposit
  - Deposit top-up
  - Deposit refund
---

The tab holds the log of user deposit operations: top-ups, charges, credits and withdrawals. From here you open an operation card and refund a top-up.

The tab opens in the **POS** section. Viewing it requires the **View deposits** permission -- see [Permission card](./../../../configure/operators-and-permissions/permissions/permission-card.md).

**IMAGE: Deposits tab with the list of operations**

## Filters

The search button opens the filters: **Branch**, **Date**, **Operator**, **User**, **Payment method**, **Type** and **Voided** (**Yes**/**No**). No period is set by default. <cmd text="Clear all"/> resets the filters.

## Columns

-  **Type** -- **Deposit**, **Charge**, **Credit** or **Withdraw**.

-  **Payment method** -- how the money was paid in or out.

-  **Branch** -- the branch of the operation.

-  **User** -- the deposit owner.

-  **Balance** -- the deposit balance after this operation, not the current one. The current balance is shown in the [Users](./../users/users/_index.md) list.

-  **Operator** -- who made the operation.

-  **Date** -- the date and time of the operation.

-  **Refund time** -- when the operation was voided.

-  **Amount** -- the operation amount.

## Actions in the list

-  **Void** -- a row menu item. Available only for a top-up that has not been voided yet, and only with the **Void deposit** permission. Opens the [Void payment](./void-payment.md) screen.

-  Double-clicking a row opens the operation card.

## Operation card

The card opens from this tab, from the Deposits tab of the [user card](./../users/users/user-card.md) and from the [Receipts](./receipts.md) tab.

**IMAGE: Deposit operation card with the receipts block and the history**

-  The header shows the operation number, the status (**Paid** or **Refunded**) and the date. In fiscal mode, if the top-up receipt was not printed, a **Print required** badge is shown next to it.

-  **Deposit** -- the operation amount.

-  The payments block. In fiscal mode it has a **Receipts** section (visible only with the **View transactions** permission) with the status of each receipt (**Printed** or **Print required**) and a <cmd text="Print Receipt"/> button for an unprinted one. Printing is available only while the operator's own shift is open.

-  History -- the events of the operation: creation, payment and, if the operation was voided, the void.

-  **Client** and **Branch** -- on the right.

The <cmd text="Actions"/> button:

-  **Print card** -- prints the operation card.

-  **Refund** -- opens the [Void payment](./void-payment.md) screen. Available only for a top-up that has not been voided yet, and with the **Void deposit** permission.

> [!NOTE]
>
> A single top-up is refunded here. To pay out the user's whole deposit at once, use [Withdraw](./withdraw.md).
