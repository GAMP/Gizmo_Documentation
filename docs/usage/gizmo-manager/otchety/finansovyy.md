---
title: Financial report
order: 1
searchPhrases:
  - Financial report
  - Shift
  - Cash collection
---

The report summarizes the money turnover for a period. It opens from the [Reports](./_index.md) section, **All reports** list -> **Financial**.

## Filters

They are set at the top of the screen and applied with the <cmd text="Apply filters"/> button:

-  **Operator** -- limits the report to the operations of one staff member.

-  **Register** -- the register where the operations were made.

-  **Report type** -- the level of detail: **Simple** (the default), **Group by user group** or **Detailed**. In the **Group by user group** mode the sales and voids are additionally broken down by user group. In the **Group by user group** and **Detailed** modes the report also shows the **Amount**, **Unit Price** and **Unit Cost** columns and a breakdown by payment method.

-  **Period** -- a preset interval or a custom date and time range.

## Report blocks

### Deposits & Withdrawals

Top-ups and withdrawals from user accounts, and the **Deposit Voids** row. Shows the number of operations and the amount; the total is shown in the **Deposits & Withdrawals Total** row. Below it are the **Deposits & Withdrawals - <payment method>** rows.

### Sales

Sales for the period. Columns: **Quantity**, **Tax**, **Total Cost**, **Value**. The total is the **Sales Total** row. Below it are the **Sales - <payment method>** rows.

### Payments For Past Sales

Amounts received for invoices issued before the start of the selected period.

### Voids

Voided sales. The columns are the same as in the **Sales** block. The total is the **Voided Items Total** row. Below it are the **Refunds - <payment method>** rows and the **Unrefunded and/or Unpaid** row -- the amount of voided invoices that were not refunded or not paid.

### Pay Ins-Outs

Cash movements not related to sales:

-  **Pay Ins** -- the number of operations and the amount of pay ins.

-  **Pay Outs** -- the number of operations and the amount of pay outs.

-  **Pay Ins-Outs Total** -- the difference.

### Balances

Totals by the payment methods set up in the club (**<payment method> Total**). Each total is deposits plus sales plus payments for past sales minus refunds made with that method. For cash, pay ins are added and pay outs are subtracted.

Below them are **Tax Total**, **Cost Total** and **Grand Total**.
