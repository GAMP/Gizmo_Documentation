---
title: Product card
order: 1
---

The card opens when you create a product with the <cmd text="Create product"/> button or double-click a row in the [Products](./_index.md) list. It has these blocks: description, media, availability, availability by branch, pricing, award, stock and purchase range.

## Description

-  **Name** -- the item name. Required, up to 45 characters.

-  **Description** -- an explanation for the user, shown in the client shell.

-  **Product group** -- the group that defines where the item appears on the cashier's screen. Required.

-  **Is service** -- marks an item that has no physical stock.

## Media

The item's cover image for the client shell. The recommended size is **400 × 444 pixels**. Drag the image into the field or select it with the <cmd text="Add cover"/> button.

## Availability

-  **By host group** -- the table of host groups where the item is available, with the **Branch**, **Host group** and **Order** columns; a group is added with the <cmd text="Add"/> button. The **Show in client Shell** switch above the table defines whether the item is available to the user at the gaming station. Without it the product is available only to the cashier.

-  **By user group** -- the list of groups the item is available to. **Non-customer** (unregistered guests) is shown as a separate row, and other groups are added with the <cmd text="Add"/> button.

-  **Age restrictions for products** -- the table of age ranges (**Age**) and time ranges (**Time**) that limit the sale of the item; a row is added with the <cmd text="Create age restriction"/> button. The block is shown only when age restrictions for products are turned on, see [Age restrictions](./../../../../configure/policies/age-restrictions.md).

## Availability by branch

The list of branches with the **Enable** switch. The item is sold only in the branches where it is on.

## Pricing

-  **Price** -- the sale price. Required.

-  **Option** -- the payment condition: **Or** or **And** together with **Points** (with money, with points, or with both).

-  **Points** -- the item's price in points.

-  **Tax** -- the tax rate applied to the item.

## Award

-  **Points** -- the number of points the user earns for buying the item.

## Stock

-  **Barcode** -- the code for the scanner.

-  **Stock control** -- turns on stock tracking for the item: a sale deducts it from the warehouse. When it is on, more options appear:

   -  **Disallow sale out of stock** -- does not let you sell the item when it is out of stock.

   -  **Stock alert** -- turns on a low-stock warning; the threshold is set in the field below. A product that reached the threshold is highlighted on the [Stock Items](./../stock-items.md) tab.

   -  **Stock options**:

      -  **Default** -- a sale writes off the item itself.

      -  **Target different** -- a sale writes off another product: choose it in **Item** and set the quantity in **Value**. Both fields are required.

## Purchase range

-  **Date range** -- the start and end dates of the sales period.

-  **Time range** -- the days and hours when the item is available. If the range is on, at least one item must be selected.

## Actions

-  <cmd text="Duplicate Product"/> -- available for a saved product. Opens a dialog where you enter the name (and barcode) of the copy; the copy then opens in its own card.

-  <cmd text="Delete"/> -- at the bottom of the card; moves the product to the archive. For an archived product the button <cmd text="Reactivate"/> is shown instead.

-  <cmd text="Save"/> and <cmd text="Cancel"/> -- appear in the bottom bar once something is changed. <cmd text="Save"/> is disabled while the card has errors. Until you save, leaving the card shows a warning about unsaved changes.
