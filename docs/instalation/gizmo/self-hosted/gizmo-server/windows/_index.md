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

1. Open the **ConfigurationTool** app from the desktop shortcut or at `C:\Program Files\NETProjects\Gizmo Server\tools\configuration`.
2. Go to <cmd text="Configuration wizard" /> -> <cmd text="Next" />.
3. Check the database settings. If you installed the database by following the instructions, you don't need to change the defaults.
4. Enter the login and password of your account on the Gizmo website.

Each wizard step is described in detail in [Gizmo Server setup wizard](./setup-wizard.md).

> [!NOTE]
>
> You can also link the server to your Gizmo account in Gizmo Manager: **Settings -> Organization -> Subscription**. See [Subscription](./../../../../../configure/organization/subscription.md).

## Step 4. Install the service

In ConfigurationTool, in the **Manage Gizmo Service** section, install the service and start it. This way the server runs in the background and starts together with Windows. Server run modes are described in [Run Modes](./../../../../../usage/gizmo-server/run-modes.md).

## What's next

Once the server is running, set up the club in Gizmo Manager. The general order of steps is given in [Quick install](./../../../../quick-install.md).
