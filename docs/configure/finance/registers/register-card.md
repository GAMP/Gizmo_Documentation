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

-  **Idle Timeout** -- the idle timeout of the register in seconds. Empty by default (**Disabled**).

-  **Payment Terminal Number** -- the ID number of the payment terminal connected to this register.

-  **Receipt Printer Number** -- the ID number of the receipt printer connected to this register.

-  **Default operator** -- the operator who is shown as the cashier in receipts for operations without an operator, for example online payments or payments from Gizmo Client. The default value is **Unspecified**.

Next to the **Stock** and **Companion** fields there is a link icon: it opens the [stocks](./../../../usage/gizmo-manager/magazin/warehouses.md) or [companions](./../../server/companions/_index.md) list in a new tab (the tooltips are "Open stocks in a new tab" and "Open companions in a new tab"). Unsaved changes to the register stay in the current tab.

## Default register

At the bottom of the card there are two switches:

-  **Default register for branch** -- the register is used by default within its branch, for example for automatic invoicing.

-  **Global default register** -- the register is used by default in the whole system.
