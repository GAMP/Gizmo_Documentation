---
title: Databases
order: 0.8
---

To run the self-hosted version of Gizmo Server, you need an installed database. Gizmo Server supports the following database systems:

- [PostgreSQL](./postgresql/_index.md)
- [Microsoft SQL](./microsoft-sql/_index.md)

For a local installation on Windows, we recommend Microsoft SQL Server Express.

The database can be installed on the same host as Gizmo Server or on a separate external server. It can be installed on Windows, Linux or in Docker.

> [!WARNING]
>
> Running the database in Docker is for testing only. For a working club, use Windows or Linux.

## Connecting Gizmo Server to a database

You can set up the connection in one of two ways:

1. In the Gizmo Server setup wizard (ConfigurationTool) -- the recommended option on Windows.
2. Manually, in the `service.json` file in the Gizmo Server folder. For Gizmo Server in Docker, the same values are set with environment variables, see [Docker](./../gizmo-server/docker.md).

An example `service.json` for PostgreSQL; replace the values in angle brackets with your own:

```json
{
  "Service": {
    "Network": {
      "BindIpAddress": "0.0.0.0",
      "BindPort": 44966
    },
    "Database": {
      "DbType": 5,
      "DbConnectionString": "Host=<server address>;Port=5432;Database=<database name>;Username=<login>;Password=<password>"
    }
  }
}
```

If the database requires an encrypted connection (cloud databases are usually set up this way), add `SslMode=Require;` to the connection string.

For Microsoft SQL Server Express, the connection string depends on where the database is installed:

- **On the same Windows PC as Gizmo Server** -- sign-in with the Windows account, no login or password:

  ```
  Data Source=localhost\SQLEXPRESS;Initial Catalog=<database name>;Integrated Security=True;Trust Server Certificate=True
  ```
- **On another PC, on Linux or in Docker** -- sign-in with a SQL Server login and password:

  ```
  Data Source=<server address>,1433;Initial Catalog=<database name>;User ID=<login>;Password=<password>;Trust Server Certificate=True
  ```

In `service.json`, the backslash must be doubled: `localhost\\SQLEXPRESS`.

> [!IMPORTANT]
>
> The `DbType` parameter must match the database type: `5` -- PostgreSQL, `2` -- Microsoft SQL Server. The setup wizard may write `1` for Microsoft SQL Server -- this is also a valid value for MS SQL. With a wrong value, the server can't connect to the database.

To create a new database, specify a name that doesn't exist on the server yet. Gizmo creates the database itself on the first start; you don't need to create it manually. For this, the database login needs the right to create databases: in Microsoft SQL Server -- the **dbcreator** or **sysadmin** role, in PostgreSQL -- `CREATEDB` (the `postgres` superuser already has it).

## Ports

Default ports are listed below.

| What {width=210px} | Port {width=150px} | Where to open {width=426px} |
|---|---|---|
| PostgreSQL | 5432 | On the database server, for the Gizmo Server address |
| Microsoft SQL Server | 1433 | On the database server, for the Gizmo Server address |
| Gizmo Server -- web | 80 (HTTP), 443 (HTTPS) | On the Gizmo Server PC: Gizmo Manager, client connections over WS/WSS, and registration, password recovery and achievements in the shell |
| Gizmo Server -- clients | 44966 (`BindPort`) | On the Gizmo Server PC. Needed for clients that find the server automatically or connect over TCP. Not needed if all PCs are connected over WS/WSS |
| Gizmo Server -- mDNS | UDP 5353 | On the Gizmo Server PC: clients find the server by the name `gizmo.local` |
| Gizmo Server in Docker | 8080 (HTTP), 8081 (HTTPS), 44966 | On the Docker host, see [Docker](./../gizmo-server/docker.md) |

Ports 80 and 443 may have been changed: the current ones are in **Settings -> Server -> Network**. For how to find out which port a client PC uses, see [Network](./../../../../configure/server/network.md#access-protocol-and-ports).

If the database and Gizmo Server are installed on the same PC, you don't need to open the database port.

### How to open and close a port

Open a port only for the address that needs it -- for example, the database port only for the Gizmo Server IP address. Close ports you don't need. The examples below use port `5432` and the Gizmo Server address; substitute your own values.

**Windows** -- in PowerShell as administrator:

```powershell
# open
New-NetFirewallRule -DisplayName "Gizmo DB" -Direction Inbound -Protocol TCP -LocalPort 5432 -RemoteAddress <Gizmo Server IP> -Action Allow
# close
Remove-NetFirewallRule -DisplayName "Gizmo DB"
```

**Linux (Debian)** -- with `ufw`:

```bash
sudo apt install ufw
sudo ufw allow OpenSSH
sudo ufw allow from <Gizmo Server IP> to any port 5432 proto tcp
sudo ufw enable
# close
sudo ufw delete allow from <Gizmo Server IP> to any port 5432 proto tcp
```

> [!WARNING]
>
> If you are connected to the server over SSH, run `sudo ufw allow OpenSSH` before `sudo ufw enable`, or you will lose access to the server.
>
> Ports published by Docker containers (`-p`) bypass `ufw`. To restrict access to them, publish the port only on the address you need or use a firewall outside the host.
