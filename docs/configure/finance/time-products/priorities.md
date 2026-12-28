---
title: Priority
order: 2
searchPhrases:
  - Time product priority
  - Time offer order
  - Which time product is used first
---

On this tab you set the order in which a user's time products are used up. If a user has several time products available at the same time, the one higher in the list is used first.

The tab opens in **Settings -> Financial -> Time offers**, the **Priority** tab.

**IMAGE: the Priority tab with the list of time products and the Name and Duration columns**

## Columns

The list shows all time products that have not been deleted:

-  **Name** -- the name of the time product.
-  **Duration** -- the amount of time in the time product, in HH:MM format.

## Changing the order

1. Drag a time product by the drag handle <icon code="grip-vertical" /> to the position you need. The higher the time product, the higher its priority.
2. Click <cmd text="Save"/> to apply the new order or <cmd text="Cancel"/> to return to the saved one.

If you try to leave the tab with unsaved changes, Gizmo Manager asks you to confirm.

## How the priority is applied

When a user's session is billed, Gizmo picks the time product to use in this order:

1. Time products linked to a reservation come before all others. For them the host group, date range and time range restrictions are not checked.
2. Among the rest -- the time product higher in the **Priority** list.
3. If the priority is the same -- the one bought earlier.

Only time products that can be used right now are taken into account: priority does not override the restrictions of the time product itself, such as the usage range and the lifetime. See [Time product card](./time-product-card.md).

The new order applies to all time products, including those users have already bought.

## See also

-  [Time offers](./_index.md)
-  [Time product card](./time-product-card.md)
