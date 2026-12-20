---
title: Docker
order: 3
---

> [!WARNING]
>
> Running the database in Docker is for testing only. For a working club, use PostgreSQL installed on Windows or Linux.

This command runs PostgreSQL 18 in a container. The `18` tag is set explicitly because the `latest` tag already points to a newer version.

```bash
docker run --name gizmo-postgres -e POSTGRES_PASSWORD=<password> -p 5432:5432 -v pgdata:/var/lib/postgresql -d postgres:18
```

- `POSTGRES_PASSWORD` -- password for the `postgres` user. Required.
- `-p 5432:5432` -- PostgreSQL port available on the Docker host.
- `-v pgdata:/var/lib/postgresql` -- keeps the data outside the container. The database is kept when the container is recreated.

Settings for Gizmo Server: login `postgres`, password from `POSTGRES_PASSWORD`, port `5432`, database type `DbType` = `5`. See [Connecting Gizmo Server to a database](./../_index.md#connecting-gizmo-server-to-a-database).
