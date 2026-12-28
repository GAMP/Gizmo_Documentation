---
title: Windows
order: 1
---

PostgreSQL 18 is installed with the interactive EDB installer.

1. Open the [PostgreSQL download page for Windows](https://www.postgresql.org/download/windows/) and download the EDB installer for version 18.
2. Run the installer and go through the steps, keeping the default values.
3. At the step where you set the password for the `postgres` superuser, enter a password and remember it.
4. Keep the default port -- `5432`.
5. Wait for the installation to finish. Additional components (such as StackBuilder) are not needed for Gizmo.

## Settings for Gizmo Server

- Database type `DbType` -- `5`.
- Login -- `postgres`, password -- the one you set in step 3.
- Port -- `5432`.

The connection string is in [Connecting Gizmo Server to a database](./../_index.md).

## Connecting from another PC

If Gizmo Server runs on another PC, allow it to connect to PostgreSQL.

1. Open `C:\Program Files\PostgreSQL\18\data\pg_hba.conf` in Notepad as administrator and add a line with the Gizmo Server IP address at the end:

   ```
   host    all    all    <Gizmo Server IP>/32    scram-sha-256
   ```

2. In `postgresql.conf` in the same folder, check that it says `listen_addresses = '*'`.
3. Restart the **postgresql-x64-18** service in the Windows Services console.
4. Open port `5432` for the Gizmo Server address, see [Ports](./../_index.md#ports).

## Selecting PostgreSQL in the setup wizard

When you run the [Gizmo Server setup wizard](./../../gizmo-server/windows/setup-wizard.md), on the **Database Settings** page select the **POSTGRE** database type and enter:

- **Database Hostname** -- `localhost` if PostgreSQL is on the same PC, otherwise the address of the database server;
- **Database Port** -- `5432`;
- **Database Username** -- `postgres`;
- **Database Password** -- the password you set in step 3.

By default, the wizard offers Microsoft SQL Server Express with Windows sign-in, so you must change these values.
