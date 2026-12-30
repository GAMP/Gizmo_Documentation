---
title: Reservation card
order: 2
---

The card holds all the conditions of one reservation: when and for how long the host is reserved, who owns the reservation and which hosts it includes.

The card opens with the <cmd text="Create reservation"/> button in the [calendar](./calendar.md) -- after you select **With offer** or **Without offer**. A reservation can also be made in a short dialog by selecting free cells in the calendar grid, see [Quick reservation from the grid](./calendar.md#quick-reservation-from-the-grid). What the card of an existing reservation shows is described in the **Edit** item of the [reservation menu](./calendar.md#reservation-menu). The screen has two columns: the reservation conditions on the left and host selection on the right.

## Booking details

The first block of the left column.

-  **Date and start time** -- the moment the host becomes taken. The calendar icon is next to the field. The buttons to the right of the field move the start forward by 1 hour (single arrow) or by 1 day (double arrow).

-  **Duration** -- how long the host is reserved for. Selected from a list in half-hour steps. The shortest and longest values of the list are set by the **Min time [Minutes]** and **Max time [Minutes]** fields in the [reservation settings](./../../../configure/policies/reservations.md) (by default from `00:30` to `24:00`). A new reservation is 1 hour long by default; if **Min time [Minutes]** is longer or **Max time [Minutes]** is shorter, that limit is used instead. The arrow button to the right of the field adds 1 hour.

Under the fields is the line "Book from ... to ..." with the start and end of the reservation.

## Owner details

The second block of the left column.

-  **Owner** -- who the reservation is for: a user found by search. Operators with the **Reservations -> Create reservations for guests** permission also see two switches to the left of the field: a reservation for a registered user or a guest reservation. For a guest reservation, you select a guest user group instead of a person.

-  **Additional phone** -- a backup contact number. The country code is selected to the left of the field.

## Notes

The third block of the left column. While there are no notes, the block shows "No notes". The pencil icon opens a window to enter text.

## Available hosts

The right column. It lists the hosts free at the selected time -- a reservation can include one host or several at once. The hosts are grouped by host group; the **Collapse all** / **Expand all** link folds and unfolds the groups.

The list does not appear right away: until the date, duration and owner are filled in, a hint is shown instead: "Booking parameters required -- Select date, duration and owner to view available hosts here".

## Saving the reservation

When the conditions are filled in and the hosts are checked, click <cmd text="Continue"/> in the top right corner. The <cmd text="Cancel"/> button closes the card without saving. What happens next depends on the option selected in the calendar:

-  **Without offer** -- the reservation summary opens with the **Booking details**, **Owner details** and **Hosts** blocks. Check it and click <cmd text="Save"/>: the reservation is created.

-  **With offer** -- the **Offers** step opens first. Select one of the offers (each shows the total amount; **Discount**, **Fee** and **Minimal payment** are shown below for the selected offer) and click <cmd text="Continue"/>. Then the reservation summary opens, and after it -- the payment of the reservation in the POS.

**IMAGE: Reservation summary with the Owner details block and the Save and Cancel buttons**

The new reservation appears in the [reservation log](./reservation-log.md) with the "Waiting" status and in the [calendar](./calendar.md) grid.
