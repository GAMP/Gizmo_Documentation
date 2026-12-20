---
title: Debian
order: 2
---

Microsoft SQL Server 2025 Express is installed on Debian 12 by following Microsoft's instructions for Ubuntu, from the Ubuntu 24.04 repository. The Express edition is free. It has limits, but for most users they don't matter.

Run the installation as `root`. To switch to `root`:

```bash
sudo -i
```

If you didn't start as `root`, return to your user after the installation with `exit`.

## Step 1. Add the Microsoft repository

```bash
apt-get update
apt-get install -y curl gpg
curl -fsSL https://packages.microsoft.com/keys/microsoft.asc | gpg --batch --yes --dearmor -o /usr/share/keyrings/microsoft-prod.gpg
curl -fsSL https://packages.microsoft.com/config/ubuntu/24.04/mssql-server-2025.list | tee /etc/apt/sources.list.d/mssql-server-2025.list
```

## Step 2. Install SQL Server

```bash
apt-get update
apt-get install -y mssql-server
```

## Step 3. Configure SQL Server

```bash
/opt/mssql/bin/mssql-conf setup
```

In the wizard, choose the **Express** edition and set the password for the `sa` user. The password must be at least 8 characters long and contain characters from at least three groups: uppercase letters, lowercase letters, digits and symbols.

Check that the service is running:

```bash
systemctl status mssql-server --no-pager
```

## Settings for Gizmo Server

- Database type `DbType` -- `2`.
- Login -- `sa`, password -- the one you set in step 3.
- Port -- `1433`.

The connection string is in [Connecting Gizmo Server to a database](./../_index.md), the login and password option. If Gizmo Server runs on another PC, open port `1433` for its address, see [Ports](./../_index.md#ports).
