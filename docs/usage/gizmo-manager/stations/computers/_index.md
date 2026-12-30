---
title: Computers
order: 1
---

This section lets you manage the client PCs that connect to the server. A PC appears here automatically the first time it connects to the server, or you can add it manually. Automatic adding works only while **Registered only** is turned off in the server [network settings](./../../../../configure/server/network.md).

## Computer list

-  **Number** -- the station's number.

-  **Name** -- the PC's name in Gizmo.

-  **Host Name** -- the PC's name in Windows.

-  **Branch** -- the branch the PC belongs to. It is the branch of the PC's host group.

-  **Host Group** -- the group the PC is linked to.

-  **Layouts** -- the layouts the PC is shown on in the <cmd text="Map"/> section.

-  **IP Address** -- the PC's current address on the local network.

-  **MAC Address** -- the physical address of the PC's network card.

-  **Version** -- the version of Gizmo Client installed on the PC.

-  **Controller** -- the controller linked to the PC.

Above the list are the **Branch**, **Host Group** and **Layout** filters. The **Number**, **Name** and **Host Name** columns can be sorted by clicking their headers.

## Actions

-  **Edit** -- opens the [edit card](./computer-card.md) of the selected PC. If several PCs are selected, it opens the **Edit hosts** dialog. The **Host Group** and the layouts are replaced in it for all the selected PCs at once, and **Branch** only narrows down the group and layout lists. Always select a group and check all the layouts the PCs must stay on. You can also open a PC's card by double-clicking it.

-  **Delete** -- deletes the selected PCs. A PC with an active session, a reserved guest or an upcoming reservation is not deleted. If Gizmo Client is running on a deleted PC, the PC returns to the list at the next connection, without a group and usually with a new number. So if you no longer need the PC, first uninstall Gizmo Client from it.

-  **Create computer** -- creates a card for a new PC.

The buttons require the **Hosts -> Edit**, **Hosts -> Delete** and **Hosts -> Create** operator permissions. Without them, the buttons are inactive. See [Permissions](./../../../../configure/operators-and-permissions/permissions/_index.md).
