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

## Quick reservation from the grid

A reservation can also be made right in the grid. Hold down the left mouse button on a free cell and drag across the time and the hosts you need: one host or several. The selected columns are highlighted on the time scale. When you release the button, a short **Create reservation** dialog opens with the start, duration and hosts already filled in. You cannot select time in the past.

The dialog contains:

-  **With offer** / **Without offer** -- the reservation type. The switch is shown only with the **Reservations -> Create reservations without payments** permission; without it, the reservation is made **With offer**.

-  **Booking details** -- the start and end of the reservation and its **Duration**. The duration is taken from the selection in half-hour steps and is kept within **Min time [Minutes]** and **Max time [Minutes]** of the [reservation settings](./../../../configure/policies/reservations.md).

-  **Available hosts** -- the selected hosts. Hosts that are already reserved for this period are left out. After you choose the owner, the list keeps only the hosts available to the owner's user group. If none are left, "No hosts available for booking" is shown.

-  **Owner** -- a user found by search or, with the **Reservations -> Create reservations for guests** permission, a guest user group.

-  **Additional phone** and **Notes**.

Click <cmd text="Create"/>. A **Without offer** reservation is created at once and appears in the grid. For a **With offer** reservation, the payment in the POS opens. If you close the dialog, the selection is cleared.

Selection in the grid is available only with the **Reservations -> Create** permission.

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
> You can scroll the grid with the mouse or with the slider under the reservation grid. To scroll with the mouse, hold the left button on a host group row, on the edge of the grid or on the past time and drag left or right: dragging across free cells selects them for a [quick reservation](#quick-reservation-from-the-grid).

## Reservation menu

Right-click a reservation in the grid to open its menu. Only the items that apply to the reservation's current state are available.

-  **Edit** -- opens the reservation card: booking details, owner details, hosts with their status, the **Policy** block (when the reservation expires without a login, the cancellation grace period, the refund on cancellation), the PIN and the note, and **Payment details**. The <cmd text="Release all"/> button frees all the reservation's hosts.

   The **Owner details** block also shows **Created by**: the username of the operator who created the reservation, or **Client** if the customer made it, and the date and time of creation. Under the hosts table, the **Reservation users** block lists everyone in the reservation with their **User Group** and **Phone**. The owner comes first and is marked with the **Owner** badge. A guest reservation without users does not have this block.

-  **Payment** -- goes to paying an unpaid or partially paid reservation in the POS.

-  **Move** -- moves the reservation from the selected host to another one.

-  **Cancel** -- cancels a reservation that has not started yet and is in the **Waiting** status.

-  **Release** -- frees the host of a reservation that has already started (**Waiting** or **Active**).
