---
title: PUF card
order: 1
---

The card opens when you create a new personal user file (PUF) or edit an existing one. Personal files save the specified folders from the client PC to the server and restore them when the app is launched or when the user logs in on any PC in the club. They are useful for keeping game saves and syncing them between gaming stations and branches.

## Paths

-  **Name** -- the PUF name in Gizmo Manager.

-  **Caption** -- the PUF name users see in the shell.

-  **Source** -- the path to the folder on the client PC that this PUF saves.

-  **Compression Level** -- **Store**, **Low**, **Medium** or **High**. The higher the compression level, the slower the copying and deployment, but the less space the PUF takes on the server. **Store** means the PUF is not compressed. Default: **Store**.

-  **Activation** -- when the PUF is copied to the client PC (copying from the client PC to the server happens when the user logs out, if **Storeable** is on). Default: **On launch**.

   -  **On launch** -- the PUF is copied to the PC when the game it is attached to is launched.

   -  **On login** -- the PUF is copied to the PC when the user logs in to their account. This can noticeably slow down login if the user has many PUFs.

-  **Quota** -- how much space in MB this PUF's save can take for each user. If the compressed size exceeds the quota, the save is not written. 0 (default) means no limit.

-  Additional options (all off by default):

   -  **Accessible** -- whether the PUF is shown to the user in the shell as an option they can select. Even if this is off, the PUF keeps working -- the user just does not see it in the launch options.

   -  **Registry** -- whether the PUF is a registry entry. If this is on, enter the path to the registry entry in the **Source** field.

   -  **Cleanup** -- if this is on, before restoring the user's files Gizmo deletes the files in the destination directory that match **Inclusions & Exclusions** (for the registry, the whole key). Subfolders are cleaned only if **Include Sub-Directories** is on.

   -  **Storeable** -- when the user logs out, Gizmo Client saves the PUF contents to the server. If this is off, the PUF is not saved on logout. Files are not saved for guest accounts.

   -  **Include Sub-Directories** -- whether to save subfolders and files inside the source folder.

## Inclusions & Exclusions

-  **Include files** -- only the files listed here are backed up. Wildcards are supported; separate files with ";".

-  **Include directories** -- only the folders listed here are backed up; separate folders with ";". The list is matched against the folders located directly in the source folder. When **Include Sub-Directories** is on, a matching folder is saved with everything inside it, at any depth. Files located directly in the source folder are not affected by this list. Folders inside an included folder cannot be selected here: for example, with `Saves;Slot1`, everything under `Saves` is saved. To leave some of them out, use **Exclude directories**.

-  **Exclude files** -- the files listed here are excluded from the backup. Wildcards are supported; separate files with ";".

-  **Exclude directories** -- the same as excluded files, but for directories. The excluded folders are left out at any depth, including inside included folders. **Include files** and **Exclude files** also apply at every level.

## Actions

-  **Delete** -- at the bottom of the card; deletes the PUF.
