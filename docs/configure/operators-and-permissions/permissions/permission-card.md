---
title: Permission card
order: 1
---

**IMAGE: the permission card with the preset name, the search field and the collapsible permission categories**

The permission card opens when you create a new preset or edit an existing one.

**Name** -- the name of the permission preset.

## Permissions

Permissions are grouped by category. Each category shows how many of its permissions are turned on (for example, 19/22); the count includes the access to the category itself.

-  The checkbox in the list header turns all permissions on or off at once.

-  The checkbox next to a category name turns on or off the access to the category and all its permissions. The access to a category is not shown as a separate row. In other articles this permission is written as **Category -> Access**, for example **Marketing -> Access**.

-  To collapse or expand a category, click the arrow to the right of its name. The <cmd text="Collapse all" /> button collapses all categories at once; when they are collapsed, the button changes to <cmd text="Expand all" />.

To find a permission quickly, use the **Search** field.

> [!NOTE]
>
> Some permissions depend on others. When you turn on a permission, the access to its category is turned on automatically. When you turn off a parent permission, its child permissions are turned off too, cannot be selected and are shown in gray.

> [!NOTE]
>
> The "past days" permissions use the operator's shift and the [work schedule](./../../organization/general.md):
>
> -  without **View orders from past days / shifts**, **View deposits from past days / shifts** or **View closed receipts from past days / shifts**, an operator with an open shift sees only the records of the current shift. Without an open shift, the operator sees the records created since the start of the current working day by the schedule;
>
> -  without **Void past day invoices**, the operator cannot void invoices created before the start of the previous working day (the start of the current working day minus 24 hours).

All available categories and their permissions are described below.

### Sales

- **Custom price** -- setting a custom price on a sale: an operator with this permission can edit the price field of an item in the cart.
- **Pay later** -- deferring payment: the operator can place an order without paying it in full, that is, sell on credit to any guest. The credit of the user group does not limit such sales. Whether operators keep this permission is up to the club owner.
- **Void** -- voiding invoices.
- **Void used time invoices** -- voiding invoices for time products that the guest has already used for at least one second.
- **Void closed shift invoices** -- voiding invoices created in a closed shift. Without this permission the operator also cannot void invoices created outside a shift. If the refund period has expired, the **Refund after the period has expired** permission is also needed.
- **Void non owned invoices** -- voiding invoices of other operators.
- **Void past day invoices** -- voiding invoices from previous days. If the refund period has expired, the **Refund after the period has expired** permission is also needed -- see [Invoices](./../../finance/invoices.md).
- **Void non current branch invoices** -- voiding invoices of other branches.
- **Deposit** -- adding money to a user's deposit.
- **Withdraw** -- returning money from a user's deposit.
- **Void deposit** -- canceling a deposit top-up.
- **Open cash drawer** -- opening the cash drawer.
- **Modify user billing options** -- changing payment methods and terms for a specific guest: the operator can override the time sources (time products, deposit) set for the user group.
- **Allow time credit** -- giving a user time on credit. It works only within the credit allowed for the user group -- see [How to enable postpay](./../../../tutorials/staff/postpay.md).
- **Disable receipt printing** -- the option not to print a receipt on a sale.
- **View all orders** -- viewing the list of orders on the **POS** tabs. Without this permission the list of orders is empty. Access to the **Orders** section in the left menu is set by the [Orders](#orders) group.
- **View paid orders** -- viewing paid orders on the **POS** tabs. If this permission is off, the operator sees only unpaid and partially paid orders.
- **View orders from past days / shifts** -- viewing orders outside the current shift or working day.
- **View deposits** -- viewing deposit transactions.
- **View deposits from past days / shifts** -- viewing deposit transactions outside the current shift or working day.
- **Delete time purchases** -- deleting purchased time products.
- **Refund card payments without delay** -- refunding a card payment made through the payment terminal before the **Minimum time before a card refund, min** set in [Invoices](./../../finance/invoices.md) has passed. Not included in any preset by default.
- **Refund after the period has expired** -- refunding and voiding orders and deposit top-ups after the **Maximum time for a refund, min** set in [Invoices](./../../finance/invoices.md) has passed. In an existing installation nobody has this permission after the update, not even the owner -- turn it on in the presets of the operators who need it.

### Shift

- **View expected** -- viewing the expected shift figures.

### Stock

- **Create** -- creating stocks.
- **Edit** -- editing stocks.
- **Delete** -- deleting stocks.
- **View transactions** -- viewing stock transactions.
- **View past day transactions** -- viewing transactions from the previous day.
- **Count** -- performing stock counts.
- **Stock count branch** -- counting stock in your own branch.
- **Stock count global** -- counting stock in all branches.
- **View expected quantity** -- viewing the expected stock during a stock count. Without it, the count does not show the expected quantity, the stock match or the color marks.
- **Stock level** -- viewing stock levels. Without it, the POS does not show the amounts in stock on product cards or the in-stock filter (all products are still listed and can be sold), and the **Stock** and **Products log** reports are hidden from the report list, **Favorites** and the report list of delivery rules.
- **Stock level branch** -- viewing stock levels of your own branch.
- **Stock level global** -- viewing stock levels of all branches.
- **Inbound** -- registering incoming stock.
- **Inbound branch** -- registering incoming stock in your own branch.
- **Inbound global** -- registering incoming stock in all branches.
- **Transfer** -- moving stock.
- **Transfer branch** -- moving stock within your own branch.
- **Transfer global** -- moving stock between branches.
- **Adjustment** -- adjusting stock. The parent permission for the adjustment permissions below.
- **Adjustment branch** -- adjusting stock in your own branch.
- **Adjustment global** -- adjusting stock in all branches.
- **Sale by price** -- an adjustment as a sale at the retail price.
- **Sale by cost** -- an adjustment as a sale at cost.
- **Write-off** -- writing products off the warehouse.

### Monitoring

Permissions to access the host monitoring module.

### Reports

Permissions to access the reports module.

### Settings

Permissions to access the Gizmo Manager settings.

### Apps

- **Create** -- creating apps.
- **Edit** -- editing apps.
- **Delete** -- deleting apps.

### Marketing

Permissions to access the marketing tools.

### User

- **List** -- viewing the list of users.
- **Reset password** -- resetting a user's password.
- **Unban user** -- lifting a user's ban.
- **Ban user** -- banning a user.
- **Login users** -- logging a user in manually from Gizmo Manager.
- **Login guests** -- logging a guest in manually from Gizmo Manager.
- **Create user (full)** -- creating new users with all profile fields filled in. Changing the user group requires the separate **Change usergroup** permission.
- **Create user (basic)** -- creating new users with only the fields required by the user group. The user group stays the default one unless the operator has the **Change usergroup** permission.
- **Delete** -- deleting users. Unlike a hard delete, a deleted user can be restored.
- **Hard delete** -- deleting users permanently.
- **Rename** -- changing a user's username.
- **Change usergroup** -- moving a user to another group.
- **Edit** -- editing a user's profile.
- **View stats** -- viewing a user's statistics.
- **Access verification codes tab** -- access to the **Verification codes** tab with the recently sent verification codes.

### Log

- **Clear** -- clearing the event log.

### Waiting Lines

- **Manage waiting lines** -- managing the waiting line for hosts.

### Register

- **View transactions** -- viewing the financial transactions of the register.
- **View past day transactions** -- viewing transactions from the previous day.
- **View closed receipts from past days / shifts** -- viewing closed receipts outside the current shift or working day.
- **Make pay-ins** -- adding cash to the register.
- **Make pay-outs** -- taking cash out of the register.

### Management

- **Access tasks** -- managing tasks on hosts.
- **Manage processes** -- viewing and ending processes on hosts.
- **Manage files** -- managing files on hosts.
- **Manage maintenance** -- putting hosts into maintenance mode.
- **Security** -- managing security profiles on hosts.
- **Input lock** -- locking the keyboard and mouse on hosts.
- **Restart client module** -- restarting Gizmo Client on hosts.
- **Turn on endpoints** -- turning on terminals (consoles) remotely. Computers can be turned on without this permission.
- **Remote control view** -- viewing host screens without control.
- **Remote control** -- full remote control of hosts.

### Reservations

- Access to the category opens the **Reservations** section. It also shows the host's reservation and the **Add to reservation** check box in the **Advanced Login** window.
- **Create** -- creating reservations.
- **Create reservations without payments** -- creating reservations without a linked payment.
- **Create reservations for guests** -- creating reservations for unregistered users.

### User group

- **Create** -- creating user groups.
- **Edit** -- editing user groups.
- **Delete** -- deleting user groups.

### Host layouts

- **Create** -- creating host layouts.
- **Edit** -- editing layouts.
- **Delete** -- deleting layouts.

### Hosts

- **Create** -- creating hosts.
- **Edit** -- editing hosts.
- **Delete** -- deleting hosts.

### Host groups

- **Create** -- creating host groups.
- **Edit** -- editing host groups.
- **Delete** -- deleting host groups.

### Controllers

- **Create** -- creating controllers.
- **Edit** -- editing controllers.
- **Delete** -- deleting controllers.

### Security profiles

- **Create** -- creating security profiles.
- **Edit** -- editing security profiles.
- **Delete** -- deleting security profiles.

### Assets

- **Create** -- creating asset records.
- **Edit** -- editing assets.
- **Delete** -- deleting assets.

### Tasks

- **Create** -- creating tasks for hosts.
- **Edit** -- editing tasks.
- **Delete** -- deleting tasks.

### Client tasks

- **Create** -- creating tasks that run on client hosts.
- **Edit** -- editing client tasks.
- **Delete** -- deleting client tasks.

### Products

- **Create** -- creating products in the catalog.
- **Edit** -- editing products.
- **Delete** -- deleting products.

### Product groups

- **Create** -- creating product groups.
- **Edit** -- editing product groups.
- **Delete** -- deleting product groups.

### Orders

Permissions for the **Orders** section in the left menu. They are separate from the **Sales** permissions with the same names, which control the order tabs in **POS**. Without either of them, the **Orders** item is hidden from the left menu.

- **View paid orders** -- access to the **Orders** section with only paid orders in it.
- **View all orders** -- access to the **Orders** section with all orders in it, including paid ones. When you turn it on, **View paid orders** is turned on automatically.

In a new database these permissions are included in the **Cashier**, **Manager** and **Owner** presets. Existing presets do not get them on an update -- turn them on in the presets of the operators who work with orders.
