---
title: Reserving gaming stations
order: 4
---

A **reservation** holds a specific gaming station for a guest for a set time in advance. This is useful for clubs where no stations are left free at peak hours: a guest with a reservation comes to their station, and nobody else takes it.

This article explains how a reservation works, which Gizmo objects it is linked to, and what happens to it from creation to the end. For step-by-step instructions, see [How to create a reservation](./../tutorials/booking/create-booking.md).

## What does a reservation consist of?

Each reservation is a record with a set of conditions:

- **Start time and duration** -- when the station will be taken and for how long. The duration is chosen in half-hour steps; a new reservation is 1 hour long by default.
- **Owner** -- the guest the reservation is made for. This can be a customer from the database or a person without an account.
- **Reservation users** -- everyone in the reservation: the owner and the users added to it. The reservation card lists them and also shows who created the reservation and when.
- **Hosts** -- one or more gaming stations included in the reservation.
- **PIN** -- a code created together with the reservation. It is shown in the **PIN** column of the reservation log.
- **Notes** and **additional phone** -- internal information for the operator.
- **Reservation status** and **payment status** -- the state of the reservation (for example, "Completed" once its time has passed) and of its payment (for example, "Unpaid").

All fields are described in [Reservation card](./../usage/gizmo-manager/reservations/reservation-card.md).

## How is a reservation linked to other objects?

A reservation does not work on its own -- it relies on hosts, users, sales and operator permissions.

**Hosts and host groups.** A reservation is always linked to specific hosts. When you create one, Gizmo shows only the hosts that are free at the selected time, and in the calendar you can filter them by branch and [host group](./../usage/gizmo-manager/stations/station-groups/_index.md). Whether one reservation can include several hosts is set by the **Allow multi-host reservations** rule. This way the owner can reserve stations for themselves and their friends at once.

**Reservation PIN.** If the reservation owner sits down at the reserved PC, no PIN is asked. If a friend sits down, they must enter the reservation PIN to log in -- so the owner passes the PIN to the people they reserved stations for.

**Users.** The reservation owner is a customer from the database or a guest without an account. Only an operator with the **Create reservations for guests** permission can make reservations for unregistered guests. Other users join the reservation when they log in with the PIN. The operator can also add a user or guest to the reservation when logging them in from the **Advanced Login** window: the **Add to reservation** check box, see [Map](./../usage/gizmo-manager/map/_index.md).

**Tariffs and time products.** A reservation is paid with time at the tariff rate, with a time product, or both -- this is set by the **Select purchase option** rule. A time product can be used for a reservation only if **Available for reservation** is on in its card -- see [Time product card](./../configure/finance/time-products/time-product-card.md). Gizmo picks the cheapest set of time products that covers the whole reservation -- for example, one 4-hour time product instead of sixteen 15-minute ones if it costs less. For details, see [Reservations](./../configure/policies/reservations.md).

**Discounts.** If **Enable discounts** is on in the rules, the guest's current discounts apply to the reservation cost -- the same way as to regular purchases. How discounts work is described in [Discount card](./../usage/gizmo-manager/marketing/discounts/discount-card.md).

**Operator permissions.** Four permissions in the **Reservations** group of the permission set control reservations: **Access**, **Create**, **Create reservations without payments** and **Create reservations for guests**. Without **Create**, the operator cannot make a reservation; without **Create reservations without payments**, they cannot make one without payment. For details, see [Permission card](./../configure/operators-and-permissions/permissions/permission-card.md).

**Client shell.** There are two kinds of reservation alerts. The general alert is shown on the screen of the reserved PC -- how many minutes before the start is set in the reservation policy. A guest who is sitting at the reserved station at that time gets a separate Gizmo Client notification that someone else's reservation will start soon -- its text, timing and type are set in [Notifications](./../configure/client/notifications.md).

## Reservation lifecycle

1. **Creation.** The operator creates the reservation -- with or without payment -- with the **Create reservation** button or by selecting free cells in the calendar grid. The reservation appears in the calendar and in the reservation log with the "Waiting" status.
2. **Before the start.** For the time set in the **Block user login before** rule, other guests can no longer log in to the reserved station. The reserved PC shows an alert about the coming reservation, and in Gizmo Manager the host is marked as having an upcoming reservation -- the set number of minutes in advance. If another guest is already sitting at the station, they get a warning in advance, and their session ends when the login block starts.
3. **Start.** During the whole reservation, only the owner and the reservation participants can log in to the station without a PIN; other guests have to enter the reservation PIN. If the reservation is unpaid or partly paid, the owner has to pay the rest when logging in. Time paid as part of the reservation counts for logging in to the reserved station once the reservation has started: the guest can log in even if their balance has no other time. Before the start, this time cannot be used yet.
4. **No-show.** If the owner does not log in within the time set in the **Expire if no login** rule, the reservation gets the "Expired" status and the station is available to everyone again.
5. **End.** When the reservation time has passed, it gets the "Completed" status and stays in the reservation log -- there you can check whether the reservation took place and whether it was paid.

## Payment and cancellation

A reservation can be made **with payment** -- the guest pays right away -- or **without payment**, if the guest will pay later. These rules affect the cost:

- **Select fee type** -- the club can charge a fixed amount for the reservation itself, a percentage of the cost, or nothing.
- **Min payment percentage [%]** -- what part of the cost the guest pays in advance.
- **Reservation payment expiration time** -- how many minutes the guest has to complete the payment after the reservation is created.
- **Min time [Minutes]** and **Max time [Minutes]** -- for how long a station can be reserved at all.

Two rules control cancellation: **Cancellation grace period** -- how many minutes before the start the guest has to cancel the reservation to get a refund, and **Refund on cancellation** -- what percentage of the payment is returned in this case. If the reservation is canceled later or has already been activated, no money is returned. After a reservation is canceled, the reserved PC stops asking for the reservation code, usually within a few seconds.

## How does Gizmo calculate station availability?

When it looks for free hosts, Gizmo takes two parameters into account:

- **Expected session time** -- used for sessions paid by the minute: Gizmo uses this value to estimate when a busy host becomes free.
- **Deficit Factor** -- a percentage that accounts for a possible shortage of stations.

Both parameters affect which hosts the system offers for a reservation at the selected time. In addition, after a reservation ends, the host stays closed to other guests for the **Block user login after** time, so the next reservation can start no earlier than that.

## Where to find what

<table header="row">
<colgroup><col width="256"/><col width="530"/></colgroup>
<tr>
<td>

What

</td>
<td>

Where

</td>
</tr>
<tr>
<td>

Reservation, payment, cancellation and notification rules

</td>
<td>

**Settings -> Policies -> Reservations** -- see [Reservations](./../configure/policies/reservations.md)

</td>
</tr>
<tr>
<td>

Making reservations and station occupancy

</td>
<td>

**Reservations -> Calendar** -- see [Calendar](./../usage/gizmo-manager/reservations/calendar.md)

</td>
</tr>
<tr>
<td>

Reservation history, reservation and payment statuses

</td>
<td>

**Reservations -> Reservation Log** -- see [Reservation log](./../usage/gizmo-manager/reservations/reservation-log.md)

</td>
</tr>
<tr>
<td>

Guest notification in the shell

</td>
<td>

**Settings -> Client -> Notifications** -- see [Notifications](./../configure/client/notifications.md)

</td>
</tr>
<tr>
<td>

Time products for paying for a reservation

</td>
<td>

Time product card, the **Available for reservation** field

</td>
</tr>
<tr>
<td>

Operator permissions for reservations

</td>
<td>

**Settings -> Operators and Permissions -> Permissions**, the **Reservations** block

</td>
</tr>
</table>
