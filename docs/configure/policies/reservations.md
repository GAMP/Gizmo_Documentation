---
title: Reservations
order: 3
---

**IMAGE: Settings -> Policies -> Reservations page with the general rules, purchase options, cancellation policy and notifications blocks**

Here you set up the host reservation system. The defaults given below are the values in a new database.

## General rules

-  **Block user login before** -- does not let other users log in to a reserved host for the set number of minutes (**Before reservation start [Minutes]**) before the reservation starts. Default: on, 15 minutes.

-  **Block user login after** -- does not let other users log in to the host for the set number of minutes (**After reservation start [Minutes]**) after the reservation ends. Default: on, 15 minutes.

-  **Expire if no login** -- the number of minutes (**Expiration timeout [Minutes]**) a user can be late before the reservation is canceled. Default: on, 20 minutes.

-  **Allow multi-host reservations** -- lets you include several gaming stations in one reservation.

-  **Deficit Factor** -- a percentage that accounts for a possible shortage of resources when the system calculates which hosts are available for reservation.

-  **Expected session time** -- the expected session length in minutes. It is used only for sessions paid by the minute: when the system looks for free hosts, it uses this value to estimate when a busy host becomes free.

## Purchase options

**Select purchase option** -- sets what can be bought with a reservation. Default: **Time & Time product**.

-  **Time & Time product** -- both time and time products can be bought.

-  **Time only** -- only time can be bought.

-  **Time product only** -- only time products can be bought.

-  **Min time [Minutes]** -- the minimum reservation length in minutes.

-  **Max time [Minutes]** -- the maximum reservation length in minutes.

   A new reservation in Gizmo Manager is 1 hour long by default. If **Min time [Minutes]** is longer or **Max time [Minutes]** is shorter, that limit is used instead.

When a reservation is paid with time products, Gizmo picks the cheapest set of time products that covers the whole reservation; at an equal price, the set with fewer time products wins. Only time products that are available at the moment they start to apply (by date and time of day) are taken into account, and time products that require points are not offered. If time products cannot cover the whole reservation and the purchase option allows time, the rest is charged as time.

**Select fee type** -- the type of fee charged for a reservation:

-  **Fixed** -- a fixed fee amount.

-  **Percentage** -- a fee as a percentage of the cost.

-  **None** -- no fee is charged.

-  **Fee** -- the fee amount for the **Fixed** type. For the **Percentage** type the field is called **Fee [%]**. The field is hidden when **None** is selected.

-  **Min payment percentage [%]** -- the minimum share of the reservation cost, in percent, that the user must pay in advance.

-  **Reservation payment expiration time** -- the time in minutes within which the user must complete the payment after the reservation is created. Default: 15 minutes.

-  **Enable discounts** -- when on, current discounts apply to reservations.

## Cancellation policy

-  **Cancellation grace period** -- how many minutes before the reservation starts the user must cancel it to get a refund. Default: 1440 minutes. A refund is possible only if the reservation is canceled no later than this number of minutes before the start and has not been activated yet. If it is canceled later, no money is returned.

-  **Refund on cancellation** -- the percentage of the paid amount that is returned to the user when the reservation is canceled within the grace period. Default: 100%.

## Notifications

-  **Client reservation alert time** -- how many minutes before the reservation starts a general reservation alert appears on the screen of the reserved PC.

   This is not the same as **Reservation Notification** in [Notifications](./../client/notifications.md): there you set up messages for a guest already sitting at the PC, telling them that someone else's reservation will start soon.

-  **Manager reservation alert time** -- how many minutes before the reservation starts the host is marked in Gizmo Manager as having an upcoming reservation. No separate notification is sent.
