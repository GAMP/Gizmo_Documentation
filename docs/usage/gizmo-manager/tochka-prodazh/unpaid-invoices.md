---
title: Unpaid Invoices
order: 5
searchPhrases:
  - Debts
  - Outstanding balance
  - Pay later
  - Close Balance
---

The tab collects user debts: unpaid and partially paid invoices grouped by user. From here a debt is paid right away -- for one user or for several.

The tab opens in the **POS** section. Viewing it requires the **View all orders** permission -- see [Permission card](./../../../configure/operators-and-permissions/permissions/permission-card.md). How users run up a debt is described in [How to enable postpay](./../../../tutorials/staff/postpay.md).

**IMAGE: Unpaid Invoices tab with the list of debtors and the Pay button**

The list includes users who have non-voided invoices with the unpaid or partially paid status and a non-zero outstanding amount. It is sorted by debt, largest first. If there are no debts, "No unpaid invoices" is shown.

## Search and filters

The search button opens the search box and filters. The search box looks for the text in the username, phone, email and last host at once. Filters ("contains" condition): **Username**, **Phone**, **Email**, **Host**. <cmd text="Clear all"/> resets the filters and closes the search.

## Columns

-  Checkbox -- selects the user for a combined payment. The header checkbox selects all users in the filtered list.

-  **Username**.

-  **Phone** and **Email**.

-  **Last host** -- the host of the latest unpaid invoice.

-  **Unpaid invoices** -- the number of invoices with a debt.

-  **Deposit** -- the user's current deposit amount.

-  **Unpaid sum** -- how much is left to pay across all the user's invoices.

-  **Pay** -- the button that pays this user's debt.

## Actions

-  <cmd text="Pay"/> in a row -- opens the payment screen for all unpaid invoices of the user.

-  <cmd text="Pay selected"/> -- appears above the list when at least one user is selected, next to "N users selected" and "amount unpaid". Opens the payment screen for all invoices of the selected users.

-  Double-clicking a row opens the user's **Close Balance** window.

## Close Balance window

This is the same window that the **Close Balance** command opens on the [Map](./../map/_index.md), but from this tab it only shows the invoices: the user is not logged out and the active session is not invoiced.

**IMAGE: Close Balance window with the user's invoices**

-  Invoice table: **Invoice**, **Creation Time**, **Operator**, **Host**, **Items**, **Total**, **Outstanding**. Use the checkboxes to select the invoices to pay.

-  At the bottom -- **Deposit** and **Outstanding** for the selected invoices.

-  For a guest there is a **Release guest** checkbox (on by default): if all invoices are paid, the guest account is released after payment.

-  <cmd text="Payment"/> -- goes to the payment screen for the selected invoices. If there is nothing to pay, <cmd text="Accept"/> is shown instead.

When the window is opened with the **Close Balance** command on the map, the active session is invoiced. If **Auto invoice** and **Auto pay from deposits** are on for the user type (member or guest) in [Invoices](./../../../configure/finance/invoices.md#auto-invoicing), the session invoice is paid from the deposit right away. An invoice paid in full is listed without a checkbox, and if nothing is left to pay, <cmd text="Accept"/> closes the window (and releases the guest, if **Release guest** is on). If the deposit is not enough, the invoice becomes partially paid and only the rest is left to pay.

## Payment screen

On the **Review and pay** screen you select the payment method and make the payment -- the same way as on the [sale payment screen](./prodazhi.md). The selected invoices are paid in full and with one method. The **Pay later** method cannot be selected here. After the payment, and with the Back button, you return to the Unpaid Invoices tab.
