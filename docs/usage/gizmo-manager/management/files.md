---
title: Files
order: 2
---

The tab transfers files between the operator's machine and the club's client hosts.

Use this tab to spread files across the hosts without walking around the room: put saves, configs or installers on the gaming stations and take something back.

The left column with the host list and host actions is the same on all tabs of the section and is described in [Management](./_index.md). The tab requires the **Manage files** permission.

## Two panes

The work area is split into two file manager panes.

-  **This device** -- the files of the machine where Gizmo Manager is open.

   > [!IMPORTANT]
   >
   > The files of this machine are available only if [Gizmo Companion](./../../gizmo-companion/_index.md) is installed and running on it (Gizmo Manager connects to it at `https://localhost:8000`). Without Companion, **This device** is unavailable and you can't copy files between this PC and the hosts.

-  The host pane -- the files of a host. In its header, the **Host** filter selects one of the hosts checked in the left column. Until a host is selected, the pane shows "No host selected".

Between the panes are two arrows: the right one sends the checked files to the host, the left one takes them from the host.

> [!NOTE]
>
> If Gizmo Manager is opened over HTTP, the tab shows the message "File copying is not available when the manager is opened over HTTP. Open the manager over HTTPS." Open the Manager over HTTPS to copy files.

## Pane layout

Both panes have the same elements.

-  **Drive** -- selects the drive.

-  **Navigation bar** -- the "back", "forward" and "up one level" arrows, the refresh icon and the field with the current path. The pencil icon to the right of the field lets you type the path manually.

-  **Search in:** -- searches the contents of the open folder.

-  **File list** -- the **Name**, **Type**, **Size** and **Modified date** columns. The checkbox in the header checks the whole folder content at once.

-  **Counter** -- the line under the list, shows how many files and folders the folder contains, for example "12 files, 3 folders".

The pane header has the counter of checked items, the new folder icon, the <cmd text="..."/> icon with more actions and the transfer button: <cmd text="Upload"/> in the **This device** pane sends the checked files to the host, <cmd text="Download"/> in the host pane takes them from the host. Files with the same names are overwritten without confirmation.

## Commands

The <cmd text="..."/> menu in the pane header and the right-click context menu contain:

-  **Execute** -- runs the selected file on the host. Only in the host pane.

-  **Rename** -- renames the selected file or folder.

-  **New folder** -- creates a folder in the open folder.

-  **Copy** -- copies the checked files to the folder open in the other pane. Files with the same names are overwritten without confirmation.

-  **Copy path** -- copies the path of the selected file or folder to the clipboard.

-  **Refresh** -- reloads the folder content.

-  **Delete** -- deletes the checked files and folders, after a confirmation.

The **Mass actions** group applies a command to all hosts checked in the left column at once, in the folder open in the host pane:

-  in the **This device** pane -- **Copy**: copies the checked files to all checked hosts. Files with the same names on them are overwritten without confirmation;

-  in the host pane -- **Execute**, **Rename**, **New folder** and **Delete**. Before a mass delete, Gizmo asks you to confirm the deletion on N selected hosts.

## Transfer log

The bottom part of the tab. It is split into tabs by operation state, with the count next to each name:

-  **Active** -- operations in progress right now;

-  **Queued** -- operations waiting for their turn;

-  **Succeeded** -- completed operations;

-  **Failed** -- operations that did not go through;

-  **All** -- all operations.

On the **Active** and **Queued** tabs, the button on the right is <cmd text="Cancel All"/> -- it stops all current and queued operations. On the other tabs, the button is <cmd text="Clear"/> -- it clears the finished operations from the log.

The log columns:

-  **Action** -- what is being done: copying, deleting, renaming, creating a folder, running a file and so on.

-  **Source** -- where the file comes from.

-  **Destination** -- where the file goes.

-  **Progress** -- the transfer progress. Only on the **Active** tab.

-  **Status** -- how the operation ended. Only on the **All** tab.

-  **Date** -- when the operation was completed or, until it is completed, when it was queued.

-  **Error** -- why the operation failed. On the **Failed** and **All** tabs.
