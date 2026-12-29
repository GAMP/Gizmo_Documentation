---
title: Products
order: 1
---

The tab lists the items available for sale. A product created here appears on the [Sales](./../../tochka-prodazh/prodazhi.md) screen and, if set up accordingly, in the client shell.

It opens in <cmd text="Shop"/> -> <cmd text="Products"/>.

## Columns

-  **Name** -- the item name.

-  **Barcode** -- the code for the scanner.

-  **Status** -- **Active** or **Archived** (deleted).

-  **Award** -- the points the user earns for buying it.

-  **Price** -- the sale price.

-  **Type** -- **Product** or **Service**.

-  **Group** -- the product group that defines where the item appears on the cashier's screen.

All columns except **Group** can be sorted by clicking the header.

## Actions

-  <cmd text="Create product"/> -- opens an empty [Product card](./kartochka-produkta.md).

-  <cmd text="Delete"/> -- deletes the selected items after confirmation. A deleted product gets the **Archived** status; you can bring it back with the <cmd text="Reactivate"/> button in its card.

-  **Search and filters** -- the button with the magnifier icon opens the search by name and the filters:

   -  **Status** -- by default only active products are shown;

   -  **Branch** -- shows only the products enabled in the selected branch. Deleted and disabled branches are not listed.

   <cmd text="Clear all"/> resets the filters.

Double-click a row to open the card of an existing product. Ctrl+A selects all rows.

> [!NOTE]
> 
> The tab and its buttons depend on the operator's permissions for products: **Access** shows the tab, **Create** enables <cmd text="Create product"/>, **Delete** enables <cmd text="Delete"/>. See [Permissions](./../../../../configure/operators-and-permissions/permissions/_index.md).

## Related sections

Item stock is tracked in the warehouse -- see the **Stock Items** and **Stock Transactions** tabs of the [Shop](./../_index.md) section. The groups that sort products on the cashier's screen are set on the **Product Groups** tab.
