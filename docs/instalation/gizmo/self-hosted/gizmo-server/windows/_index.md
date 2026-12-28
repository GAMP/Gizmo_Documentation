---
title: Windows
order: 0.8
---

On Windows, Gizmo Server is installed with a regular installer. After that, the setup wizard connects it to the database and to your account on the Gizmo website. Before you install, make sure the PC meets the system requirements.

## System requirements

- **CPU** -- Intel Core i3 8th generation or better.
- **Memory** -- 16 GB DDR4.
- **Disk** -- 40 GB NVMe SSD.

## Step 1. Install a database

Gizmo Server works with a database. For a local installation on Windows, we recommend Microsoft SQL Server Express -- see [Microsoft SQL on Windows](./../../databases/microsoft-sql/windows.md). You can also use [PostgreSQL](./../../databases/postgresql/windows.md) or a database on a separate server.

## Step 2. Download and run the installer

You can download the latest version of the installer [from this link](https://gizmopowered.net/downloads/v3/latest/GizmoServiceSetup.exe).

Run the installer and go through all the steps by clicking <cmd text="Next" />. We recommend **not changing** the default installation path.

## Step 3. Run the setup wizard

After installation, these shortcuts appear on the desktop:

- **Gizmo Server Configuration Wizard** -- the ConfigurationTool app with the setup wizard;
- **Gizmo Server** -- starts the server in console mode. Do not run it at the same time as the Gizmo service;
- **Web Manager** -- opens Gizmo Manager in the browser at [https://gizmo.local/apps/manager/](https://gizmo.local/apps/manager/).

1. Open **ConfigurationTool** only with the **Gizmo Server Configuration Wizard** desktop shortcut -- the app depends on the working folder set in the shortcut.
2. Go to <cmd text="Configuration wizard" /> and click <cmd text="Next" /> on the welcome page.
3. On the **Database Settings** page, check the database connection. If you installed Microsoft SQL Server Express on this PC by following the instructions, you don't need to change the defaults. For PostgreSQL, select the **POSTGRE** type and enter the host, port `5432`, the user and the password.
4. On the **Subscription Settings** page, enter the login and password of your account on the Gizmo website. This step is required: the wizard checks the sign-in online, so the PC needs internet access.
5. On the next page, click <cmd text="Next" /> to apply the settings.
6. On the last page, install the Gizmo service and start it.

Each wizard step is described in detail in [Gizmo Server setup wizard](./setup-wizard.md).

> [!NOTE]
>
> You can change the account login and password later in Gizmo Manager: **Settings -> Organization -> Subscription**. See [Subscription](./../../../../../configure/organization/subscription.md).

## Step 4. Check the service

On the last wizard step, Gizmo Server is installed as the **GizmoService** Windows service (display name **Gizmo Service**) with the **Automatic (Delayed Start)** startup type. This way the server runs in the background and starts together with Windows. If you need to reinstall, start or stop the service later, use the **Manage Gizmo Service** section of ConfigurationTool. Server run modes are described in [Run Modes](./../../../../../usage/gizmo-server/run-modes.md).

> [!IMPORTANT]
>
> Gizmo Server does not start if Gizmo Client is running on the same PC.

By default, the server works over HTTPS with a self-signed certificate, so the browser shows a security warning when you open Gizmo Manager. How to install your own certificate -- see the [How to install an SSL certificate on the server](./../../../../../tutorials/client-shell/ssl-certificate.md) guide.

## What's next

Once the server is running, set up the club in Gizmo Manager. The general order of steps is given in [Quick install](./../../../../quick-install.md).
