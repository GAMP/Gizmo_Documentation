---
title: Configuration Tool
order: 2
searchPhrases:
  - ConfigurationTool
  - Gizmo Server Configuration Wizard
  - Manage Gizmo Service
  - Reset operator password
  - Database cleaner
---

**ConfigurationTool** is a Windows app for maintaining Gizmo Server. It connects the server to the database, installs and starts the Windows service, makes and restores database backups, and helps in emergencies: when the administrator forgot the password or lost permissions. The tool works with the server configuration file and the database directly, so the server itself does not need to be running.

ConfigurationTool is installed together with Gizmo Server on Windows. On Linux and in Docker it is not available: there, the database connection is set in `service.json` or in environment variables, see [Connecting Gizmo Server to a database](./../../instalation/gizmo/self-hosted/databases/_index.md).

## How to open it

On the server PC, open the **Gizmo Server Configuration Wizard** shortcut on the desktop. The installer creates it together with the **Gizmo Server** shortcut. The app itself is in `C:\Program Files\NETProjects\Gizmo Server\tools\configuration`.

> [!WARNING]
>
> Open the tool with the shortcut. ConfigurationTool looks for `service.json` and `GizmoService.exe` in its working folder, and the shortcut sets it to the server folder. If you run `ConfigurationTool.exe` directly from the `tools\configuration` folder, the tools can report **Configuration file not found**.

The interface language follows the Windows regional settings. The house icon in the top left corner of the window returns you to the main menu.

**IMAGE: ConfigurationTool main menu with the list of tools**

## Main menu

-  **Configuration wizard** -- connects the server to the database and to your Gizmo account and, at the last step, installs the Windows service. See [Gizmo Server setup wizard](./../../instalation/gizmo/self-hosted/gizmo-server/windows/setup-wizard.md).

-  **Manage Gizmo Service** -- installs, starts, stops and removes the Gizmo Server Windows service.

-  **Database cleaner** -- deletes financial data, products, users, hosts, operators and the log from the database.

-  **Reset operator password** -- sets the `admin` password for the selected operator; change it right away.

-  **Reset operator permissions** -- gives the selected operator all permissions.

-  **Backup database** -- makes a backup archive of the database and the server settings.

-  **Restore database** -- restores the database from a backup.

-  **User cleaner** -- permanently deletes users that were already deleted in Gizmo Manager.

All tools except the configuration wizard and restoring the database take the database connection from `service.json`. If the file does not exist yet, run **Configuration wizard** first.

## Manage Gizmo Service

The page installs Gizmo Server as a Windows service. How the service differs from console mode -- see [Run Modes](./run-modes.md).

**IMAGE: the Manage Gizmo Service page with the service fields, the mode switch and the Install, Uninstall, START and Stop buttons**

### Fields

-  **Service Name** -- `GizmoService`. Cannot be changed.

-  **Display Name** -- the name in the Windows service list: `Gizmo Service`. Cannot be changed.

-  **Description** -- the service description. Cannot be changed.

-  **Path to executable** -- the path the service is registered with: `GizmoService.exe` in the working folder of the tool. When the tool is opened with the shortcut, this is the server folder; if it is started another way, the path is wrong.

-  **Startup type** -- how Windows starts the service. **Automatic** by default: the service starts with Windows, with a delay after system startup. Use **Automatic** or **Manual**. Can be changed only before the service is installed.

-  **Service Status** -- the current state of the service, for example **Running** or **Stopped**.

-  **Simple mode** / **Advanced mode** -- which Windows account the service runs as:
   -  **Simple mode** -- ConfigurationTool creates a hidden local administrator account `GizmoService` with a random password and runs the service as it. If the database uses Windows authentication, the tool also creates a database login for this account.
   -  **Advanced mode** -- the service runs as the account you specify in **Username** and **Password**. Usually this is the account you use to sign in to Windows. The tool checks the login and password before installing; an account without a password does not work.

### Actions

-  <cmd text="Install"/> -- installs the service. Available while the service is not installed.

-  <cmd text="Uninstall"/> -- removes the service. Available only when the service is stopped.

-  <cmd text="START"/> and <cmd text="Stop"/> -- start and stop the service.

> [!TIP]
>
> If the service cannot be installed or started in **Simple mode**, for example Windows asks for credentials, switch to **Advanced mode** and enter the login and password of your Windows account. If your Windows account has no password, create one.

To restart the server, stop the service and start it again. Before a restart during club hours, read [How to restart the Gizmo server](./../../tutorials/operations/server-restart.md).

## Database cleaner

Clears the database, for example to start working with a clean database after testing.

**IMAGE: the Database cleaner page with the target database and the cleanup options**

1. In **TARGET DATABASE**, check the database name. The list shows the databases on the database server; the one from `service.json` is selected.
2. Select what to delete:
   -  **DELETE FINANCIAL DATA** -- invoices, payments, deposits, points and orders, as well as registers, shifts, stocks and stock levels, reservations, and the history of sessions and achievements. After the cleanup, set up the registers, their Companion and the stocks again;
   -  **DELETE USERS** -- users and guests with all related data: statistics, ratings and so on;
   -  **DELETE HOSTS** -- hosts and all related data;
   -  **DELETE OPERATORS** -- all operators; the default administrator account is created again: username `Admin`, password `admin` (change it right away), all permissions, linked to the first branch. The host group of all hosts is reset, and the recipients of scheduled reports are deleted. Set the host groups again after the cleanup: without them guests cannot log in;
   -  **DELETE PRODUCTS** -- products and all related settings;
   -  **DELETE LOG** -- all log records.
3. Click <cmd text="START"/> and confirm.

Users, hosts, operators and products can be selected only together with **DELETE FINANCIAL DATA**. The log can be deleted on its own.

> [!CAUTION]
>
> Deleted data cannot be recovered without a backup. Make a backup with **Backup database** before cleaning up.

## Reset operator password

Use it when no one can sign in to Gizmo Manager, for example the only administrator forgot the password.

1. Select the operator in **Select Operator**.
2. Click <cmd text="Continue"/>. The tool shows the message **The new password for ... is: admin**.
3. Sign in to Gizmo Manager with the `admin` password and change it right away.

If the operator was blocked or deleted, the tool also unblocks and restores the account.

The <cmd text="Exit"/> button closes ConfigurationTool.

## Reset operator permissions

Use it when an operator lost access to settings because of a wrong permission setup. Select the operator in **Select Operator** and click <cmd text="Continue"/>. The tool removes the permission set from the operator and gives the operator all permissions directly. The <cmd text="Exit"/> button closes ConfigurationTool.

## Backup database

Makes a backup archive `BACKUP_<date>_MANUAL.GBK.ZIP`. Besides the database, the archive contains `service.json`, the templates and the options files of the server.

1. Check the file path in **Select Backup**. By default, the archive is saved to the `Data\Backup` subfolder of the server folder; you can select another folder and file name.
2. Click <cmd text="Continue"/> and wait for the **Backup complete successfully!** message.
3. Leave **Open backup folder** on to open the folder with the archive when you click <cmd text="Exit"/>. The <cmd text="Exit"/> button closes ConfigurationTool.

The backup has the same limitations as the built-in one: Microsoft SQL Server writes the copy to its own disk, so it must be on the same PC; for PostgreSQL, the tool calls `pg_dump`. See [Backup](./../../configure/server/backup.md).

## Restore database

Restores the database from a Gizmo archive (`.ZIP`), a Microsoft SQL Server backup (`.BAK`) or a PostgreSQL dump (`.DUMP`).

1. Stop the Gizmo service in **Manage Gizmo Service**.
2. In **Select Backup**, select the backup file and click <cmd text="Continue"/>.
3. Check the database settings: **Database Type**, **Database Hostname**, **Database Port**, **Database Name**, **Authentication Type**, **Database Username** and **Database Password**. Click <cmd text="Continue"/>.
4. If a database with this name already exists, the tool asks whether to overwrite it.
5. Wait for the **Restore complete successfully!** message and click <cmd text="Exit"/> -- ConfigurationTool closes. Open the tool again and start the service in **Manage Gizmo Service**.

After the restore, the tool writes the connection to the restored database to `service.json` and copies the templates from the archive to the server folder. When you restore from a Gizmo archive (`.ZIP`), `service.json` is replaced with the file from the archive, including the `Service` -> `Network` section (TCP address and port); only the database connection is taken from the settings you entered. Check these settings if you move the server to a PC with a different network setup. The options files from the archive are not restored. When you restore from `.BAK` or `.DUMP`, only the database connection in the existing `service.json` changes. The server will work with the restored database after it starts.

How to move the server to another PC with a backup -- see [How to move Gizmo to another server](./../../tutorials/operations/server-migration.md).

## User cleaner

Users deleted in Gizmo Manager stay in the database. **User cleaner** deletes them permanently, together with their invoices, payments, deposits, orders, reservations and sessions. It does not touch active users. Reports for past periods will change, so make a backup first.

1. In **TARGET DATABASE**, check the database name.
2. Select **PERMANENT DELETION OF DELETED USERS**.
3. Click <cmd text="START"/> and confirm.
