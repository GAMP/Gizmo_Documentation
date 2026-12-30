---
title: Time product card
order: 1
---

**IMAGE: the time product card with the Time offer details, Media, Availability, Use range, Purchase range, Package lifetime, Pricing, Award and Stock blocks**

The time product card opens when you create a new time product or double-click an existing one in the list.

In the header of an existing time product there is a <cmd text="Duplicate Time Offer"/> button. It opens the **Duplicate time offer** dialog.

## Time offer details

-  **Name** -- the name of the time product shown in Gizmo Client and Gizmo Manager.

-  **Description** -- a text description of the time product.

-  **Quantity** -- the amount of time in the time product.

-  **Format** -- the unit of time in the time product (for example, minutes).

-  **Product group** -- the product group the time product belongs to. It is used to organize time products in the catalog.

## Media

The time product cover is shown in the Gizmo Client interface. The recommended size is 400 × 444 pixels.

To upload a cover, drag an image to the upload area or click <cmd text="Add cover"/>. You can also paste an image from the clipboard: click <cmd text="Paste from clipboard"/> or hover the cursor over the paste area and press Ctrl+V.

## Availability

**Available for reservation** -- when on, the time product can be used when you create a reservation. For a reservation, Gizmo picks the cheapest set of such time products for its whole length. Time products that require points are not offered for reservations.

### By host group

**Show in client Shell** -- a common setting of the time product. When it is off, the time product is not shown in Gizmo Client in any host group.

The table is the list of host groups where the time product is allowed. It limits both the sale and the use of the time product: it is used up only on hosts of the listed groups, and in Gizmo Client of other groups it is not shown or sold. If the list is empty, the time product can be neither bought in Gizmo Client nor used up (except time products linked to a reservation).

-  **Branch** -- the branch where the time product is available.

-  **Host group** -- the host group the time product is available for.

-  **Order** -- when on, the time product is shown in Gizmo Client of this host group and users can order it themselves.

To add a row, click <cmd text="+ Add"/>. To delete a row, click the trash icon next to it.

### By user group

**Non-customer** -- when on, the time product can be sold to unregistered (guest) users.

The table lists the user groups that can buy the time product. If a group is not in the list, the time product is not sold to it. This restriction applies to the purchase, not to the use of a time product already bought. To add a group, click <cmd text="+ Add"/>. To delete one, click the trash icon.

### Availability by branch

The table lists the branches. You can turn the availability of the time product on or off in each of them. The time product is sold only in branches where it is turned on.

### Age restrictions for products

This block is shown when age restrictions for products are turned on. Here you set the age restrictions for the time product.

## Use range

Here you set the period during which a purchased time product can be used.

-  **Date range** -- when on, the time product can be used only within the set date range (start date -- end date).

-  **Time range** -- when on, the time product can be used only during certain time periods. Add periods with the <cmd text="+"/> button. For each period you set **Start day**, **End day**, **Start time** and **End time**. The local time of the branch is used.

## Purchase range

Here you set the period during which the time product can be bought.

-  **Date range** -- when on, the time product can be sold only within the set date range (start date -- end date).

-  **Time range** -- when on, the time product can be sold only during certain time periods. Add periods with the <cmd text="+"/> button.

## Package lifetime

Here you set how long a purchased time product stays valid.

-  **Expire after** -- when on, the time product becomes invalid after the set amount of time. You set the amount and the format (for example, days).

-  **Expire at day time** -- when on, the time product becomes invalid at the nearest occurrence of the set time of day after the starting point, but no later than 24 hours after it.

-  **Expire at logout** -- when on, a time product that has been started is voided after the guest logs out, when their billing period is closed. With auto invoicing, this happens after the time set in **After minutes** (0 on a new database, that is, right away) -- see [Invoices](./../invoices.md#auto-invoicing). If the guest logs in again before that, the time product stays valid. A time product that was bought but not used yet does not expire at logout.

-  **Expires as of** -- sets the starting point for the **Expire after** and **Expire at day time** options:

   -  **From purchase** -- the time is counted from the moment the time product is bought.

   -  **From use** -- the time is counted from the first use of the time product. A time product that has not been used does not expire.

## Pricing

-  **Price** -- the price of the time product in money.

-  **Option** -- sets how the time product is paid for: with money, with points, or with both. **And** means that both money and points are charged at the same time on purchase.

-  **Points** -- the price of the time product in loyalty points.

-  **Tax** -- the tax rate applied when the time product is sold. Rates are set in [Taxes & Currency](./../../organization/taxes-and-currency.md).

## Award

**Points** -- the number of loyalty points the user gets for buying the time product.

## Stock

-  **Barcode** -- the barcode of the time product, for quick search and sale with a scanner.

-  **Stock control** -- when on, the time product is tracked in stock. More options become available:

   -  **Disallow sale out of stock** -- when on, the time product cannot be sold if its stock is zero.

   -  **Stock alert** -- when on, the system sends a notification when the stock of the time product drops to the threshold.

To delete the time product, click <cmd text="Delete"/> in the bottom right corner of the page.
