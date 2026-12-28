---
title: Shop
order: 3.99
searchPhrases:
  - Shop
  - Warehouse
  - Products
---

The section is for managing the product range and stock: here you create products and their groups, track stock and record warehouse operations. The section has eight tabs; the set of tabs depends on the operator's permissions.

The section opens from <cmd text="Shop"/> in the left menu.

## Tabs

Product range:

-  [**Products**](./products/_index.md) -- the list of items available for sale. Each shows its name, barcode, status, reward, cost, price, type and group.

-  [**Bundles**](./bundles/_index.md) -- items that combine several products and are sold as one.

-  [**Product Groups**](./product-groups.md) -- the sections that sort products on the cashier's screen. You can change the order of groups and of products inside a group: open a product group to sort it.

Stock tracking:

-  [**Stock Transactions**](./stock-transactions.md) -- the history of stock changes: date, item name, transaction type, quantity, stock after the change, warehouse and operator.

-  [**Stock Count**](./stock-counts.md) -- stock counts. Each shows the date, warehouse, branch, operator, type, number of entries, shortage and surplus.

-  [**Inventory**](./inventory.md) -- stock operations (inbound, transfer, adjustment): date, branch, warehouse, type, operator, status and quantity.

-  [**Stock Items**](./stock-items.md) -- the current quantity of each item with its group, type, barcode, branch and warehouse.

-  [**Stocks**](./warehouses.md) -- the places where products are stored. Each warehouse shows its name, type, branch and status. Created with the <cmd text="Create stock"/> button.

## How it fits together

A product is created on the **Products** tab and belongs to one of the **product groups**; the group defines which tab the item appears on in the [Sales](./../tochka-prodazh/prodazhi.md) screen. The product quantity is tracked in a **warehouse**: a sale deducts the item, an inbound adds to the stock, a **stock count** shows the difference between the recorded and the actual quantities, and an adjustment on the **Inventory** tab corrects it.
