---
title: Orders
order: 2
searchPhrases:
  - Order log
  - Order history
---

The tab holds the club's order log. Unlike the **Orders** section in the left menu, which shows orders in progress, this tab keeps the full history, including closed and voided orders.

The tab opens in the **POS** section. Viewing it requires the **View all orders** permission -- see [Permission card](./../../../../configure/operators-and-permissions/permissions/permission-card.md).

## Filters

The search button opens the filters: **Branch**, **Date**, **Operator**, **User**, **Payment status**, **Host**, **Register**, **Shift Id**, **Order status**, **Delivery status** (**Undelivered**/**Delivered**) and **Voided** (**Yes**/**No**). <cmd text="Clear all"/> resets the filters.

## Order list

-  The first column is a colored marker of the order status. The legend is in the **Order statuses** hint in the column header: **New**, **Processing**, **Completed**, **Canceled**.

-  **Order ID** -- the order's sequence number.

-  **Date** -- the date and time the order was placed.

-  **User** -- the user who placed the order.

-  **Branch** -- the branch where the order was placed.

-  **Host** -- the gaming station the order came from.

-  **Operator** -- the staff member who processed the order.

-  **Shift number** -- the shift the order belongs to.

-  **Register** -- the register where the payment was made.

-  **Payment status** -- the payment state.

-  **Delivery status** -- the delivery state.

-  **Voided** -- marks a voided order.

-  **Outstanding** -- the unpaid part of the amount.

-  **Total** -- the full order amount.

The row menu has the **Void** item -- it opens the [Void payment](./../void-payment.md) screen. The item is visible only with the **Void** permission and is unavailable for an order that is on hold, processing, canceled or already voided.

Double-click a row to open the [Order card](./kartochka-zakaza.md). From the card you mark items as delivered -- see [Delivering order items](./delivery.md), and make a refund -- see [Void payment](./../void-payment.md).

## Orders section in the left menu

The **Orders** section in the left menu shows orders in progress. Access to it is set by the permissions of the **Orders** group, which are separate from the **Sales** permissions with the same names that control this tab -- see [Permission card](./../../../../configure/operators-and-permissions/permissions/permission-card.md):

-  **View all orders** -- all orders, including paid ones;

-  **View paid orders** -- only paid orders.

Without either of them, the **Orders** item is hidden from the left menu, and opening the section shows "You're not authorized."

The card of an active order shows the points total next to the money total (a zero points total is hidden) and the payment method the user chose: for example, "Cash, Points" for an order paid with money and points, or "Points" for an order paid only with points.

## Related sections

Orders are paid on the [Sales](./../prodazhi.md) tab. Summary data on orders for a period is available in the [Reports](./../../otchety/_index.md) section, in the **Orders Log** and **Orders Statistics** reports.
