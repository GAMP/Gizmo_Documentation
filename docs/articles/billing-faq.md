---
title: Time, deposit and balance -- FAQ
order: 3
---

How Gizmo charges a guest's time, how a deposit differs from a balance, and when loyalty points are awarded.

## How a guest pays for time

The sources that gaming time can be charged from are allowed in the user group card, in the **Billing** block (the **Allowed time sources** table):

- **Time offer** -- time is charged from purchased time products;
- **Deposits** -- time is paid from the deposit at the tariff rate.

Gizmo uses available time products first, and only if there is no suitable time product does it use the deposit. You cannot change this order, but you can turn off any source for a group. For details, see [User group card](./../usage/gizmo-manager/users/user-groups/user-group-card.md). The operator can also change the sources for a specific logged-in guest: on the **Map**, use **POS -> Other actions -> Billing options** (requires the **Modify user billing options** permission).

A time product counts as available if it can be used in the host group where the guest is sitting, it has not expired and there are no date and time restrictions right now. The user group restricts only the purchase of a time product. If several time products are available, the one higher on the **Priority** tab is used first -- see [Time Products](./../configure/finance/time-products/_index.md).

**How charging works.** Time is charged minute by minute: at the start of each minute Gizmo checks what to pay for that minute with. If an available time product exists, the minute is charged from it; if not, the tariff rate is charged from the deposit. If there is nothing to pay with, the guest is logged out -- or, if the group is allowed credit, keeps playing on credit.

## Common questions about time

**Why does the guest have infinite time (∞) in the shell?**

Gizmo Client shows how much time is left before the guest is logged out. The ∞ sign means that nothing limits this time. There are three possible reasons:

- **Unlimited time credit.** In the user group card, in the **Credit** block, **Allow time credit** is set to **Unlimited**, and credit is on for this guest: either **Time credit active by default** is on in the group, or the operator used the **Allow time credit** command on the **Map**. In this case the guest can keep playing after the paid time runs out. With limited time credit, the shell shows a finite time that includes the credit amount.
- **A 100% discount on the tariff.** It applies to the guest if it is part of the discount group set in the **Discount group** block of their user group.
- **The tariff costs 0.** Check the tariff of the host group where the guest is sitting.

**Allow sales credit** does not add time, but if this credit is limited to an amount, unpaid purchases reduce the available time.

**Why does the guest keep playing although their time has run out?**

- **Time credit is on for the guest** -- the guest plays on credit and pays at the end. If you do not need this, turn time credit off in the group card or with the **Disallow time credit** command on the **Map**. How postpay works is described in [How to enable postpay](./../tutorials/staff/postpay.md).
- **A 100% discount applies to the tariff** -- check the **Discount group** block in the guest's user group card.
- **The tariff costs 0** -- check the tariff of the host group where the guest is sitting. A tariff is not assigned to a user group: the price for a user group is changed with a discount. For details, see [Tariffs](./../tutorials/sales/pricing/tariffs-guide.md).

**Can a guest log in on time paid as part of a reservation?**

Yes, once the reservation has started. Unused time paid as part of the reservation counts for logging in to the reserved station -- from Gizmo Client and from Gizmo Manager alike -- even if the guest's balance has no other time. Before the reservation starts, this time cannot be used: the guest needs their own time or money on the balance. Before the login, the balance does not show the reservation time, and it is never in the list of time products. For how reservations work, see [Reserving gaming stations](./booking.md).

**Why is a time product that was just sold not being used?**

In the time product card, check:

- **Availability** -- the time product is available for the host group where the guest is sitting;
- **Use range** -- the time product can be used at the current date and time;
- **Package lifetime** -- the time product has not expired.

And in the user group card, check that **Time offer** is on in **Allowed time sources**. All time product fields are described in [Time product card](./../configure/finance/time-products/time-product-card.md).

**Why does the guest see less time than they bought?**

Gizmo does not show the sum of the purchased time products, but the time the guest can use right now:

- **The guest is in a session** -- the **Map** and the user list show the time until logout at the current station. Time products that cannot be used in this host group are not counted. Time products that are about to expire may be counted partly or not at all. If the guest is sitting at a reserved station and is not in the reservation, the time is shown until the session ends because of the reservation, with a clock icon next to it: the tooltip says when the session will end and how much time there is by balance. If the **Keep running sessions when a reservation starts** setting is on, the time is not cut short, and the tooltip says since when the station has been reserved.
- **The guest is not in a session** -- the user list and the user card show all the available time from the current moment, without the host group restrictions of the time products.

The time available from the deposit is calculated using the tariff rates for the coming hours, so it changes during the day. For example, the tariff costs $2/h during the day and $4/h from 20:00 to 23:00, and the deposit holds $20. At 10:00 a guest who is not in a session sees 10 hours: exactly $20 will be spent by 20:00. At 11:00 it is already 9.5 hours: $18 until 20:00 and another half hour at the evening rate. After 23:00 the time goes back up to 10 hours.

For a guest in a session, the time from the deposit also includes the unused free minutes of the tariff. Free minutes start again when the session moves to another rate, for example to a timetable, and the remaining time takes this into account -- see [Tariff card](./../configure/finance/tariffs/tariff-card.md).

So a guest does not have "one correct" amount of time: how long they can play depends on which station they sit at. The full picture -- all active time products and the remainder of each -- is on the **Time Products** tab of the user card.

## Deposit and balance

**How does a deposit differ from a balance?**

- **Deposits** -- the money the guest has put into their account.
- **Balance** -- the state of the guest's accounts with the club: deposits minus unpaid invoices and used but unpaid time.

A positive balance means the guest has money to spend. A negative one means the guest owes the club. For example, the deposit is 500 and an unpaid invoice is 800: the balance is -300. The guest owes 800 in total, 300 more than there is on the deposit.

**Can I change the balance by hand?**

No, the balance is always recalculated from deposits and unpaid invoices. It goes up when the guest tops up the deposit or pays invoices, and goes down when the guest is sold products or time with pay later.

**Why is the balance negative although there is money on the deposit?**

Because the guest's unpaid invoices exceed the money on the deposit: the guest owes the club more than they put in. This happens if the guest was sold items on credit or played on credit.

**What does "Close balance" do?**

This action settles up with the guest: Gizmo ends the guest's session, issues an invoice for the unpaid gaming time and shows the list of unpaid invoices with the total. If **Auto invoice** and **Auto pay from deposits** are on, the session invoice is first paid from the deposit. The operator chooses how the guest pays: from the deposit, in cash or by another method. On the **Map**, the action is in **POS -> Other actions -> Close balance**.

**When does an invoice appear?**

An invoice for a product or a time product is created at the moment of sale -- with any payment method, including "pay later". An invoice for per-minute time at the tariff rate is created when the balance is closed -- by hand or automatically.

**How do I cancel a sale?**

You cancel a sale by voiding the invoice. Only the whole invoice can be voided: to remove one item, void the invoice with a full refund and sell the rest again. When you void, choose how to return the payment: by the same method, to the guest's deposit (not available for the shared guest account, for example for a sale made without selecting a customer) or with no refund. If the invoice was paid with one payment, you can refund part of the amount, but the invoice is still voided as a whole. If it was paid with several payments, the refund is made only in full, each payment by its own method. Points spent on the purchase are returned to the guest, and points awarded for it are taken back. The right to void is set in the operator's permission set -- see [Permission card](./../configure/operators-and-permissions/permissions/permission-card.md). By default, an invoice can be voided within 720 minutes after the last payment, and later only with the **Refund after the period has expired** permission. The period is set in [Invoices](./../configure/finance/invoices.md).

**Can the balance be closed automatically?**

Yes. In **Settings -> Financial -> Invoices**, separately for **Members** (registered users) and **Guests** (guest accounts), you can turn on **Auto invoice** -- the invoice for time is issued by itself after the session ends, after the number of minutes set in the **After minutes** column, and **Auto pay from deposits** -- the issued invoice is paid from the deposit right away. With both options on, the session invoice created by **Close Balance** is also paid from the deposit right away. These settings are not tied to user groups. For details, see [Invoices](./../configure/finance/invoices.md).

## Loyalty points

**When are points awarded?**

Only when the invoice is paid in full: for a product, a time product or gaming time. Purchases on credit and partial payments do not bring points until the invoice is paid in full. For time paid from the deposit, points are awarded when the session invoice is issued and paid.

**Are points awarded for purchases paid with points?**

No. Products and time products paid with points do not bring new points.

**Can I award points to a guest by hand?**

You cannot change the number of points directly in Gizmo Manager. The workaround is to create a product with a points reward and sell it to the guest for $0: the guest gets the reward points. Turn off **Show in client Shell** for this product so that guests do not order it themselves.

How to set up awarding and spending points is described in [Loyalty points for customers](./../tutorials/loyalty/loyalty-program.md).
