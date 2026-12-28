---
title: Delivering order items
order: 2
searchPhrases:
  - Order delivery
  - Deliver items
  - Partial delivery
---

The **Deliver items** screen records how many units of each order item have already been handed to the user. It is useful for partial delivery: for example, two of three drinks were handed out.

The screen opens from the [Order card](./kartochka-zakaza.md) with the <cmd text="Deliver items"/> button in the items block. Next to it is the <cmd text="Deliver all items"/> button -- it marks the whole order as delivered right away, without this screen.

Both buttons are shown only if the order is not on hold, canceled or voided. If the order contains marked products whose marking code has not been scanned yet, the buttons are unavailable.

**IMAGE: Deliver items screen with the delivered quantity counters**

## Fields

On the left are the order number with the payment badge (**Paid** or **Payment pending**) and the delivery badge (**Delivered** or **Undelivered**), and below it -- **Client**.

On the right is the item list:

-  For a regular item -- the name and a counter of delivered units from 0 to the ordered quantity ("of N").

-  For a bundle -- a row with the name and the **Bundle** label, and below it the bundle items, each with its own counter.

<cmd text="Deliver items"/> -- saves the marks and returns you to the order card.

> [!NOTE]
>
> A bundle counts as delivered only if all its items are delivered in full. If at least one bundle item is not fully delivered, the bundle counts as undelivered.

The delivery status is shown in the [Orders](./_index.md) log, in the **Delivery Status** column.
