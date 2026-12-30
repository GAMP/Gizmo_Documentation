---
title: Stock Items
order: 6
searchPhrases:
  - Stock items
  - Stock level
  - Product stock
---

The tab shows the current stock of products that have **Stock control** turned on -- in total and for each warehouse. Use it to see what is running low or out of stock. The tab is read-only.

It opens in <cmd text="Shop"/> -> <cmd text="Stock Items"/>.

**IMAGE: the Stock Items tab with a product row and its breakdown by warehouse**

## Columns

Each product takes a main row and one detail row per warehouse it is stored in.

Main row:

-  **Name** -- the product.

-  **Group** -- the product group.

-  **Type** -- **Product** or **Service**.

-  **Barcode** -- the product barcode.

-  **Branch**, **Stock** and **Stock type** -- the branch, warehouse and warehouse type (**Selling Point** or **Warehouse**) if the product is stored in one warehouse. If it is stored in several, the **Stock type** column shows **Multiple** and **Stock** is empty.

-  **Available** -- the total stock in all shown warehouses. Highlighted in red if the stock alert threshold is reached in at least one warehouse.

Detail rows show the branch, the warehouse, its type and the stock in this warehouse as "X of Y", where Y is the total. A warehouse where the stock alert threshold is reached is highlighted.

**Name**, **Type** and **Barcode** can be sorted by clicking the header. The list is split into pages.

> [!NOTE]
> 
> The stock alert threshold is set in the **Stock alert** field of the [Product card](./products/kartochka-produkta.md) or the [Bundle card](./bundles/bundle-card.md).

## Search and filters

The button with the magnifier icon opens the search field and the filters:

-  **Branch** -- available only with the **Stock level global** permission.

-  **Stock type** -- **Selling Point** or **Warehouse**.

-  **Stock** -- available only with the **Stock level branch** permission.

-  **Group** -- the product group.

-  **Available** -- **Any**, **Low** (the stock alert threshold is reached) or **Out of stock**.

<cmd text="Clear all"/> resets all filters.

## Permissions

The tab is shown if the operator has the **Stock level** permission. See [Permissions](./../../../configure/operators-and-permissions/permissions/_index.md).

## Related pages

-  [Stock Transactions](./stock-transactions.md) -- how the stock changed.

-  [Inventory](./inventory.md) -- receiving, moving and writing off products.

-  [Warehouse](./../../../tutorials/sales/shop/warehouse.md) -- a step-by-step guide to stock tracking.
