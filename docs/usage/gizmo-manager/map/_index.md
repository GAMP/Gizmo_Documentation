---
title: Map
order: 0.26
---

**IMAGE: Club map in Gizmo Manager with host tiles, the toolbar, occupancy counters and the layout switcher**

The section is for managing the club's gaming stations.

The screen is a layout of the gaming room: each gaming station is a tile with its number and current state. Above the layout are the toolbar, the occupancy counters and the layout switcher.

When you select one or several gaming stations, the following actions are available, grouped by category. Some commands have keyboard shortcuts, they are shown next to the command.

### Users

- **Login** (Ctrl+L) -- manually logs in a user account or a one-time guest account.
- **Logout** (Ctrl+Alt+L) -- logs the user out.
- **Move User** -- moves the user to another gaming station. When you click it, you are asked to select the gaming station the customer moves to. After the move, the station the user left runs the [logout action](./../../../configure/client/shell.md) -- the one set in the client shell settings.
- **Guest login (multiple)** (Ctrl+G) -- logs a guest in on every selected gaming station at once, one guest per station. The guest gets the default guest group of the station's host group. If a station's host group has no default guest group, the guest group with the lowest ID is used. If no user group can be used for guests, the **Advanced Login** window opens instead. The guest is logged in right away only if time credit is allowed for the guest group and **Time credit active by default** is on. Otherwise the guest is not logged in and the sales window opens, where you sell time to the guest. Requires the **Login guests** permission.

### Advanced Login window

The **Login** command opens the **Advanced Login** window for the selected gaming stations. Each slot of a station is a separate row. Choose the user type with the toggle -- member or guest -- then find the user in the search field or, for a guest, choose a guest group, and click **Login**.

-  The window opens with the user type set in **Default user type at login** in [Manager settings](./../../../configure/others/manager.md).

-  For a new guest, the group is filled in from the **Default Guests Group** field of the station's [host group](./../stations/station-groups/station-group-card.md). If the field is empty, the guest group with the lowest ID is selected. With several stations, each station gets the group of its own host group. The same rule applies to **Guest login (multiple)** and to **Sell**.

-  **Enter** works like the **Login** button: it logs in the selected user or the guest with the selected group. While the list of search results is open, **Enter** only selects a user. If you change the text in the search field after selecting a user, **Enter** starts a new search.

-  After a successful login the window closes. If you log in several checked slots at once, it closes only when all of them have logged in. If the login fails, the window stays open and shows the error.

-  If you click **Sell** for a new guest and then remove the guest from the POS cart or clear the cart without selling anything, the guest is released and the gaming station stays free. A guest who already has a balance or other records is not released.

**A station with a reservation.** If the station has a current or upcoming reservation, the window shows **Reservation #N**, its start and end time, and the reservation owner or the contact phone. Each free slot of such a station has the **Add to reservation** check box:

-  checked -- the user or guest is added to the reservation before login, stays logged in when the reservation starts and does not need to enter the reservation code in the client;

-  cleared -- the user stays outside the reservation and spends their own time. When login becomes blocked before the reservation, their session ends, unless the **Keep running sessions when a reservation starts** setting is on.

From the moment other users are blocked from logging in to the reserved station (the **Block user login before** rule in [Reservations](./../../../configure/policies/reservations.md)) until the reservation ends, the box is checked by default; before that it is cleared. **Guest login (multiple)** uses the same default. If the user cannot be added to the reservation, the "User can’t be added to the reservation" error is shown and this user is not logged in. The reservation and the check box are shown only to operators with the **Reservations -> Access** permission.

### POS

- **Sell** (Ctrl+S) -- opens the sales window. If nobody is on the gaming station, a guest is reserved for it in the default guest group of the station's host group, and you can log them in. If a registered account is logged in on the PC, the sales window opens for that account. The command also works when several gaming stations are selected.
- **Deposit** (Ctrl+D) -- tops up the deposit of the logged-in user. Available when one gaming station is selected and a customer is logged in on it.

#### Other actions ->

- **Close balance** (Ctrl+B) -- the system logs the customer out and automatically closes all their invoices and issues them for payment. After you confirm, the session ends and the assets issued to the customer are marked as returned. If automatic payment is on, the invoice for the session is first paid from the deposit. Available when one gaming station is selected and a customer is logged in on it or a guest is reserved for it.
- **Withdraw** (Ctrl+Alt+D) -- opens the [Withdraw](./../tochka-prodazh/withdraw.md) screen to pay money out of the user's deposit. Available when one gaming station is selected and a customer is logged in on it.
- **Billing options** -- opens the **Billing Options** dialog for the logged-in user. In it you choose what can be used to pay for the user's time: **Time offer** and **Deposits**. By default the values come from the user's user group. The choice is valid until the user logs out, then the group settings apply again. Available when one gaming station is selected and a customer is logged in on it. Requires the **Modify user billing options** permission.
- **Allow time credit** / **Disallow time credit** -- allows or forbids the logged-in user to use time credit. The command is valid until the user logs out, then the group setting applies again. To make credit work all the time, turn on **Time credit active by default** in the group. **Toggle time credit** appears if several users are logged in on an endpoint and credit is allowed for some of them and forbidden for others. The commands are shown only if time credit is allowed for the user's user group, with or without a limit. They require the **Allow time credit** permission.

If several users are logged in on an endpoint, Gizmo asks you to pick one for these commands.

### Hosts

- **Turn off** (Ctrl+Alt+O) -- turns the gaming station off. For a PC, the command is sent to the PC if it is connected to the server. For an endpoint, Gizmo Server runs the power off batch script with the endpoint's number.
- **Turn on** (Ctrl+O) -- turns the gaming station on. For a PC that is not connected, Gizmo Server sends a Wake On LAN request, and the connected Companion devices send it too. For an endpoint, Gizmo Server runs the power on batch script with the endpoint's number. Turning on endpoints requires the **Turn on endpoints** permission.
- **Restart** (Ctrl+R) -- restarts the PC if it is on.
- **Shell ->** -- a submenu, see below.
- **Restart shell** -- restarts the Gizmo Client shell without restarting the client PC itself. Requires the **Restart client module** permission.
- **System ->** -- a submenu, see below.

If a user is logged in on the PC, **Turn off**, **Restart** and **Restart shell** first ask what to do with the session: <cmd text="Cancel"/>, <cmd text="Proceed Without Logging Out"/> or <cmd text="Logout and Proceed"/>. **Turn off** also asks you to confirm that the connection to the PC will be lost.

> [!NOTE]
>
> For a PC, the **Turn on** command uses Wake On LAN and does not work if Wake On LAN is not set up on the client PC itself -- see [How to turn on, restart and shut down PCs remotely](./../../../tutorials/hosts-operations/power-management.md).

#### Shell ->

- **Admin mode on** -- puts the PC into full access mode, removes all security and minimizes the client shell, giving access to the operating system.
- **Admin mode off** -- takes the PC out of full access mode.

Both commands require the **Manage maintenance** permission.

#### System ->

- **Lock** -- locks the PC. If the shell is open at that moment, its interface is covered with the "Locked" message. If admin mode is on and the shell is minimized, keyboard and mouse input on this PC is blocked.
- **Unlock** -- removes the lock.
- **In order** -- takes the PC out of out-of-order mode.
- **Out of order** -- puts the PC into out-of-order mode. Technically nothing changes on the PC in this mode, but if the shell is open, its interface is covered and the customer sees the "Out of order" message.
- **Security enable** -- turns on the security profiles on the PC if they are off.
- **Security disable** -- turns off the security profiles on the PC if they are on.

**Lock** and **Unlock** require the **Input lock** permission, **Security enable** and **Security disable** -- the **Security** permission.

### Remote control

A separate group without a header:

- **Remote control** -- opens the remote access page for this PC in control mode. Its interface is described in [Remote access](./remote-access.md). Requires the **Remote control** permission.
- **View** -- opens the remote access page in view mode. You can switch between control and view modes with a button in the remote access interface; it is shown only with the **Remote control** permission. View mode prevents you from accidentally taking over the cursor or keyboard input, so you do not get in the user's way. Requires the **Remote control view** permission.

### Assets

The **Assets ->** submenu:

- **Check in** -- takes back the assets issued to the user at the selected gaming station.
- **Check out** -- issues assets to the user at the selected gaming station.

The last menu item, **View user**, opens the card of the customer logged in on the PC. It is available if one gaming station is selected and someone is logged in on it.

> [!NOTE]
>
> These options are duplicated in the context menu that opens with a right-click and in the top toolbar.

### Other elements on the map

- **Layout switcher** for the layouts created in <cmd text="Hosts" /> -> <cmd text="Layouts" /> -- switches between layouts with gaming stations on them. This is a convenient way to separate, for example, the club's floors or zones.
- The status of the gaming stations on the selected layout:
  - **Total** -- how many gaming stations there are on the selected layout.
  - **Available** -- how many gaming stations are free for login.
  - **Busy** -- how many gaming stations are taken by customers right now.
  - **Available soon** -- how many gaming stations will become free within 5 minutes: every user on them has 5 minutes or less left.
- An info button that explains all the statuses and icons on the club map.
- The **Reset** button, available only when the map lock is off. It lays out all the gaming stations of the layout in rows from left to right. The positions you set by hand are lost.
- **Map lock** -- on by default. If you switch it off, the map is unlocked. In this mode you can move gaming stations around the map. After moving them, switch the lock back on.
- **Map view switcher** -- by default the map is in graphic mode, where gaming stations are placed on a free-form map and can be moved around it. You can switch to list mode -- then all gaming stations are shown as a table filtered by the selected filter. The table columns: **Number**, **Name**, **Group**, **User**, **Session**, **Time**, **Balance**, **Usage**, **Next reservation**, **Conditions**.

The **Reset** button and the map lock are shown only in graphic mode and only to operators with the **Edit** permission in the **Host layouts** category.
