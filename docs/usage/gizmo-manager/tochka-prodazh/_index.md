---
title: POS
order: 0.5
searchPhrases:
  - Register
  - POS
  - Sales
---

The section is for selling time and products, taking payments, managing user deposits and working with register shifts. It has six tabs, and **Sales** opens first. If fiscal mode is enabled for the branch, a seventh tab appears -- **Receipts**. Some tabs are visible only to an operator with the required permissions: **Payment log** and **Receipts** -- **View transactions**, **Orders** and **Unpaid Invoices** -- **View all orders**, **Deposits** -- **View deposits**.

The section opens from <cmd text="POS"/> in the left menu.

## Tabs

-  **Sales** -- the sales screen: cart, product range, checkout. Described in [Sales](./prodazhi.md).

-  **Payment log** -- the payments received. At the top is the period selector and the summary for the selected period: **Total income**, **Cash**, **Card**, **Other**, **Pay later** and **Total outcome**. Below it is the list of operations with the **Shift number**, **Invoice number**, **Date**, **Operator**, **Customer**, **Register**, **Group**, **Type**, **Payment method** and **Total** columns. You can narrow the list with the **Branch**, **Shift Id**, **Operator**, **User**, **Register**, **Transaction group**, **Transaction type** and **Payment method** filters. By default the current business day is shown -- its start and end are taken from the business day start and end settings.

-  [**Receipts**](./receipts.md) -- fiscal receipts, their print status and reprinting. Fiscal mode only.

-  [**Orders**](./zakazy/_index.md) -- the log of orders placed by users.

-  [**Electronic payments**](./online-payments.md) -- online payments through payment providers.

-  [**Deposits**](./deposits.md) -- operations on user deposits and top-up refunds. The **Balance** column shows the deposit balance after that specific operation, not the current one -- the current balance is shown in the [Users](./../users/users/_index.md) list, in the **Balance** column.

-  [**Unpaid Invoices**](./unpaid-invoices.md) -- user debts on unpaid and partially paid invoices, and paying them.

## Service screens

These screens are not tabs -- they open from actions in this section and in other sections:

-  [**Pay In-Out**](./pay-in-out.md) -- recording cash paid into or out of the register outside of sales.

-  [**Withdraw**](./withdraw.md) -- paying money out of a user's deposit.

-  [**Void payment**](./void-payment.md) -- voiding a paid order or deposit top-up and refunding the money.

## Shift and register

The cashier's work is tied to a register: when signing in to Gizmo Manager, the operator selects the register they will work at, and all their sales belong to it. The register selection and shift opening screens are described in [Login screen](./../login-screen.md).

From the sales screen you can also use <cmd text="Open cash drawer"/> -- it opens the drawer without making a sale. The button is inactive while the operator has no open shift.

If shifts are not disabled, the **Actions** menu on the sales screen has the **Open Shift** item, or **Close Shift** if the operator already has an open shift.

The totals of closed shifts are available in the [Reports](./../otchety/_index.md) section, in the **Shifts Log** report.

## Shift management

**Actions -> Manager Shifts** opens the **Active shifts** page -- the list of open shifts with the **Shift Id**, **Branch**, **Register**, **Operator**, **First name**, **Last name** and **Start** columns. The <cmd text="End"/> button in a shift row goes to closing that shift.

**IMAGE: Active shifts page with the list of open shifts and the End button in a shift row**

The **Close the shift** page shows the branch, register, operator and shift start time. The **Financial summary** block shows the **Expected** amount and the **Actual value** field for each payment method, and the **Final Total**. The <cmd text="Continue"/> button closes the shift, and <cmd text="Cancel"/> returns you to the list.

The **Expected** column, the expected total and the breakdown of the cash amount into **Payments**, **Pay In** and **Pay Out** are visible only to an operator with the **View expected** permission. Without it the operator enters the actual amounts without seeing the expected ones.

**IMAGE: Close the shift page with the Financial summary block: expected and actual amounts per payment method**

> [!WARNING]
>
> If the expected and actual amounts differ, find out why first. Do not enter the expected amount in place of the actual one.

How to close a shift is described in [How to manage shifts in the Manager](./../../../tutorials/operations/shifts.md).
