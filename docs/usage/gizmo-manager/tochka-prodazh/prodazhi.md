---
title: Sales
order: 1
searchPhrases:
  - Sale
  - Cart
  - Receipt
---

The tab is for making sales. The screen has two parts: the product range, sorted by product group, on the left, and the cart of the current sale on the right.

If no user is selected, the sale is a guest sale: the items go to the guest's cart, the amount goes through the register but is not linked to a user account. If users are selected, the sale is made to them: the purchase goes into their history, can be paid from the deposit and counts toward discounts.

If the user is not in the system yet, you can create them from the same screen with the <cmd text="Create User"/> button. The button is visible only to an operator with permission to create users.

## User

The **Customer** block above the cart. In the **Search or create a user/guest** field, you search for a user by username or phone number. Selected users are shown as tags with their balance and points, and on the right is the counter of selected users. The **Deselect all** link clears the selection; if not all users are selected, the link is called **Select all**.

> [!WARNING]
>
> The sale is linked to the selected users. If several are selected, the purchase goes to each of them -- check the counter before payment.

## Cart

-  **Product** -- the item name.

-  **Price** -- the unit price. An operator with the **Custom price** permission can edit it right in the cart (only for products, not for time products and bundles) -- see [Permission card](./../../../configure/operators-and-permissions/permissions/permission-card.md).

-  **Quantity** -- the number of units.

-  **Total** -- the line total.

The product range on the left is sorted into tabs: **All** holds the whole list, and the others match the product groups created in the [Shop](./../magazin/_index.md) section. Groups that do not fit on the row go to the **More** menu. The search button to the right of the tabs searches products in all groups. An operator with the **Stock level** permission also sees the amount in stock on product cards and a button that hides or shows out-of-stock products. Without this permission the amounts and the button are hidden, but all products are listed and can be sold.

Below the cart:

-  The **Enter a promocode** field and the <cmd text="Apply promocode"/> button.

-  Totals: **Subtotal**, **Discount**, **Award** (how many points the purchase earns) and **Total**.

-  <cmd text="Add deposit"/> -- adds a deposit top-up line for the entered amount to the cart. The deposit is credited only after payment. The button is visible only to an operator with the **Deposit** permission and is inactive if no user is selected or the sale is a guest sale.

-  <cmd text="Payment"/> -- goes to the **Review and pay** screen.

## Payment screen

**IMAGE: Review and pay screen with the payment type, the amount breakdown, payment methods and the Received amount field**

-  **Payment type** -- only **Single** is available: one payment, one method.

-  **Remaining to pay** and the amount breakdown: **Subtotal**, **Taxes**, **Fee**, **Discount**, **Total**.

-  **Print Receipt** -- print a receipt for the payment.

-  Payment methods -- **Cash**, **Credit Card**, **Deposit**, **Pay later** and any extra methods created in [Payment methods](./../../../configure/finance/paymet-methods/_index.md). After you select a method, fill in the **Received amount** field; if a minimum payment is set, it is shown next to the field label. If a **Default payment method** is set in [Invoices](./../../../configure/finance/invoices.md#payment), it is already selected when the screen opens, and you can switch to another method. If that method cannot be used for this cart, for example the customer does not have enough deposit, nothing is selected.

-  Below the methods the **Received** amount is shown. For cash, the **Change due** line appears if the amount received is more than the amount to pay, and the **Due later** line shows the unpaid remainder in case of partial payment.

-  <cmd text="Pay"/> -- makes the payment. After it, the "Payment was successful" confirmation appears.

**Pay later** is available only to an operator with the **Pay later** permission. The method is inactive if the cart contains a deposit or a minimum payment is set. If the cart contains both products and a deposit, the screen shows the note "Partial payment is not available because the cart contains a deposit."

> [!IMPORTANT]
>
> **Pay later** does not take money: the amount goes to the user's deferred payments. The "Payment was successful" message confirms that the operation was recorded, not that money was received. Leaving the payment screen with the back button before paying cancels the checkout -- no payment is made. While a payment is being processed, the back button is hidden.

## How to make a sale

1. To sell to a user, specify them in the **Search or create a user/guest** field. For a guest sale, do not select a user.

2. Fill the cart by selecting items on the left side of the screen.

3. Check the cart contents and total.

4. Click <cmd text="Payment"/>, select the payment method, and click <cmd text="Pay"/>.

The completed sale appears on the **Payment log** tab, and its amount goes into the shift summary in the [Reports](./../otchety/_index.md) section.
