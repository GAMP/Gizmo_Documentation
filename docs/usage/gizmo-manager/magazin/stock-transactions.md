---
title: Stock Transactions
order: 3
searchPhrases:
  - Stock transactions
  - Stock movement
  - Stock history
---

The tab shows the history of stock changes: every sale, return, inbound, transfer and write-off creates a transaction for the product and the warehouse. The tab is read-only.

It opens in <cmd text="Shop"/> -> <cmd text="Stock Transactions"/>.

**IMAGE: the Stock Transactions tab with the list of transactions**

## Columns

-  **Transaction Id** -- the transaction number.

-  **Date** -- when the stock changed.

-  **Item name** -- the product.

-  **Transcation type** -- the kind of change:

   -  **Add** -- products added to the warehouse (an inbound or the receipt of a transfer).

   -  **Remove** -- products removed from the warehouse (a write-off or the sending of a transfer).

   -  **Sale** -- a sale, including an adjustment of the **Sale by cost** or **Sale by price** type.

   -  **Return** -- products returned to the warehouse when a sale is cancelled.

   -  **Set** -- the stock is set to a given quantity.

-  **Start quantity value** -- the quantity of the transaction itself (how many units were added, removed or sold).

-  **End quantity value** -- the product stock in the warehouse after the transaction.

-  **Stock** -- the warehouse.

-  **Stock branch** -- the branch of the warehouse.

-  **Operator** -- who made the change.

The list is split into pages.

> [!NOTE]
> 
> Despite its name, the **Start quantity value** column shows the transaction amount, not the stock before it. The stock before the transaction is the **End quantity value** of the previous transaction of the same product in the same warehouse.

## Search and filters

The button with the magnifier icon opens the search field and the filters:

-  **Date** -- the period.

-  **Branch** and **Stock** -- the branch and the warehouse.

-  **Type** -- one of the transaction types listed above.

-  **Product** -- a single product.

-  **Operator** -- the operator who made the change.

<cmd text="Clear all"/> resets all filters.

## Permissions

The tab is shown if the operator has the **View transactions** permission. See [Permissions](./../../../configure/operators-and-permissions/permissions/_index.md).

## Related pages

-  [Inventory](./inventory.md) -- the operations that create **Add**, **Remove** and **Sale** transactions.

-  [Stock Items](./stock-items.md) -- the current stock.

-  [Warehouse](./../../../tutorials/sales/shop/warehouse.md) -- a step-by-step guide to stock tracking.
