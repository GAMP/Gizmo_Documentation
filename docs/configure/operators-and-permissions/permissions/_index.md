---
title: Permissions
order: 2
---

**IMAGE: the Settings -> Operators and permissions -> Permissions page with the table of permission presets**

Here you set up permission presets -- the permission sets assigned to operators.

The table shows all presets you have created:

-  **Name** -- the name of the preset.

-  **Permissions** -- the total number of permissions turned on.

-  **Operators** -- the number of operators the preset is assigned to.

To create a new preset, click <cmd text="Create permission"/> in the corner of the page.

To edit an existing preset, double-click its row in the table. The [permission card](./permission-card.md) opens.

You cannot delete a preset in Gizmo Manager: there is no delete button in the list or in the card.

## Default presets

When a new database is created, Gizmo creates five presets: **Cashier**, **Manager**, **Technician**, **Marketer** and **Owner**. The permissions of each preset are predefined; you can change them in the preset card. The **Owner** preset gets all permissions except **Create user (basic)** and **Refund card payments without delay**.

> [!NOTE]
>
> Presets are filled only when a database is created. A permission that appears in an update is not added to existing presets: for example, after an update nobody has **Refund after the period has expired** (see [Invoices](./../../finance/invoices.md)) or the permissions of the **Orders** group (see [Permission card](./permission-card.md#orders)), not even the owner, until you turn them on in the preset.

The built-in operator **Admin** is created with the **Owner** preset. Change its default password right away.
