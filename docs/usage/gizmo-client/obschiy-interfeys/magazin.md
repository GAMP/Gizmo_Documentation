---
title: Shop tab
order: 7
---

On the Shop tab the guest orders products and time packages from their own PC: picks items, puts them in the cart and places the order.

**IMAGE: Gizmo Client Shop tab -- product groups on the left, the "My order" block on the right**

The tab opens with the <cmd text="Shop"/> button on the top bar. It can be turned off in the skin profile, the **Shop page** block, see [Skin profile card](./../../../configure/client/skins/skin-profile.md). Then the tab disappears and the popular products block is removed from Home.

The product range, prices and availability are set in Gizmo Manager, see [Products](./../../gizmo-manager/magazin/products/_index.md) and [Time offers](./../../../configure/finance/time-products/_index.md).

## Products

At the top of the tab are the product group tabs: **All** and one per group. Below are the **Ads** block (see [Home tab](./home-tab.md)) and the product cards split by group. The number of cards per row is set by **Max items per row** in the **Shop page** block (the default is 6).

If you get to the tab from the top bar search (the **See all** link), **Results for** and the search phrase are shown above the products. The cross next to the phrase clears the search.

The shop has three kinds of cards:

-  **product** -- a regular product: food, drinks, services. Products that require a marking code are sold here too: the operator scans their marking codes in Gizmo Manager when delivering the order, see [Delivering order items](./../../gizmo-manager/tochka-prodazh/zakazy/delivery.md);
-  **bundle** -- a set of several products. Hover over it to see what is in the bundle;
-  **time package** -- the cover shows the amount of time in large type, and under the name are the PC groups where the package can be used. The current PC group is highlighted. Hover over the card to see the package description, its expiration and when the package can be bought and used.

The price on the card is in money, in points or in both:

-  "$10 **or** 50 points" -- the guest chooses how to pay;
-  "$10 **and** 50 points" -- both money and points are required;
-  **Free** -- a product without a price.

A points icon in the corner of the card means points are awarded for the purchase.

The <cmd text="Add to cart"/> button puts the product in the order. After that, quantity buttons replace it. If the product cannot be bought right now, the button is disabled and a tooltip explains why, for example: "Available to members only.", "Not available for your user group.", "Not available for purchase right now." A time package that is valid on other days or at other hours can be bought for later: the shell asks "This time product cannot be used right now. Buy it for later?". A time package for another host group cannot be bought from this PC.

Clicking a card opens the product page with a detailed description and the **Related products** block. The page can be turned off with the **Product details** option of the skin profile.

## Cart

On the right of the tab is the **My order** block:

-  the list of items with price and quantity. If a product can be paid with money **or** points, the item has a payment switch. The quantity of a time package is at most one. A product that requires a marking code is shown as one line with its quantity. The trash icon removes an item, the <cmd text="Clear"/> button removes all items after the guest confirms it;
-  **Order comments** -- wishes for the staff;
-  the **Discount code** field and the <cmd text="Apply"/> button. The result is shown below the field: "Discount code applied", "Discount conditions not met" or "Discount code cannot be used". An applied code is removed with the trash button;
-  **Subtotal** -- the order total in money and points;
-  **Earned points** -- how many points will be awarded for the order.

Discount codes and discounts are set up in [Promotions](./../../gizmo-manager/marketing/promotions.md) and [Discounts](./../../gizmo-manager/marketing/discounts/_index.md).

## Checkout

1. Click <cmd text="Place order"/> in the **My order** block.
2. In the **Checkout** window check the items (**Product name**, **Price**, **Quantity**, **Subtotal**) and the **Total**.
3. Select the **Payment method**. The list is shown only if the order is not free. It contains the payment methods available in Gizmo Client, see [Payment methods](./../../../configure/finance/paymet-methods/_index.md). Online methods and points are not in the list: payment with points is chosen for the item in the **My order** block, and online you can only top up the balance and then pay for the order from the deposit. If the deposit is selected and it is not enough, "Your deposit balance is not enough to cover this order." appears.
4. Click <cmd text="Place order"/>.

If the order is accepted, a success message appears and the cart is cleared. The order goes to Gizmo Manager: the operator sees it in the Action Center and in the **Orders** section, see [How to handle guest requests in the Action Center](./../../../tutorials/operations/action-center.md). If the order could not be placed, the window shows the reason.

The guest sees their orders and their statuses in the profile, the **Purchases** section, see [User Interface](./_index.md).
