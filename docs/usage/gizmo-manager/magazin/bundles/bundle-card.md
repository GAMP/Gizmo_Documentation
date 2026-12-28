---
title: Bundle card
order: 1
---

The card opens when you create a bundle with the <cmd text="Create bundle"/> button or double-click a row in the [Bundles](./_index.md) list. Most blocks are the same as in the [Product card](./../products/kartochka-produkta.md); in addition the bundle has the list of included products, and its price is calculated from them.

**IMAGE: the bundle card with the list of included products**

## Description

-  **Name** -- the bundle name. Required, up to 45 characters, must not repeat the name of another product.

-  **Description** -- an explanation for the user, shown in the client shell.

-  **Product group** -- the group that defines where the bundle appears on the cashier's screen. Required.

-  **Is service** -- marks a bundle that has no physical stock.

-  **Is excise** -- marks an excise item.

-  **Is marked product** -- marks an item subject to mandatory labelling. With this checkbox the **Barcode** field becomes required.

## Media

The bundle's cover image for the client shell, **400 × 444 pixels**.

## Availability

-  **By host group** -- the host groups where the bundle is available, and the **Show in client Shell** checkbox.

-  **By user group** -- the user groups the bundle is available to; **Non-customer** (unregistered guests) is shown as a separate row.

-  **Age restrictions for products** -- the table of age ranges (**Age**) and time ranges (**Time**) that limit the sale of the bundle; a row is added with the <cmd text="Create age restriction"/> button. The block is shown only when age restrictions for products are turned on, see [Age restrictions](./../../../../configure/policies/age-restrictions.md).

## Availability by branch

The list of branches with the **Enable** switch. The bundle is sold only in the branches where it is on.

## Bundle contents

Products are added through the **Search** field above the table: pick a product and it is added with quantity 1 and its current price. Picking the same product again increases its quantity by 1.

-  **Name** -- the included product. A deleted product is highlighted.

-  **Quantity** -- how many units of the product go into the bundle.

-  **Cost** -- the price of one unit of the product inside the bundle. By default it is the product's price; change it to give a discount on the combo.

-  **Total** -- **Quantity** × **Cost**.

The trash icon removes a product from the bundle.

> [!NOTE]
> 
> The bundle **Price** in the **Pricing** block cannot be edited directly: it is recalculated automatically as the sum of the **Total** column every time you change the contents. To change the bundle price, change **Cost** of the included products.

## Pricing

-  **Price** -- the sale price of the bundle. Read-only, see the note above.

-  **Option** -- the payment condition: **Or** or **And** together with **Points**.

-  **Points** -- the bundle price in points.

-  **Tax** -- the tax rate applied to the bundle.

## Award

-  **Points** -- the number of points the user earns for buying the bundle.

## Stock

-  **Barcode** -- the code for the scanner. While the field is focused, a scanned barcode is entered into it automatically.

-  **Stock control** -- turns on stock tracking for the bundle. When it is on, more options appear:

   -  **Disallow sale out of stock** -- does not let you sell the bundle when it is out of stock.

   -  **Stock alert** -- turns on a low-stock warning; the threshold is set in the field below.

   -  **Stock options**:

      -  **Default** -- the bundle stock is derived from the stock of the included products, and a sale writes off those products.

      -  **Target different** -- a sale writes off another product: choose it in **Item** and set the quantity in **Value**. Both fields are required.

      -  **Self stock** -- the bundle is tracked in the warehouse as a separate item, regardless of the stock of the included products.

## Purchase range

-  **Date range** -- the start and end dates of the sales period.

-  **Time range** -- the days and hours when the bundle is available. If the range is on, at least one item must be selected.

## Actions

-  <cmd text="Duplicate Bundle"/> -- available for a saved bundle. Opens a dialog where you enter the name (and barcode) of the copy; the copy then opens in its own card.

-  <cmd text="Delete"/> -- at the bottom of the card; moves the bundle to the archive. For an archived bundle the button <cmd text="Reactivate"/> is shown instead.

-  <cmd text="Save"/> and <cmd text="Cancel"/> -- appear in the bottom bar once something is changed. <cmd text="Save"/> is disabled while the card has errors.

## Related pages

-  [Bundles](./_index.md) -- the list of bundles.

-  [Products and bundles](./../../../../tutorials/sales/shop/running-the-shop.md) -- how to put together a bundle step by step.
