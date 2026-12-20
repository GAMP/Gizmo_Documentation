---
title: Docker
order: 3
---

> [!WARNING]
>
> Running the database in Docker is for testing only. For a working club, use Microsoft SQL Server Express installed on Windows or Linux.

This command runs Microsoft SQL Server 2025 in a container. The `sa` password must meet SQL Server requirements: at least 8 characters long, with characters from at least three groups (uppercase letters, lowercase letters, digits, symbols).

```bash
docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=<password>" -e "MSSQL_PID=Express" -p 1433:1433 -v mssql-data:/var/opt/mssql -d mcr.microsoft.com/mssql/server:2025-latest
```

- `ACCEPT_EULA=Y` -- accepts the license agreement, required.
- `MSSQL_SA_PASSWORD` -- password for the `sa` user.
- `MSSQL_PID=Express` -- the Express edition.
- `-p 1433:1433` -- SQL Server port on the Docker host.
- `-v mssql-data:/var/opt/mssql` -- keeps the data outside the container. The database is kept when the container is recreated.

Settings for Gizmo Server: login `sa`, password from `MSSQL_SA_PASSWORD`, port `1433`, database type `DbType` = `2`. Because Gizmo Server connects to SQL Server with a login, don't use `Integrated Security=True` in the connection string. See [Connecting Gizmo Server to a database](./../_index.md#connecting-gizmo-server-to-a-database).
