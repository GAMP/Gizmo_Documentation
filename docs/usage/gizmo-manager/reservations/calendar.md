---
title: Calendar
order: 1
---

The tab shows gaming station occupancy over time and opens first when you go to the section. The club's hosts run vertically, and dates and half-hour slots run horizontally; reservations appear as rectangles where they cross.

Use this tab to see at a glance what is already taken in the room and to make a new reservation for a free host and time.

## Creating a reservation

The <cmd text="Create reservation"/> button is in the top right corner and offers two options:

-  **With offer** -- the reservation is made together with taking the payment;

-  **Without offer** -- the reservation is made without money.

Both options open the same [reservation form](./reservation-card.md). After <cmd text="Continue"/> the paths differ:

-  **With offer** -- the **Offers** step opens: select one of the offers calculated for the reservation (with **Total**, **Discount**, **Fee** and **Minimal payment**). Then comes the reservation summary, and after it the payment in the POS.

-  **Without offer** -- the reservation summary opens right away; the reservation is created when you save it.

The button is visible only with the **Reservations -> Create** permission. The choice between the two options appears only with the **Reservations -> Create reservations without payments** permission; without it, the button opens the **With offer** form directly.

## Filters

They are in the bar above the calendar and work together: if you set several, the grid keeps only the hosts and reservations that match all the conditions.

-  **Date** -- the period the grid shows. Next to the filter is a field with the start date and time, and to its right is the calendar icon.

-  **Branch** -- leaves the hosts of the selected branch.

-  **Host group** -- leaves the hosts of the selected [host group](./../stations/station-groups/_index.md).

-  **User** -- leaves the reservations of the selected guest.

All the conditions you set are cleared with the <cmd text="Clear all"/> link.

The help icon in the right corner of the bar opens the legend of the reservation colors:

-  **Booking statuses** -- **Waiting**, **On going**, **Active**;

-  **Payment statuses** -- **Unpaid**, **Paid**, **Without payment**.

## Calendar grid

The grid rows are the club's hosts, grouped by host group: the group name is a separate row with its hosts below it. Each host shows the gaming station number on the left and the name on the right.

The grid header has two rows: the top one shows dates, the bottom one shows half-hour slots.

> [!NOTE]
> 
> You can scroll the grid with the mouse (hold the left button on an empty area of the grid and drag it left or right) or with the slider under the reservation grid.

## Reservation menu

Right-click a reservation in the grid to open its menu. Only the items that apply to the reservation's current state are available.

-  **Edit** -- opens the reservation card: booking details, owner details, hosts with their status, the **Policy** block (when the reservation expires without a login, the cancellation grace period, the refund on cancellation), the PIN and the note, and **Payment details**. The <cmd text="Release all"/> button frees all the reservation's hosts.

-  **Payment** -- goes to paying an unpaid or partially paid reservation in the POS.

-  **Move** -- moves the reservation from the selected host to another one.

-  **Cancel** -- cancels a reservation that has not started yet and is in the **Waiting** status.

-  **Release** -- frees the host of a reservation that has already started (**Waiting** or **Active**).
