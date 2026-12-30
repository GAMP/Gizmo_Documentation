---
title: Backup
order: 6
---

**IMAGE: the Settings -> Server -> Backup page with the Enable backup switch and the Maximum backup files to keep, Recurrence and Storage fields**

A **backup** is a copy of your Gizmo Server database. You need it to move the database to another server or to restore it.

This section sets up automatic backups of the Gizmo Server database:

-  turning backups on and off;

-  the maximum backup files to keep;

-  recurrence -- the time when backups are created;

-  storage -- the path where backups are saved.

> [!IMPORTANT]
>
> The built-in backup has limitations:
>
> - it does not work when Gizmo Server runs in **Docker** -- use the database tools instead;
> - it is designed for Gizmo Server on **Windows** with the database on the **same PC**: Microsoft SQL Server writes the copy to the disk of the database server, and for PostgreSQL Gizmo calls the `pg_dump` utility, which must be in `PATH` and able to connect to the local database without asking for a password (for example, through a `pgpass` file).
>
> If the database is on another server or Gizmo Server runs in Docker, make backups with the database tools -- see [Manual backup and restore](#manual-backup-and-restore).
>
> Besides the database, the backup archive (`BACKUP_<date>.GBK.ZIP`) also contains the server configuration file and the templates. It does not contain guests' personal files, the pictures of achievements, challenges, levels and news, the shell logos and backgrounds, the sounds and the documents of stock operations. For the folders to copy separately, see step 1 of [How to move Gizmo to another server](./../../tutorials/operations/server-migration.md).

## Enable backup

Backups are off by default. To turn them on, click the switch -- more options become available. When you turn the switch off, these options become inactive.

## Maximum backup files to keep

**Maximum backup files to keep** is a whole number from 1 to 100 that sets how many backups are kept at the same time. The default is 10.

For example, if a backup is created every day and the limit is 10, Gizmo Server deletes the oldest backup after the eleventh one is created. This way the server always keeps only the 10 latest copies of the database. Extra copies are deleted after each successful backup. Only `*.GBK.ZIP` files with the date in the name, created by Gizmo, are counted -- other files in the folder are not touched.

## Recurrence

**Recurrence** is the backup schedule: the backup is created every day at the set time. The default is 0:00 (midnight).

## Storage

**Storage** is the path in the file system where backups are saved.

Enter the full path to the folder, and keep in mind that paths are written differently in different operating systems.

> [!WARNING]
> 
> Make sure that the operating system user Gizmo Server runs as has read and write permissions for this folder.

### Default paths

<table header="row">
<colgroup><col width="262"/><col width="262"/><col width="262"/></colgroup>
<tr>
<td>

Gizmo Server

installation type

</td>
<td colspan="2">

Default backup path

</td>
</tr>
<tr>
<td>

Windows

</td>
<td colspan="2">

`C:\Program Files\NETProjects\Gizmo Server\data\Backup`

</td>
</tr>
<tr>
<td>

Linux

</td>
<td colspan="2">

`data/Backup` in the server installation folder, for example `/opt/gizmo-service/data/Backup`

</td>
</tr>
<tr>
<td>

Docker

</td>
<td colspan="2">

`/app/mount/data/Backup` (the built-in backup is not supported in Docker)

</td>
</tr>
</table>

## Manual backup and restore

Besides automatic backups, you can back up and restore the database manually, with the database's own tools. You need this, for example, before an update or when you [move Gizmo to another server](./../../tutorials/operations/server-migration.md).

> [!WARNING]
>
> Stop Gizmo Server before you restore the database -- see [How to restart the Gizmo server](./../../tutorials/operations/server-restart.md).

<tabs>

<tab name="Microsoft SQL Server">

**With ConfigurationTool** -- if Microsoft SQL Server is installed on the same PC as Gizmo Server:

1. Open **ConfigurationTool** with the **Gizmo Server Configuration Wizard** shortcut on the desktop.
2. Click **Backup database** to create a backup, or **Restore database** to restore the database from a backup.

**With SQL Server Management Studio** -- if the database is on another server or you need more control.

Use [SQL Server Management Studio](https://learn.microsoft.com/en-us/sql/ssms/download-sql-server-management-studio-ssms) (SSMS).

**Create a backup**

1. Start SSMS and connect to the SQL Server instance that runs the Gizmo database.
2. Expand **Databases**, right-click the Gizmo database and choose **Tasks -> Back Up...**.
3. Check the destination folder and click **OK**.

**Restore from a backup**

1. In SSMS, right-click **Databases** and choose **Restore Database...**.
2. Choose **Device**, select the backup file and click **OK**.

</tab>

<tab name="PostgreSQL">

Use the `pg_dump` and `pg_restore` utilities that come with PostgreSQL. If the database is on the same PC as Gizmo Server and these utilities are available on it, **ConfigurationTool** also works -- with the same buttons as for Microsoft SQL Server.

**Create a backup**

```
pg_dump -U <user> -F c -f gizmo.backup <database name>
```

**Restore from a backup**

```
pg_restore -U <user> -d <database name> --clean gizmo.backup
```

For details, see the [PostgreSQL documentation](https://www.postgresql.org/docs/current/backup-dump.html).

</tab>

</tabs>

> [!TIP]
>
> For regular backups you can also use third-party tools, such as [SQLBackupAndFTP](https://sqlbackupandftp.com/): it backs up MS SQL and PostgreSQL databases on a schedule and sends the copies to the cloud. To learn how to keep backups off the server, see [Cloud backup](./../../tutorials/operations/cloud-backup.md).
