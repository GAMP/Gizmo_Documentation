---
title: Discount card
order: 1
---

The card holds all the conditions of one discount: where and when it is available, what it applies to and what the user gets. The card opens with the <cmd text="Create discount"/> button on the **Discounts** tab or by double-clicking a discount row.

## General block

-  **Enable discount** -- activates the discount in the system. Only enabled discounts can be used. A new discount is enabled by default.

-  **Name** -- the discount name, required, up to 45 characters.

-  **Description** -- the discount description.

## Availability

The block sets where the discount is available by branch, and by date and time.

### By branch

The block lists your branches and their availability status. By default the discount is disabled in all branches.

### Custom ranges

By default the discount is available at any time. To limit its validity, turn on **Date range** and fill in the **Start of date** and **End of date** fields. With a date range set, the discount can be applied only within that period.

You can also set time intervals when the discount is available.

To do this, turn on **Time range**, add a time range with the <cmd text="+"/> button and set it up.

A time range is set by the **Start day** and **Start time** and the **End day** and **End time**.

To delete a time range, click the trash icon next to it.

## Target groups

Target groups are the groups the discount applies to.

The following target group types are available:

-  **Products**.

-  **Time products**.

-  **Product groups**.

-  **Payment methods**.

-  **Tariffs**.

You can add several target groups at once. How they are combined is set by the **Group activation** parameter. It takes one of two values:

-  **All** -- for the discount to apply, the user's order must contain all the added target groups.

-  **Any** -- for the discount to apply, the user's order must contain at least one of the added target groups.

To add a target group, click <cmd text="Create target group"/> and select the type of target group to create.

In an added target group, you can specify exactly what the discount applies to: add objects with the <cmd text="+"/> button or check **Include all**. The discount needs at least one target group with objects or with **Include all** checked. In the second case the discount applies to all objects of the target group -- for example, to all products if the target group is **Products**.

If you added an object to a target group by mistake, delete it with the trash icon next to that object.

If you added a target group by mistake, delete it with the <cmd text="Delete group"/> button next to that group.

An added target group also has the **Activation condition** for its objects.

The activation conditions for group objects differ from the group activation conditions. The options are:

-  **All** -- to activate the target group, the user's order must contain all the objects of this target group.

-  **Any** -- to activate the target group, the user's order must contain at least one object of this target group.

-  **Count** -- the **Minimum quantity** parameter appears. To activate the target group, the user's order must contain at least that many objects of this target group.

-  **Amount** -- the **Minimum amount** parameter appears. To activate the target group, the user's order must contain objects of this target group worth that amount or more.

**All** is selected by default. Together with **Include all**, select **Any**: with the **All** condition, such a discount does not apply.

## Reward

The reward is what the user gets when the discount conditions are met.

**Reward type**:

-  **Bonus** -- the user gets bonus points for the order. In effect, this is cashback in points.

-  **Discount** -- the user gets a discount.

**Apply to** -- what the reward applies to:

-  **Order Line** -- the user gets a discount only on the objects listed in the target groups.

-  **Order** -- the user gets a discount on the whole order, not only on the objects listed in the target groups.

**Calculation type** -- how the reward is calculated:

-  **Percentage** -- the discount percentage applied to the order line or to the whole order.

-  **Fixed** -- a fixed amount of discount or bonus points. It is not multiplied by the quantity: with **Order Line**, it applies once to each product or time product from the target groups, no matter how many units are in the order; with **Order**, it applies once to the whole order. For a tariff, it is an amount for the whole session: until it is used up, time is free for the customer.

**Amount** -- the size of the reward: a percentage from 0.0001 to 100 for **Percentage**, or an amount greater than 0 for **Fixed**.

A new discount has these defaults: reward type **Discount**, apply to **Order Line**, calculation type **Percentage**.

## Deleting and restoring

At the bottom of the card of a saved discount there is the <cmd text="Delete"/> button. It moves the discount to the archive. For an archived discount the <cmd text="Reactivate"/> button is shown instead: it returns the discount from the archive.
