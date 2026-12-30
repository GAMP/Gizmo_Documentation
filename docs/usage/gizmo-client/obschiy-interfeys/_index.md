---
title: User Interface
order: 4
---

After login the guest gets to the main Gizmo Client interface. At the top is a bar with tabs, search, balance and the user menu; it is the same on every tab. Below is the content of the selected tab.

**IMAGE: Main Gizmo Client interface -- the top bar and the Home tab**

## Top bar

From left to right the bar has:

-  **tabs** -- <cmd text="Home"/>, <cmd text="Apps"/>, <cmd text="Shop"/>. The Home and Shop tabs can be turned off in the skin profile, see [Skin profile card](./../../../configure/client/skins/skin-profile.md);
-  **search** -- the "Search games, apps, shop" field;
-  **balance and time** -- the current rate or time package, remaining time, points and balance;
-  **action icons** -- reservation, top-up, active applications, notifications, assistance request;
-  **user menu** -- ladder level, avatar and PC number.

## Search

Search starts after 3 characters are typed. The drop-down list splits the results into two blocks: **Games & Apps** and **Shop**, with up to 10 items in each.

-  Clicking an executable in the results launches it right away.
-  A product has an <cmd text="Add to cart"/> button.
-  The **See all** link appears when a block has more than 10 results. It opens the Apps or Shop tab with the full list.
-  If results are found in one block only, Enter opens that tab with the full list. If the only result is one product, Enter adds it to the cart.
-  If the shop is turned off in the skin profile, products are not searched.

If nothing is found, the message "We didn't find anything" appears.

## Balance and time

-  **Current rate or package** -- the name of the time source being charged right now. Hover over it to open the **Game time sources** tooltip: the next two packages in activation order with the **Time product**, **Remaining time** and **Usable on this PC** columns. Below them is a message about what happens when the time runs out, and the <cmd text="Top up balance"/> and <cmd text="Go to the Shop"/> buttons. The **See all available time** link opens the **Available time** section of the profile.
-  **Time** -- how much time is left, in "hours:minutes" format. The infinity sign means the time is not limited.
-  **Points** -- the loyalty points balance.
-  **Balance** -- the guest's money balance.
-  **Eye icon** -- hides the balance, time and points; "Hidden" is shown instead. Click again to show them.

## Reservation

When a reservation on this PC is close (its notification time has been reached), the shell shows a notification:

-  **Confirm reservation** -- if the guest is not in the reservation: "This host is reserved for another user. Enter the reservation code to continue the session." The <cmd text="Confirm reservation"/> button opens a window with the **Reservation code** field. With the right code the guest is added to the reservation and the session continues.
-  **Complete payment** -- if the guest is in the reservation, but it requires payment: "This reservation requires payment to continue. Continue the payment to unlock the session." The <cmd text="Go to payment"/> button opens the payment window.

If the guest clicks <cmd text="Ignore"/>, a reservation icon appears on the top bar to reopen the window. When the reservation starts, the window opens by itself and can no longer be ignored. If the **Keep running sessions when a reservation starts** setting is on, the session continues without the code: instead of the second sentence the guest sees "If you are part of the reservation, enter its code.", and the code window can be closed even after the reservation starts.

### Paying for a reservation

The **Complete payment to continue** window shows **Total**, **Paid** and **To be paid**. The guest picks a **Payment method** and clicks <cmd text="Pay"/>:

-  deposit -- the window shows **Available deposit:**. If the deposit is not enough, the message "Your deposit balance is not enough to cover this payment." appears;
-  online payment -- the **QR code for mobile payment** appears. The guest scans it with a phone; once the payment is processed, the session continues.

Below is the note "You can also complete the payment at the counter with the operator." If no payment method is available in the client, the window shows "Payments are not available." and asks the guest to pay at the counter.

Reservation settings are in [Reservations](./../../../configure/policies/reservations.md).

## Top-up

The top-up icon is shown if the club has an online payment method available in Gizmo Client, see [Payment methods](./../../../configure/finance/paymet-methods/_index.md). It opens the **Top Up** window:

1. The guest picks an amount in the **Quick select** block or enters their own in the **Or enter amount*** field, if this is allowed in **Settings -> Financial -> Payment methods**, the **Online deposit settings for Shell** block. The minimum and maximum amounts are set there too -- they apply only to an amount the guest enters by hand.
2. Clicks <cmd text="Continue to payment"/>.
3. Pays: scans the **QR code for mobile payment** with a phone or clicks <cmd text="Pay from PC"/>. The <cmd text="Clear"/> button returns to choosing the amount; it does not cancel a payment that has already been created.

After payment the amount is credited to the balance.

## Active applications

The grid icon opens the **Active applications** list -- the programs the guest has launched. Each has a <cmd text="Terminate"/> button (or <cmd text="Launch"/> if the application can run in several copies) and a menu with actions:

-  **Auto-launch** -- the application starts right after preparation (deployment, tasks and so on);
-  **Repair** -- run the application preparation again (for example, deploy the files again) if it stopped launching. The shell asks for confirmation first;
-  **Personal files** -- open the folder with the guest's saves and settings, if personal files are set up for the application, see [How to keep guests' game progress between sessions](./../../../tutorials/client-shell/personal-files.md);
-  **Terminate** -- close the application.

## Notifications

The bell icon opens the **Notifications** panel. The number on the icon is the count of unread notifications. This is where, for example, time-is-running-out warnings (see [Notifications](./../../../configure/client/notifications.md)) and operator replies to assistance requests are collected. The **Mark all as read** link clears the list.

## Assistance request

The assistance icon is on the top bar. The request types that the guest can choose from are set in [Assistance Request Types](./../../../configure/client/assistamce-request-types.md). To call the staff:

1. Click the assistance icon.
2. In **Select the reason for contact** pick the request type.
3. In **What can we help you with?** describe the problem (up to 200 characters).
4. Click <cmd text="Send"/>.

The message "The request has been sent." appears. Until the operator replies, the request can be cancelled with <cmd text="Cancel request"/>. The operator's reply -- accepted or declined -- arrives in notifications.

## User menu

On the right of the bar are the guest's avatar and the PC number. Clicking them opens the menu:

-  **My profile** -- opens the guest's profile. In a guest session (without an account) it opens the **Available time** section right away;
-  **Lock PC** -- locks the screen with a PIN while the guest is away, see [Screensaver and lock screens](./../zastavka/_index.md);
-  **Logout** -- ends the session after the guest confirms it. The item is shown if **Logout button from host** is on in the user group, see [User group card](./../../gizmo-manager/users/user-groups/user-group-card.md).

If the guest has a ladder level, the level name and a progress bar are shown to the left of the avatar. Clicking them opens a short summary with the **View full Ladder** link.

## Profile

The profile opens via **My profile**. At the top are the avatar, username, ladder level and a summary: **Balance**, **Points**, **Time** (and **Credit** if it is allowed for the guest's group). Below are the sections:

-  **User details** -- the **Basic information** (username, first and last name), **Contact info** (**Email address**, **Phone**) and **Security** blocks. The button next to **Update password** opens the **Change password** window with the **Current password**, **New password** and **Confirm new password** fields.
-  **Available time** -- the **Your time products** table: **Time product**, **Remaining time**, **Usable on this PC**, **Purchase date**, **Properties**, **Hosts**. The expiration of a time product is shown in the **Properties** column.
-  **Purchases** -- **Purchase history**: orders with date, order status, payment method and status, price and earned points. The section can be hidden with the **Hide purchase history** option of the skin profile.
-  **Ladder** -- current level, points for the period, requirements for the next level, level perks and level history. Setup -- [Ladder](./../../gizmo-manager/marketing/lader/_index.md).
-  **Achievements** -- earned and available achievements with progress. Setup -- [Achievements](./../../gizmo-manager/marketing/achievements/_index.md).
-  **Challenges** -- club challenges, their conditions, deadlines and rewards. Setup -- [Challenges](./../../gizmo-manager/marketing/challenges/_index.md).

A guest session (without an account) only has **Available time** and **Purchases** in the profile.

## Overlays

-  **Time has expired** -- if the guest's time runs out and the top-up grace period is on, the message "Your time has expired" with a countdown and a <cmd text="Logout"/> button covers the interface. If the guest tops up in time, the session continues. Setup -- the **Refill grace period** block in [Shell](./../../../configure/client/shell.md).
-  **You have been banned!** -- appears if the operator disables the guest's account during the session. After 10 seconds the session ends automatically.
-  **Locked** and **Out of Order** -- the operator locked the PC or marked it as out of service, see [Screensaver and lock screens](./../zastavka/_index.md).

## Tabs

<view defs="hierarchy=none" display="List"/>
