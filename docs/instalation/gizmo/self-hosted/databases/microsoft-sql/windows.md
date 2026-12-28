---
title: Windows
order: 1
---

Microsoft SQL Server Express is the recommended database for Gizmo Server on Windows. The Express edition is free. It has limits, but for most users they don't matter.

## Installation

1. Download the installer [from this link](https://go.microsoft.com/fwlink/p/?linkid=2216019&clcid=0x409&culture=en-us&country=us).
2. Open the installer and wait for it to initialize.
3. In the menu that opens, choose **Basic**, then click **Install**.
4. Wait for the installation to finish and close the app.

If Gizmo Server will be installed on the same PC, nothing else needs to be set up: the Gizmo Server setup wizard connects to the database automatically. Go on to [Gizmo Server on Windows](./../../gizmo-server/windows/_index.md).

## Connecting from another PC

If Gizmo Server runs on another PC, on Linux or in Docker, SQL Server Express must accept network connections. By default, it accepts only local connections and only with a Windows account.

1. Open **SQL Server Configuration Manager** -> **SQL Server Network Configuration** -> **Protocols for SQLEXPRESS** and enable **TCP/IP**.
2. In the **TCP/IP** properties, on the **IP Addresses** tab, in the **IPAll** section, clear the **TCP Dynamic Ports** field and set **TCP Port** to `1433`.
3. Enable SQL Server authentication and create a login for Gizmo -- for example, in SQL Server Management Studio: **Server Properties** -> **Security** -> **SQL Server and Windows Authentication mode**. Give the login the **dbcreator** server role (in the login properties, on the **Server Roles** page): Gizmo creates its database itself on the first start.
4. Restart the **SQL Server (SQLEXPRESS)** service.
5. Open port `1433` for the Gizmo Server address, see [Ports](./../_index.md#ports).

The connection string for this case is in [Connecting Gizmo Server to a database](./../_index.md).
