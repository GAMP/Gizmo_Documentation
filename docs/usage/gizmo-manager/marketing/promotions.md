---
title: Promotions
order: 6
searchPhrases:
  - Promotions
  - Promo code
  - Promocode
---

A **promotion** is a promo code campaign. A promotion is linked to an existing discount or discount group and creates one or many promo codes. A guest who enters a promo code gets this discount in the order, whatever user group they are in.

This is the difference from regular discounts: a [discount](./discounts/_index.md) reaches a customer through a [discount group](./discount-groups/_index.md) assigned to their user group and applies automatically. A promotion does not set the size of the discount -- it only lets a guest with the code use a discount or discount group that already exists. How discounts and promotions work together is described in [Discounts and promotions](./../../../tutorials/loyalty/discounts-and-promotions.md) and [Promo codes](./../../../tutorials/loyalty/promo-codes.md).

The tab opens from <cmd text="Marketing" /> in the left menu, the **Promotions** tab.

> [!NOTE]
>
> Working with promotions requires the **Marketing -> Access** operator permission. See [Permission card](./../../../configure/operators-and-permissions/permissions/permission-card.md).

**IMAGE: the Marketing -> Promotions tab with the list of promotions**

## Actions

-  <cmd text="Create promotion" /> -- in the top right corner. Opens an empty promotion card.

-  <cmd text="Delete" /> -- on the bar above the list, moves the checked promotions to the archive. The counter on the left shows how many are checked.

-  **Search and filters** -- the icon on the right of the bar opens the search field and the **Status** filter: **Active** (shown by default) and **Archived**. The <cmd text="Clear all" /> link resets the conditions, the <cmd text="Cancel" /> button closes the bar.

Double-click a row to open the promotion card.

## Columns

-  **Title** -- the promotion name.

-  **Created at** -- when the promotion was created.

-  **Branch** -- the number of branches where the promotion works. Hover over the cell and click the arrow to see their names.

-  **Status** -- **Active**, **Inactive** (the promotion is disabled) or **Archived** (the promotion is deleted).

-  **Type** -- the promo code type: **Public** or **Restricted**.

## Promotion card

The card opens with the <cmd text="Create promotion" /> button or by double-clicking a row. Changes are saved with the save bar at the bottom of the screen.

**IMAGE: the promotion card with the General, Promocode, Availability by branch, Limits and Activation range blocks**

### General

-  **Name** -- the promotion name, required, up to 45 characters.

-  **Description** -- a free-form description.

-  **Discount** -- what the promo code gives:

   -  **Specific discount** -- select the discount in the **Select discount** field;

   -  **Specific discount group** -- select the group in the **Select discount group** field. The promo code gives all the discounts of the group.

   The field is required. The lists contain discounts and discount groups that are not archived.

### Promocode

-  **Code type**:

   -  **Public** -- one code for everyone, for example `SUMMER`. Enter it in the **Promocode** field. The code must be unique.

   -  **Restricted** -- a batch of generated codes, for example to hand out on flyers. Set:

      -  **Quantity** -- how many codes to generate, at least 1. Default: 1.

      -  **Prefix** -- the beginning shared by all codes, required.

      -  **Length** -- the length of the random part, from 1 to 155. Default: 5.

      -  **Characters** -- what the random part consists of: **Digits** (default), **Uppercase Letters**, **Lowercase Letters**, **Digits And Uppercase Letters**, **Digits And Lowercase Letters**, **Uppercase And Lowercase Letters**, **All**.

The code is entered without regard to case.

### Availability by branch

The table of branches with the **Enable** switch. A promo code works only in the branches where the switch is on.

> [!WARNING]
>
> In a new promotion, all branches are off. Turn on at least one branch, otherwise the promo code will not be accepted.

### Limits

Each limit has a switch and a value (at least 1). A limit counts orders in which the promo code was applied.

-  **Total** -- how many orders in total can use the promotion.

-  **Per User** -- how many orders one guest can use it in.

-  **Daily** -- how many orders per day (the day is counted in UTC).

-  **Weekly** -- how many orders per week, from Monday.

When a limit is reached, the promo code is no longer accepted.

### Activation range

When the promo code can be applied. By default, at any time.

-  **Date range** -- limits the period to the start and end dates.

-  **Time range** -- limits the days of the week and hours. Add an interval with the <cmd text="+"/> button, remove it with the trash icon. Intervals must not overlap.

The time is checked against the branch's local time.

## An existing promotion

After saving, the name, description, discount and code settings cannot be changed. The **General** block shows the **Title**, **Description** and **Discount** or **Discount group**. The **Promocode** block shows:

-  **Discount Code** -- the code itself (for a public promotion) or **Quantity of discounts** -- how many codes were generated (for a restricted one);

-  **Promocode type** -- **Public** or **Restricted**;

-  **Performance** -- how many codes have been used.

You can still change the branches, limits and activation range.

Buttons in the card header:

-  <cmd text="Export promocodes" /> -- downloads an Excel file with the promotion details and the list of its codes with their statuses.

-  <cmd text="Actions" /> -- **Enable** / **Disable** the promotion and **Delete** / **Undelete** it. A disabled or deleted promotion does not accept codes. The badge next to the title shows the current status.

At the bottom of the card, the <cmd text="Delete" /> button moves the promotion to the archive, and for an archived one the <cmd text="Reactivate" /> button returns it.

## How the guest uses a promo code

-  In Gizmo Client, the guest enters the code in the **Discount code** field in the cart and clicks **Apply**. If the order meets the discount conditions, the client shows "Discount code applied". If the code is accepted but the order does not meet the conditions, the client shows "Discount conditions not met". If the code cannot be used, the client shows "Discount code cannot be used".

-  At the front desk, the operator enters the code in the **Enter Promo Code** field under the cart in [POS -> Sales](./../tochka-prodazh/prodazhi.md) and clicks <cmd text="Apply Promo Code"/>.

The code is accepted if the promotion is active, enabled in the branch, falls within the activation range and has not reached its limits. Then the discount applies under its own rules -- target groups and reward from the [discount card](./discounts/discount-card.md).
