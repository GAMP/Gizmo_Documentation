---
title: Reservation log
order: 3
---

The tab holds the list of all the club's reservations -- both upcoming and past -- with their status and payment status.

Use this tab to review the history: find a specific guest's reservation, see whether it took place and whether it was paid, and how many hosts were reserved over a period. Unlike the [calendar](./calendar.md), which shows occupancy for the selected day, the log shows the reservation records themselves.

## Filters

They are in the bar above the list and work together: if you set several, only the reservations that match all the conditions remain.

-  **Period** -- the first filter in the bar, without a name: the time range for which reservations are shown. The button shows the selected type of range, for example **Custom**.

-  **Branch** -- reservations of the hosts of the selected branch.

-  **Host group** -- reservations of the hosts of the selected [host group](./../stations/station-groups/_index.md).

-  **User** -- reservations of the selected guest.

-  **Booking status** -- the state of the reservation. Several values can be checked at once: **Waiting**, **Active**, **Canceled**, **Expired**, **Completed**, **Released**.

-  **Payment status** -- the payment state. Several values can be checked at once: **Without payment**, **Unpaid**, **Paid**.

All the conditions you set are cleared with the <cmd text="Clear all"/> link.

## Reservation list

Each row is one reservation.

-  **ID** -- the reservation number.

-  **Start date** -- the date and time from which the host is reserved.

-  **End date** -- the date and time until which the host is reserved.

-  **Hosts** -- how many hosts the reservation includes.

-  **User** -- the guest the reservation is for.

-  **Phone** -- the contact phone specified in the reservation.

-  **PIN** -- the reservation code, created together with the reservation. The reservation owner does not need the PIN, but a guest who sits at a host from someone else's reservation, for example the owner's friend, must enter it. See [Reserving gaming stations](./../../../articles/booking.md).

-  **Booking status** -- the state of the reservation, shown as a colored label. For example, **Completed** for a reservation that has ended. **Expired** means that none of the reservation participants logged in in time and **Expire if no login** is on in the [reservation settings](./../../../configure/policies/reservations.md); otherwise such a reservation also becomes **Completed**.

-  **Payment status** -- the payment state, shown as a label with an icon. For example, "Without payment" for a reservation made without taking money.
