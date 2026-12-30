---
title: Pay In-Out
order: 6
searchPhrases:
  - Pay in
  - Pay out
  - Cash float
---

The screen records cash that enters or leaves the register outside of sales: the change float at the start of a shift, money for purchases, the change brought back.

The screen opens from the **Sales** tab: <cmd text="Actions"/> -> **Pay In-Out**. The item is visible to an operator who has at least one of the **Make pay-ins** or **Make pay-outs** permissions, and is available only while the operator's own shift is open.

**IMAGE: Pay In-Out screen with the type switch, note and sum**

## Fields

-  **Pay In** / **Pay Out** -- the operation type. **Pay In** is selected by default. The switch is active only if the operator has both permissions; with only **Make pay-outs**, the type is set to **Pay Out** right away.

-  **Note** -- the reason for the operation, for example "Change float".

-  **Sum** -- the cash amount. While you enter the sum, an <cmd text="Accept"/> button appears to confirm the value.

-  <cmd text="Pay"/> -- makes the operation and returns you to the **Sales** tab. The button is active when the sum is greater than zero.

Operations are cash only. They are included in the shift totals and in the [Financial report](./../otchety/finansovyy.md).

## Fiscal mode

If fiscal mode is enabled for the branch, a pay-in or pay-out receipt is printed for each operation. You cannot pay out more than the register holds according to the fiscal shift. If the receipt fails to print, the operation is canceled.

Working with cash during a shift is described in [How to manage shifts in the Manager](./../../../tutorials/operations/shifts.md).
