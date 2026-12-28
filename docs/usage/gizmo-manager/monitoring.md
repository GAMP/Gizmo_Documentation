---
title: Monitoring
order: 3.5
---

The section shows screenshots of client PCs, so the operator can see what is happening on several gaming stations at once and spot unwanted actions by guests.

The section opens from <cmd text="Monitoring"/> in the left menu. It is visible to operators with the **Monitoring -> Access** permission -- see [Permission card](./../../configure/operators-and-permissions/permissions/permission-card.md).

## Tabs

The tabs at the top of the page split the PCs by host layout groups: **All** shows all PCs, and there is one tab for each layout group. The settings below apply to the PCs of the selected tab.

## Settings

-  **Monitoring** -- which PCs to watch, that is, which PCs get their screenshots refreshed automatically:
   -  **None** -- automatic refresh is off (default);
   -  **All** -- all PCs of the tab are watched;
   -  **Custom** -- shown when only some PCs are watched.

   You can also turn watching on or off for a single PC with the switch on its tile.

-  **Quality** -- screenshot quality: **Low**, **Medium** (default) or **High**. The higher it is, the sharper the image, but the higher the network load.

-  **Channel** -- how often the screenshots are refreshed: **Low** -- every 3 seconds, **Medium** -- every 1.5 seconds (default), **High** -- every second.

## Buttons

-  **Refresh** -- refreshes the screenshots of all PCs on the tab once, whether they are watched or not.

-  **Hide unmonitored** -- hides the PCs that are not watched (their switch is off). After you click it, the button changes to **Show unmonitored**, which shows them again.

-  **Zoom In** / **Zoom Out** -- make the screenshot tiles larger or smaller. **Reset** -- returns to the smallest tiles, with the maximum number of tiles in a row.

The tiles are always sorted by host number, and the number is shown on each tile.

## Buttons on a PC tile

-  **Screenshot** -- downloads the latest screenshot of the PC as a `Screenshot.jpg` file. Requires the **Management -> Remote control view** permission.
-  **Remote Control** -- opens [remote access](./map/remote-access.md) to the PC in view mode. Requires the **Management -> Remote control** permission.

If you need not only to look at a PC's screen but also to do something on it, connect to it with remote access -- see [Remote access](./map/remote-access.md).
