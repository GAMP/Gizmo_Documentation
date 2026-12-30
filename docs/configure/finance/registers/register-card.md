---
title: Register card
order: 1
---

**IMAGE: the register card with the register settings and the two default register switches**

The register card opens when you create a new register or double-click an existing one in the list.

## Register settings

-  **Branch** -- the branch the register belongs to. This field is required.

-  **Stock** -- the stock linked to this register. It is used to track stock when you sell products.

-  **Companion** -- the Gizmo Companion that works with this register.

-  **Number** -- the sequence number of the register.

-  **Name** -- the name of the register. This field is required.

-  **Start Cash** -- the amount of cash planned for the start of a shift on this register.

-  **Payment Terminal Number** -- the ID number of the payment terminal connected to this register.

-  **Receipt Printer Number** -- the ID number of the receipt printer connected to this register. If the number is set, a non-fiscal receipt is printed automatically after an order is paid in full, a deposit is topped up (including online) or money is refunded. Fiscal mode does not affect this, so two receipts may come out: a fiscal one and an ordinary one. To stop printing ordinary receipts, leave the field empty; to skip one for a single operation, clear the **Print Receipt** check box when taking the payment. No receipt is printed when money is withdrawn from a deposit, when a session is paid from the deposit automatically, or when a guest who has a phone or email in the profile pays for an order in Gizmo Client. Gizmo Companion from version 3.0.119 or later is required.

-  **Default operator** -- the operator who is shown as the cashier in receipts for operations without an operator, for example online payments or payments from Gizmo Client. The default value is **Unspecified**.

Next to the **Stock** and **Companion** fields there is a link icon: it opens the [stocks](./../../../usage/gizmo-manager/magazin/warehouses.md) or [companions](./../../server/companions/_index.md) list in a new tab (the tooltips are "Open stocks in a new tab" and "Open companions in a new tab"). Unsaved changes to the register stay in the current tab.

## Default register

At the bottom of the card there are two switches:

-  **Default register for branch** -- the register is used by default within its branch, for example for automatic invoicing.

-  **Global default register** -- the register is used by default in the whole system.
