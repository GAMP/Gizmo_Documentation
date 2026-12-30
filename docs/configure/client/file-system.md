---
title: File System
order: 3
---

**IMAGE: Settings -> Client -> File System page with the server-side file system, user storage, drives and deployment blocks**

In this section you set up the server-side file system, users' personal storage, and the virtual drives and file deployment options on hosts.

## File system on server side

-  **User storage path** -- the path to the directory on the server where users' personal files are stored. Empty means the default path `UserData`.

-  **User defaults path** -- the directory on the server with default copies of [personal user files](./../../tutorials/client-shell/personal-files.md): one file per personal file profile, named after the profile. The default is `DefaultUserFiles`. Do not leave the field empty: the default files will no longer be provided.

Relative paths are counted from the Gizmo Server folder. If **User storage path** is empty, the field shows the **System Default Path** placeholder.

## User personal storage

When this option is on, users get a personal storage drive on hosts. The storage is attached only if:

-  **Personal storage** is on in the user's [user group](./../../usage/gizmo-manager/users/user-groups/user-group-card.md);

-  the virtual file system driver is installed on the client PC.

Block fields:

-  **Drive letter** -- the letter of the storage drive, `U:` by default;

-  **Storage size [MB]** -- the storage size;

-  **Video**, **Music**, **Pictures**, **Documents**, **Desktop**, **Downloads**, **Saves** -- the user folders that are redirected to the personal storage.

## Drives

Here you set up the drives that are mounted on hosts. The table shows **Drive letter**, **Source path** and **Drive type**.

To add a drive, click <cmd text="Add drive"/> and choose the type. The type is chosen only when you create the drive. To edit a drive, use the pencil icon next to it; to delete it, use the trash icon.

Drive fields depend on the type:

-  **Network drive** -- **Source path**, **Mount point** (drive letter), **Use credentials** (when on -- **Username** and **Password**).

-  **Virtual disk** -- **Source path**, **Mount point** (drive letter), **Label**, **Size [MB]**, **Read only**, **Direct access**.

-  **Virtual folder** -- **Source path**, **Mount point** (the path to the folder on the client PC, not a letter), **Read only**, **Direct access**.

### Drive types

-  **Virtual disk** -- Gizmo's own mechanism: a folder is attached on the client PC as a regular Windows drive. With **Direct access**, the client reads the files from the source itself -- the source can be its local folder or a network share, and the client must have permissions for it (the virtual disk has no credential fields). Without direct access, Gizmo Server transfers the files -- the source must be reachable by the server (for example, its local folder). **Read only** prevents changing and deleting files in the source.

-  **Virtual folder** -- the same, but the source is attached as a folder on the client PC, not as a drive. The folder does not have to exist on the client; if it exists, it must be empty. The drive where the folder is created must exist.

-  **Network drive** -- a standard Windows network drive mapping. Clients always access the share directly; turn on **Use credentials** if needed.

**Which type to choose:**

<table header="row">
<colgroup><col width="349"/><col width="437"/></colgroup>
<tr>
<td>

Task

</td>
<td>

Type

</td>
</tr>
<tr>
<td>

Share a folder from the server with guests (for example, videos or images) as read-only

</td>
<td>

**Virtual disk** without direct access, with **Read only**. It does not create Windows shares and does not hit the 20-connection limit

</td>
</tr>
<tr>
<td>

Link a folder on the client to a shared folder on the server (for example, the downloads folder)

</td>
<td>

**Virtual folder** without **Read only**; the folder on the clients must be empty

</td>
</tr>
<tr>
<td>

Attach an existing share on a file server or NAS

</td>
<td>

**Network drive**, with credentials if needed, or **Virtual disk** with direct access (the client must have access to the share)

</td>
</tr>
</table>

<table header="row">
<colgroup><col width="90"/><col width="194"/><col width="251"/><col width="251"/></colgroup>
<tr>
<td>



</td>
<td>

Virtual drive or folder without direct access

</td>
<td>

Virtual drive or folder with direct access

</td>
<td>

Network drive

</td>
</tr>
<tr>
<td>

Pros

</td>
<td>

Simple setup, no shares needed

</td>
<td>

Faster: the client reads data directly

</td>
<td>

Faster: the client reads data directly

</td>
</tr>
<tr>
<td>

Cons

</td>
<td>

Slower: data goes through the server

</td>
<td>

You need to create shares and set permissions

</td>
<td>

You need to create shares and set permissions

</td>
</tr>
</table>

## Deployment

**Always keep % of target's partition disk space free when deploying profiles** -- the share of the host partition that Gizmo keeps free when it deploys files. You choose from 0, 5, 10, 15, 20, 25 or 30 %, the default is 0.

-  **0 %** -- no cleanup at all. If a profile does not fit on the disk, the deployment stops with an error.

-  **More than 0 %** -- if a profile does not fit, Gizmo first deletes the least used deployments from this partition (except profiles with the **Ignore Cleanup** flag); if space is still short, the operation stops. Then Gizmo tries to free the set percentage of the partition. If that fails, it only writes an error to the log and the deployment goes on.

For details, see [Deployment -- how it works and FAQ](./../../articles/deployment-faq.md#how-gizmo-frees-up-space-before-deployment).
