---
title: How to move Gizmo to another server
order: 1.9
---

You need to move Gizmo when you replace the server PC, reinstall the system or move to a VPS. All club data -- users, balances, tariffs, sales history and settings -- is stored in the database, and guests' game saves are stored in the personal files folder on the server. Some of the uploaded pictures, the sounds and documents, as well as your own skins and plugins, are stored in the folders of Gizmo Server itself. Move all of this (step 1), and the club continues working from where it left off.

> [!TIP]
>
> Move the server outside business hours: until the new server is running, client PCs and Gizmo Manager will not work.

## Step 1. Save the data from the old server

1. In Gizmo Manager, open **Settings -> Client -> File System** and write down the paths from the **User storage path** (guests' personal files) and **User defaults path** (default files) fields. If the first field is empty, the personal files are in the `UserData` folder. Relative paths are counted from the Gizmo Server folder. For details, see [File System](./../../configure/client/file-system.md).
2. Stop the old Gizmo Server. After this, Gizmo Manager no longer opens.
3. Make a fresh database backup with the DBMS tools, as described in [Backup](./../../configure/server/backup.md). Take the latest automatic copy only if the club has not been open since it was made: it does not contain later sales, top-ups and guests' time. The automatic copy is a Gizmo archive `BACKUP_<date>.GBK.ZIP` with the database, the server configuration file and the templates. The built-in backup works if the DBMS (MS SQL or PostgreSQL) is installed on the same PC as the server, and does not work in Docker.
4. Copy both folders from item 1.
5. From the Gizmo Server folder, copy the `files`, `newsimages` and `skinprofiles` folders. They hold the pictures of achievements, challenges, levels and news, the shell logos and backgrounds, the Action Center sounds and the documents of stock operations: these are not in the database.
6. If you installed your own skins, plugins, scripts or templates, copy them too: they are in the same place, in the `skins`, `plugins`, `batch` and `templates` folders, and plugin data is in the `plugins-data` folder. If a skin profile has a **Screensaver folder on the server**, copy that folder as well.
7. Move the database copy and the folders to the new server or to external storage.

## Step 2. Prepare the new server

1. Check that the new PC meets the [system requirements](./../../about/overview/gizmo-server.md).
2. Install the DBMS -- the same one as on the old server: Microsoft SQL Server or PostgreSQL. For details, see [Databases](./../../instalation/gizmo/self-hosted/databases/_index.md).
3. Install Gizmo Server -- see [Gizmo Server & Gizmo Manager](./../../instalation/gizmo/_index.md).

## Step 3. Restore the database

On Windows, the easiest way is ConfigurationTool:

1. Open the **Gizmo Server Configuration Wizard** shortcut on the desktop.
2. Choose **Restore database** and select the backup file. The tool accepts a Gizmo archive (`.ZIP`), a Microsoft SQL Server backup (`.BAK`) and a PostgreSQL dump (`.DUMP`).
3. After the restore, the tool writes the connection to the restored database to `service.json` itself.

When you restore from a Gizmo archive (`.ZIP`), `service.json` is replaced with the file from the archive, including the `Service` -> `Network` section (TCP address and port). If the new PC has a different network setup, check these settings. For the full procedure, see the "Restore database" section in [Configuration Tool](./../../usage/gizmo-server/configuration-tool.md).

You can also restore a `.BAK` or `.DUMP` copy with the DBMS tools -- see the "Manual backup and restore" section in [Backup](./../../configure/server/backup.md). Then run the setup wizard in ConfigurationTool and, on the **Database Settings** page, clear the **Create New Database** checkbox and select the restored database from the list. For details, see [Gizmo Server setup wizard](./../../instalation/gizmo/self-hosted/gizmo-server/windows/setup-wizard.md).

## Step 4. Bring back the files

1. Copy the folders with the personal files and the default files to the new server. Put the `files`, `newsimages` and `skinprofiles` folders into the new Gizmo Server folder under the same names, and your own skins, plugins, scripts and templates into the same folders inside it.
2. Start Gizmo Server, open Gizmo Manager and, in **Settings -> Client -> File System**, check that **User storage path** and **User defaults path** point to the folders you moved. If you copied the default `UserData` folder into the Gizmo Server folder, the first field can stay empty.

## Step 5. Check the subscription

Open **Settings -> Organization -> Subscription** and make sure the subscription is valid. The subscription is picked up right away -- you do not need to move it separately. If the licenses are still tied to the old server, reset the binding in the License Manager on the Gizmo website -- see the "Moving and distributing licenses" section in [Subscription](./../../configure/organization/subscription.md). If that does not help, [contact support](./../../about/support.md). For details, see [Subscription](./../../configure/organization/subscription.md).

## Step 6. Reconnect clients and Companion

The easiest way is to give the new server the old IP address: then you do not have to change it on the client PCs, in Companion and on the router. If the IP address or the host name is different:

1. Check **Settings -> Server -> Network** -- the server's host name and addresses. For details, see [Network](./../../configure/server/network.md).
2. On the point-of-sale PCs, enter the new server address in the Companion settings -- see step 3 of [How to connect Companion and set up a register](./../sales/register/companion-and-register.md).
3. Enter the new address on the client PCs: they remember the old one, even if they found the server automatically, and do not look for the new one. Enter maintenance mode on the PC -- see step 3 of [How to minimize, disable or remove the shell](./../client-shell/remove-shell.md) -- change the address in the **Server connection** block and click **Save connection**.
4. Check that the client PCs have connected: on the **Map**, the gaming stations must be online. If a PC does not connect, go through the checklist in [Client PC connection issues](./../client-shell/client-connection-troubleshooting.md).
5. If you forwarded ports on the router (for online payments or remote access), point them to the new server -- see [Port forwarding -- what it is and why you need it](./../../articles/port-forwarding.md).

## Result

Gizmo runs on the new server with the same data: users, balances, settings and game saves are all in place.

Do not delete the old server until you are sure everything works: if there are problems, you can go back to it.
