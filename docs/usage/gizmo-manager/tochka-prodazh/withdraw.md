---
title: Withdraw
order: 7
searchPhrases:
  - Deposit withdraw
  - Return deposit
  - Deposit annulment
---

The screen pays money out of a user's deposit -- for example, when a customer leaves and takes the remaining balance. Unlike refunding a single top-up (see [Deposits](./deposits.md)), here an amount is taken from the deposit as a whole.

The operation requires the **Withdraw** permission -- see [Permission card](./../../../configure/operators-and-permissions/permissions/permission-card.md). The screen opens with the **Withdraw** command:

-  on the [Map](./../map/_index.md) -- in the **Other actions** menu of the selected station (Ctrl+Alt+D). The command is available if one station is selected and a user is logged in on it; if several users are logged in on an endpoint, Gizmo asks you to pick one;

-  in the [Users](./../users/users/_index.md) list -- in the **Other actions** menu, if exactly one user is selected (Ctrl+Alt+D);

-  in the [user card](./../users/users/user-card.md) -- in the **Actions** menu.

The command is not available for a deleted user.

## Warning

When the screen opens, the **Deposit annulment** window appears: the operation writes off all of the customer's deposits for the whole period.

-  <cmd text="Go to customer deposits to refund"/> -- opens the Deposits tab of the user card, where a single top-up can be refunded.

-  <cmd text="Continue annulment"/> -- closes the window and keeps you on the withdraw screen.

**IMAGE: Withdraw screen with the refund methods and the amount**

## Fields

-  **Amount** -- the amount to pay out and the user with the current balance.

-  **Reason for withdraw** -- a note for the operation. Set it with the pencil button in the **Reason for withdraw** window. Only staff can see the reason.

-  **Select refund method** -- how the money is paid out. The list shows the enabled payment methods available in the Manager, except **Deposit** and points. Online methods (through a payment provider) are unavailable, and so is **Credit Card** if a payment terminal is connected to the register.

-  **Refund amount (max. N)** -- the amount to pay out. Enter the amount or click <cmd text="Autofill"/> to fill in the maximum -- the available deposit balance, then click <cmd text="Accept"/>. If **Withhold deposits for unpaid session time** is on in the [Invoices](./../../../configure/finance/invoices.md) settings, the cost of the unpaid time of the current session is not included in the maximum.

-  <cmd text="Refund"/> -- makes the operation. After it, the <cmd text="OK"/> button returns you to the screen the withdraw was opened from.

A temporary (joined) guest account cannot withdraw: it has no persistent deposit, so there are no refund methods and the maximum is zero.

## Fiscal mode

If fiscal mode with the Russian tax system is enabled for the branch and **Treat Deposits as Service** is on in [Taxes and Currency](./../../../configure/organization/taxes-and-currency.md), the screen shows the warning "The deposit is set as a service. A receipt cannot be printed for this operation."
