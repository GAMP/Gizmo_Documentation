---
title: Invoices
order: 5
---

**IMAGE: the Settings -> Financial -> Invoices page with its settings and the automatic invoicing table**

This section sets how invoices are issued and paid in Gizmo.

## Settings

-  **Withhold deposits for unpaid session time** -- when on, the part of the deposit that equals the cost of the unpaid time of the current session is blocked: it cannot be spent at the register or withdrawn from the deposit. This option is on by default.

-  **Auto-Login guests (After Deposit/Time Sale)** -- when on, after a deposit top-up or a time product sale in the Gizmo Manager POS, a guest with a host reservation is signed in automatically on the reserved host. Guests without a reservation and guests who already have an active session are skipped. In a new database this option is on.

-  **Auto-Delivery from Manager** -- when on, products and time products sold through Gizmo Manager are marked as delivered automatically, without the operator's confirmation. This option is on by default.

-  **Minimum time before a card refund, min** -- how many minutes must pass after a card payment made through the payment terminal before it can be refunded from the orders and deposits screens. Until then the refund methods on the [Void payment](./../../usage/gizmo-manager/tochka-prodazh/void-payment.md) screen are unavailable, and the screen shows "Card refund will be available in N min"; **No Refund** stays available. The restriction applies only when fiscal mode is enabled for the branch and the sale or top-up receipt has been printed. Without fiscal mode a card refund is available right away. The default is 1 minute, 0 turns the restriction off. Operators with the **Refund card payments without delay** permission can refund at once.

-  **Maximum time for a refund, min** -- how many minutes after the last payment an order or a deposit top-up can still be refunded or voided. Once this time has passed, all refund methods on the [Void payment](./../../usage/gizmo-manager/tochka-prodazh/void-payment.md) screen, including **No Refund**, are unavailable. Online payments are not counted: an order paid fully online is not restricted, and for an order paid partly online the time is counted from the last payment made another way, and the whole order is blocked. The restriction applies regardless of fiscal mode. The default is 720 minutes (12 hours), 0 turns the restriction off. Operators with the **Refund after the period has expired** permission can refund at any time.

> [!IMPORTANT]
>
> The **Refund card payments without delay** and **Refund after the period has expired** permissions are in the **Sales** group -- see [Permission card](./../operators-and-permissions/permissions/permission-card.md). **Refund card payments without delay** is not in any preset by default. **Refund after the period has expired** is included in the owner and manager presets only in a new installation; after an update of an existing installation nobody has it, not even the owner, and the 720-minute limit applies at once. Turn the permissions on in the presets of the operators who need them. They take effect at once, without signing in again.

## Payment

-  **Default payment method** -- the method selected automatically when the cart payment screen opens on the [Sales](./../../usage/gizmo-manager/tochka-prodazh/prodazhi.md) tab. The operator can still switch to another method. You can choose **Pay later**, **Deposit** or any enabled payment method that is available in the Manager, except points. If the method cannot be used for this cart -- for example, the customer does not have enough deposit, or **Pay later** is unavailable -- nothing is selected. **Do not set** (the default) leaves the choice to the operator. The setting is common for all branches and applies only to the cart payment screen: it is not used when paying an existing order or unpaid invoices.

## Auto Invoicing

Here you set up automatic invoicing and payment. The settings are global and are set separately for two types of users: the table has two fixed rows, **Members** (registered users) and **Guests** (guest accounts). They are not tied to user groups.

The table has these columns:

-  **User group** -- the type of users the row applies to: **Members** or **Guests**.

-  **Auto invoice** -- when on, the user is invoiced automatically when the session ends.

-  **After minutes** -- how many minutes after the session ends the invoice is issued automatically. Until the invoice is issued, the guest's billing period stays open: if the guest signs in again (for example, after the PC restarts), billing continues and the tariff's start fee is not charged again.

-  **Auto pay from deposits** -- when on, the issued invoice is paid automatically from the user's deposit.

   If **Auto invoice** and **Auto pay from deposits** are both on for the row, the session invoice created when the operator closes the user's balance (**Close Balance**) is also paid from the deposit right away: in full if the deposit covers it, otherwise it becomes partially paid and only the rest is left to pay.

In a new database **Auto invoice** and **Auto pay from deposits** are on for both rows, and **After minutes** is 0.
