---
title: Gizmo Server setup wizard
order: 0.9
properties: []
---

The setup wizard connects the installed Gizmo Server to the database and to your account on the Gizmo website. You run it once after installing the server -- and again when you move the server to another PC.

Before you run the wizard, install the database system -- see [Databases](./../../databases/_index.md).

## How to run the wizard

1. Open the **ConfigurationTool** app only with the **Gizmo Server Configuration Wizard** desktop shortcut -- the app depends on the working folder set in the shortcut, so do not run it directly from the installation folder.
2. Click <cmd text="Configuration wizard" />.
3. On the welcome page, click <cmd text="Next" />.

The wizard has these steps: welcome page -> **Database Settings** -> **Subscription Settings** -> applying the settings -> installing the service.

**IMAGE: ConfigurationTool main menu with the Configuration wizard button**

## Step 1. Database settings

On the **Database Settings** page, you set the connection to the database system and the name of the Gizmo database.

- **Microsoft SQL Server Express on this PC** -- if you are installing Gizmo for the first time and installed SQL Server Express by the instructions, you don't need to change the default settings -- click <cmd text="Next" />.
- **PostgreSQL** -- in **Database Type**, select **POSTGRE**, then enter the **Database Hostname**, **Database Port** `5432`, **Database Username** and **Database Password**, and click <cmd text="Next" />.

> [!IMPORTANT]
>
> Do not create the database manually: Gizmo creates it itself. If you are moving the server from another PC and have already restored the database from a backup, clear the **Create New Database** checkbox and select that database from the list -- Gizmo will then keep working with the existing data. See the [How to move Gizmo to another server](./../../../../../tutorials/operations/server-migration.md) guide.

## Step 2. Subscription settings

On the **Subscription Settings** page, enter the login and password you used to sign up on the [Gizmo website](https://gizmopowered.net/) and click <cmd text="Next" />. The server activates the subscription with this account. If you don't have an account yet, sign up on the website.

This step is required -- the wizard does not let you continue without an account. The wizard checks the sign-in online, so the PC needs internet access. The login and the password must be no longer than 25 characters each.

Once the server is set up, you can change the login and password in Gizmo Manager -- see the [Subscription](./../../../../../configure/organization/subscription.md) article.

## Step 3. Apply the settings

The wizard shows that all settings are ready. Click <cmd text="Next" /> to apply them and go on to installing the service.

## Step 4. Install the service

On the last wizard step, install Gizmo Server as a Windows service and start it: click <cmd text="Install" />, then <cmd text="START" />. The service is named **GizmoService** (display name **Gizmo Service**) and has the **Automatic (Delayed Start)** startup type. The server will then run in the background and start together with Windows.

Later, to reinstall, start or stop the service, use the **Manage Gizmo Service** section of the ConfigurationTool main menu.

**IMAGE: ConfigurationTool, Manage Gizmo Service page with the buttons to install and start the service**

> [!TIP]
>
> If **Simple mode** is selected, ConfigurationTool creates the **GizmoService** service account itself and runs the service under it. Select **Advanced mode** if you want to run the service under your own Windows account, or if the service account could not be created -- then enter the login and password of that account. If the Windows account has no password, create one.

How the service differs from console mode -- see the [Run Modes](./../../../../../usage/gizmo-server/run-modes.md) article.

## Other ConfigurationTool tools

Besides the setup wizard and service management, the ConfigurationTool main menu has tools for maintenance and emergencies:

- **Database cleaner** -- deletes data from the Gizmo database, for example to start working with a clean database after testing (see below).
- **Reset Operator Password** -- if the only administrator forgot the Gizmo Manager password and no one else can log in. After the reset, the password is `admin`; change it in Gizmo Manager right away.
- **Reset Operator Permissions** -- restores the operator's permissions to the defaults if the administrator lost access to the settings.
- **Backup database** and **Restore database** -- a manual copy of the database and restoring from it. They work only if the database (Microsoft SQL Server or PostgreSQL) is on the same PC as Gizmo Server; for PostgreSQL, this PC needs the `pg_dump` and `pg_restore` utilities. See the [Backup](./../../../../../configure/server/backup.md) article.
- **User cleaner** -- permanently erases users that were already deleted in Gizmo Manager, together with their invoices, payments and sessions. Reports for past periods will change, so make a backup first.

**Database cleanup**

**IMAGE: ConfigurationTool, Database cleaner page with the Target Database field and the cleanup options**

1. In the **Target Database** field, check the name of the database you want to clean up.
2. Select what to delete:
   - **Delete Financial Data** -- invoices, payments, deposits, points and orders, as well as registers, shifts, stocks and stock levels, reservations, and the history of sessions and achievements. After the cleanup, set up the registers, their Companion and the stocks again;
   - **Delete Products** -- products and all related settings;
   - **Delete Users** -- users and guests with all related data, including statistics;
   - **Delete Hosts** -- hosts (gaming stations) and all related data;
   - **Delete Operators** -- all operators; the default administrator account is created again: username `Admin`, password `admin` (change it right away). The host group of all hosts is reset, and the recipients of scheduled reports are deleted. Set the host groups again after the cleanup: without them guests cannot log in;
   - **Delete Log** -- all log records.
3. Click **Start**.

> [!CAUTION]
>
> Always make a backup before cleaning up the database -- see the [Backup](./../../../../../configure/server/backup.md) article. Deleted data cannot be recovered without a copy.

## What's next

The server is ready. Go on to setting up the club in Gizmo Manager -- step by step in the [Quick install](./../../../../quick-install.md) guide.
