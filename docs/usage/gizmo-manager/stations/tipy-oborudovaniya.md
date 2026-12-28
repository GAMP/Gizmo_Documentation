---
title: Assets
order: 9
searchPhrases:
  - Equipment
  - Inventory
---

The **Assets** tab keeps track of what physically sits at the gaming stations: monitors, chairs, headsets, mouse pads, a simulator's steering wheel. It is an inventory list, not a station setting -- Gizmo does not control this equipment. It stores the asset types with their units and keeps a record of which units were issued to guests and returned.

## Asset list

-  **Name** -- the name of the asset type.

-  **Quantity** -- how many units of this type are listed in its card.

## Actions

-  Double-click an asset type to open its card.

-  **Delete** -- deletes the selected asset types. The action bar also shows how many types are selected.

-  **Create asset type** -- opens the card of a new type.

The tab requires the **Assets -> Access** operator permission. See [Permissions](./../../../configure/operators-and-permissions/permissions/_index.md).

## Asset type card

-  **Name** -- the name of the asset type.

-  **Description** -- an arbitrary description.

Below is the table of units of this type, with the **Branch** filter above it:

-  **Branch** -- the branch the unit belongs to. Required.

-  **Number** -- the unit number.

-  **Tag** -- an inventory tag.

-  **Serial number** -- the serial number of the device.

-  **RFID** -- the smart card linked to the unit. Click the button in this column to open the **Smart Card Scanner** window and read the card with a smart card reader.

-  **Enable** -- the unit's on/off switch.

Click <cmd text="Add"/> under the table to add a unit. In a unit row, the pencil button opens it for editing (<cmd text="Done"/> applies the changes, <cmd text="Cancel"/> discards them), and the bin button deletes it. At the bottom of the card of an existing type there is the <cmd text="Delete"/> button.

## Issuing and taking back assets

You issue equipment to a guest and take it back with the **Check out** and **Check in** commands in the **Assets** submenu of the [club map](./../map/_index.md), or on the **Assets** tab of the [user card](./../users/users/user-card.md). Gizmo records who issued and who took back each unit and when.
