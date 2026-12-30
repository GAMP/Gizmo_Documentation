---
title: Inventory
order: 5
searchPhrases:
  - Inventory
  - Inbound
  - Transfer
  - Adjustment
  - Write off
---

The tab lists stock operations -- documents that change warehouse stock: receiving products (inbound), moving them between warehouses (transfer) and writing them off (adjustment). A completed operation cannot be edited; it can only be opened for review.

It opens in <cmd text="Shop"/> -> <cmd text="Inventory"/>.

**IMAGE: the Inventory tab with the list of operations and the Create inventory menu**

## Columns

-  **Id** -- the operation number.

-  **Date** -- when the operation was created.

-  **Branch** -- the branch of the warehouse.

-  **Stock** -- the warehouse of the operation (for a transfer, the source warehouse).

-  **Inventory type** -- **Inbound**, **Transfer** or **Adjustment**.

-  **Operator** -- who created the operation.

-  **Status** -- **Completed**, or **Pending** for a transfer that has not been received at the destination warehouse yet.

-  **Quantity** -- the number of product lines in the operation.

The list is split into pages. Double-click a row to open the operation for review.

## Search and filters

The button with the magnifier icon opens the search field and the filters:

-  **Date** -- the period.

-  **Branch** and **Stock** -- the branch and the warehouse; the list of warehouses depends on the selected branch.

-  **Type** -- **Inbound**, **Transfer** or **Adjustment**.

-  **Operator** -- the operator who created the operation.

<cmd text="Clear all"/> resets all filters.

## Creating an operation

The <cmd text="Create inventory"/> button opens a menu with three types. A type is unavailable if the operator does not have the matching permission (**Inbound**, **Transfer** or **Adjustment**).

All forms list only products with **Stock control** turned on. Products are added through the **Search** field; the trash icon removes a line. The source branch and warehouse are filled in with the operator's current branch and warehouse.

At the bottom of the form are <cmd text="Continue"/> (completes the operation) and <cmd text="Discard"/> (asks for confirmation and closes the form). <cmd text="Continue"/> is disabled until all required fields are filled and at least one product is added.

### Inbound

Receiving products into a warehouse. First choose how to receive:

-  **Manual** -- enter the products yourself.

-  **From transfer** -- receive a pending transfer; choose it in **Select transfer**. The products of the transfer are filled in, and the form shows a block with the transfer details: **Branch**, **Stock**, **Transfer Id**, **Operator**, **Created**. Before you click <cmd text="Continue"/>, select the destination branch and warehouse in the **Inbound** block: by default it shows the warehouse the products were sent from.

Then press <cmd text="Continue"/> and fill in the form:

-  **Inbound** -- **Branch** and **Stock** that receive the products. Required. When you receive a transfer, select the destination warehouse here.

-  Product table:

   -  **Name** -- the product.

   -  **Expiration date** -- optional.

   -  **Quantity** -- at least 1.

   -  **Cost** -- the purchase cost of one unit. Required (you can enter 0).

   -  **Total** -- **Quantity** × **Cost**.

-  **Additional details** -- **Notes** and **Documents** (attach files, for example a delivery note; files are added one at a time, up to 10 MB each).

-  The summary block shows the **Total** of the operation and the number of items.

The inbound adds the products to the warehouse; in [Stock Transactions](./stock-transactions.md) it shows up as **Add**.

### Transfer

Moving products from one warehouse to another.

-  **Source** -- **Branch** and **Stock** the products leave. Required.

-  **Destination** -- **Branch** and **Stock** that receive the products. Required; the source warehouse is not offered.

-  **Automatically stock the inventory** -- if checked, the products are received at the destination right away. If not, the transfer gets the **Pending** status and the products arrive only after someone creates an **Inbound** with the **From transfer** option.

-  Product table: **Name**, **Group**, **Barcode**, **Quantity** (at least 1).

-  **Additional details** -- **Notes** and **Documents**.

-  **Reason for transfer** -- **In demand**, **Not in demand** or **For adjustment**.

The transfer removes the products from the source warehouse (**Remove**); the receipt adds them to the warehouse selected in the inbound form (**Add**). Select the destination warehouse there: if you leave the source warehouse, the products return to it and the transfer is closed as received.

### Adjustment

Removing products from a warehouse.

-  **Source** -- **Branch** and **Stock**. Required.

-  **Adjustment Type** -- **Write off**, **Sale by cost** or **Sale by price**. Required. Each option is shown only if the operator has the matching permission (**Write-off**, **Sale by cost**, **Sale by price**).

-  Product table (check the stock of the product on the [Stock Items](./stock-items.md) tab):

   -  **Name** and **Group** -- the product.

   -  **Adjustment reason** -- **Expired**, **Damaged packaging**, **Damaged item**, **Lost**, **Not in demand** or **Force majeure**. Required.

   -  **Quantity** -- at least 1.

   -  **Cost** -- required.

-  **Additional details** -- **Notes** and **Documents**.

A write-off shows up in [Stock Transactions](./stock-transactions.md) as **Remove**, a sale by cost or by price -- as **Sale**.

> [!NOTE]
> 
> The cost of written-off products is calculated by the server from the purchase cost of the stock (0 if it is unknown), not from the **Cost** column of the form.

## Reviewing an operation

Double-clicking a row opens a read-only page with the same blocks as the form:

-  the **Inbound** or **Source** block and, for a transfer, the **Destination** block -- with the **Branch**, **Stock**, **Inbound Id**, **Date received** and **Transfer received by operator** fields;

-  the **Products** table; for an adjustment it also shows the reason for each product;

-  for an inbound received from a transfer -- the block with the transfer details;

-  **Additional details** -- **Notes** and the attached **Documents**;

-  for an inbound and an adjustment -- the **Total** and the number of items.

## Permissions

The tab is shown if the operator has at least one of the **Inbound**, **Transfer** or **Adjustment** permissions.

In the form, the **Branch** field of the **Inbound**, **Source** and **Destination** blocks can be changed only with the *... global* permission for this operation type (**Inbound global**, **Transfer global**, **Adjustment global**), and the **Stock** field -- only with the *... branch* permission (**Inbound branch**, **Transfer branch**, **Adjustment branch**); otherwise the operator's current branch and warehouse are used. When a transfer is received, these fields hold the source warehouse, so only an operator with the **Inbound branch** permission can receive the products to the destination warehouse; if it is in another branch, **Inbound global** is needed too. See [Permissions](./../../../configure/operators-and-permissions/permissions/_index.md).

## Related pages

-  [Warehouse](./../../../tutorials/sales/shop/warehouse.md) -- a step-by-step guide to receiving, moving and writing off products.

-  [Stock Transactions](./stock-transactions.md) -- the stock changes created by operations.

-  [Stock Items](./stock-items.md) -- the current stock.
