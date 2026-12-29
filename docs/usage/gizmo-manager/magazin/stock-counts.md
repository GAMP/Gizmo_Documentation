---
title: Stock Count
order: 4
searchPhrases:
  - Stock count
  - Stock audit
  - Stocktaking
---

The tab lists stock counts (stock audits) -- records that compare the quantity of products the system expects in a warehouse with the quantity actually counted. A stock count records shortages and surpluses but does not change the stock: to bring the stock in line, create an inbound or an adjustment on the [Inventory](./inventory.md) tab.

It opens in <cmd text="Shop"/> -> <cmd text="Stock Count"/>.

**IMAGE: the Stock Count tab with the list of stock counts**

## Columns

-  **Id** -- the stock count number.

-  **Date** -- when the stock count was created.

-  **Stock** -- the warehouse that was counted.

-  **Branch** -- the branch of the warehouse.

-  **Operator** -- who created the stock count.

-  **Type** -- **Manual** (created on this tab), **Shift Open** or **Shift Close** (counts tied to opening or closing a shift; only one count of each type is allowed per shift).

-  **Entries** -- the number of counted products.

-  **Shortage** -- the number of products whose actual quantity is lower than expected.

-  **Surplus** -- the number of products whose actual quantity is higher than expected.

The list is split into pages. Double-click a row to open the stock count for review.

## Search and filters

The button with the magnifier icon opens the search field and the filters **Date**, **Branch**, **Stock**, **Type** and **Operator**. <cmd text="Clear all"/> resets all filters.

## Creating a stock count

The <cmd text="Create stock count"/> button opens the **Create stock audit** form.

-  **Branch** and **Stock** -- the warehouse to count. After you select a warehouse, the table is filled with the products tracked in this warehouse.

-  **Products** -- the product table. Other products are added through the **Search** field.

   -  **Name** -- the product.

   -  **Barcode** -- the product barcode.

   -  **Expected** -- the quantity the system expects in the warehouse.

   -  **Actual** -- the counted quantity. Enter it for every product.

   -  **Comment** -- a comment on the line.

   -  **Total stock match** -- above the table: the total actual quantity compared to the total expected quantity.

-  **Notes** -- a comment on the whole stock count.

> [!NOTE]
> 
> The **Expected** column, **Total stock match** and the color marks next to the products are shown only to operators with the **View expected quantity** permission. Without it the operator counts "blind". The product table is still filled with the products of the warehouse.

<cmd text="Continue"/> opens the **Review stock audit** page; <cmd text="Discard"/> asks for confirmation and closes the form. At least one product is required.

On the review page check the data and press <cmd text="Confirm"/> -- only then the stock count is saved and appears in the list. The back arrow returns you to the form to fix the data.

## Reviewing a stock count

Double-clicking a row opens a read-only page marked **Completed**:

-  the branch with its address and the warehouse with its type;

-  the product table: **Name**, **Barcode**, **Stock match** (the counted quantity) and **Comment**; with the **View expected quantity** permission, **Total stock match** and the color marks next to the products are also shown;

-  the timeline with **Branch**, **Stock**, **Stock audit Id**, **Operator** and **Created**;

-  **Notes**.

## Permissions

The tab is shown if the operator has the **Count** permission. In the form, the **Branch** field can be changed only with **Stock count global**, and the **Stock** field -- only with **Stock count branch**; otherwise the operator's current branch and warehouse are used. **View expected quantity** shows the expected stock. See [Permissions](./../../../configure/operators-and-permissions/permissions/_index.md).

## Related pages

-  [Warehouse](./../../../tutorials/sales/shop/warehouse.md) -- step 8 describes how to run a stock count.

-  [Inventory](./inventory.md) -- how to correct the stock after a count.
