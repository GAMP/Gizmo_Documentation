---
title: Computer card
order: 1
---

**IMAGE: Computer edit card in Gizmo Manager with the Name, Number, Host Name, MAC Address, IP Address, Version, Branch, Host Group, Layouts and Controller fields**

The card opens when you create a new PC manually or edit an existing one. It has two blocks: **Computer details** and **Computer organization**.

## Computer details

-  **Name** -- the PC's name. It is shown in the host list, on the club map and in search results. Required, up to 45 characters.

-  **Number** -- the PC's number in Gizmo. Required, starts from 1.

-  **Host Name** -- the PC's name in Windows. Required, up to 255 characters. If **Restore host name** is turned on in <cmd text="Settings"/> -> <cmd text="Server"/> -> <cmd text="Network"/>, in the **Connection rules** block, Gizmo assigns this name to the PC in Windows every time it connects. If it is turned off, Gizmo does the opposite: it takes the current Windows name of the PC into this field.

-  **MAC Address** -- the physical address of the PC's network card, in the `00-00-00-00-00-00` format. Required. The server uses it to recognize the PC when it connects, even if its IP has changed, and to send Wake On LAN. You enter it only when you create a PC; for an existing PC the field cannot be changed.

-  **IP Address** -- the PC's current address on the local network. It is shown only when the PC is on and connected to the server.

-  **Version** -- the Gizmo Client version on this PC. It is shown only while the PC is connected.

## Computer organization

-  **Branch** -- narrows down the **Host Group**, **Layouts** and **Controller** lists to the items of the selected branch. The PC's branch itself is set by its host group. When you change the branch, these three fields are cleared. Required.

-  **Host Group** -- the group this PC is linked to. Required. The group sets the client shell theme, the apps available on the PC, the security profile and the products available for ordering. Tariffs and time offers are linked to host groups in their own settings. See [Host group card](./../station-groups/station-group-card.md).

-  **Layouts** -- the layouts the PC is shown on in the <cmd text="Map"/> section. You can select several.

-  **Controller** -- the controller linked to the PC. You need it to turn the HDMI signal at this station on and off remotely. Optional.

## Actions

-  <cmd text="Delete"/> -- at the bottom of the card of an existing PC. Deletes the PC.

-  <cmd text="Save"/> and <cmd text="Cancel"/> -- appear on the bar at the bottom when there are unsaved changes.
