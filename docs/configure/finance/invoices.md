---
title: Invoices
order: 5
---

**IMAGE: the Settings -> Financial -> Invoices page with its settings and the automatic invoicing table**

This section sets how invoices are issued and paid in Gizmo.

## Settings

-  **Withhold deposits for unpaid session time** -- when on, the part of the deposit that equals the cost of the unpaid time of the current session is blocked: it cannot be spent at the register or withdrawn from the deposit. This option is on by default.

-  **Auto-Login guests (After Deposit/Time Sale)** -- when on, after a deposit top-up or a time product sale in the Gizmo Manager POS, a guest with a host reservation is signed in automatically on the reserved host. Guests without a reservation and guests who already have an active session are skipped. In a new database this option is on.

-  **Auto-Delivery from Manager** -- when on, products and time products sold through Gizmo Manager are marked as delivered automatically, without the operator's confirmation. This option is on by default.

## Auto Invoicing

Here you set up automatic invoicing and payment. The settings are global and are set separately for two types of users: the table has two fixed rows, **Members** (registered users) and **Guests** (guest accounts). They are not tied to user groups.

The table has these columns:

-  **User group** -- the type of users the row applies to: **Members** or **Guests**.

-  **Auto invoice** -- when on, the user is invoiced automatically when the session ends.

-  **After minutes** -- how many minutes after the session ends the invoice is issued automatically. Until the invoice is issued, the guest's billing period stays open: if the guest signs in again (for example, after the PC restarts), billing continues and the tariff's start fee is not charged again.

-  **Auto pay from deposits** -- when on, the issued invoice is paid automatically from the user's deposit.

In a new database **Auto invoice** and **Auto pay from deposits** are on for both rows, and **After minutes** is 0.
