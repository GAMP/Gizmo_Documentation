---
title: Docker
order: 3
---

Gizmo Server can run in a Docker container on Linux or Windows. The image is published on Docker Hub: `gizmopowered/gizmo-server`.

Prepare a database before you start -- see [Databases](./../databases/_index.md).

## Step 1. Pull the image

```bash
docker pull gizmopowered/gizmo-server:latest
```

## Step 2. Prepare an external folder

The external folder is mounted into the container at `/app/mount`. It holds user files and is kept when the container is restarted or recreated.

Gizmo checks this folder on startup: if it contains `skins` or `plugins` folders or a `service.json` file, the server uses them instead of the built-in ones.

The container runs as a user with UID `1654`. This user needs read and write access to the folder. On Linux, create the folder and grant access:

```bash
sudo mkdir -p /opt/gizmo
sudo chown -R 1654:1654 /opt/gizmo
```

On Windows, just create the folder, for example `C:\Gizmo`.

## Step 3. Start the container

Replace the values in angle brackets with your own. The example uses PostgreSQL; for MS SQL, set `DATABASE_TYPE=2` and use an MS SQL connection string (see below).

**Linux:**

```bash
docker run -d --name gizmo-server --restart unless-stopped \
  -p 8080:8080 -p 8081:8081 -p 44966:44966 \
  -e DATABASE_TYPE=5 \
  -e "CONNECTION_STRING=Host=<server address>;Port=5432;Database=<database name>;Username=<login>;Password=<password>" \
  -v /opt/gizmo:/app/mount \
  gizmopowered/gizmo-server:latest
```

**Windows (PowerShell):**

```powershell
docker run -d --name gizmo-server --restart unless-stopped `
  -p 8080:8080 -p 8081:8081 -p 44966:44966 `
  -e DATABASE_TYPE=5 `
  -e "CONNECTION_STRING=Host=<server address>;Port=5432;Database=<database name>;Username=<login>;Password=<password>" `
  -v C:\Gizmo:/app/mount `
  gizmopowered/gizmo-server:latest
```

To check that the container is running and view its log:

```bash
docker ps
docker logs gizmo-server
```

## Step 4. Open Gizmo Manager

In a browser, open `http://<host IP>:8080/apps/manager` or `https://<host IP>:8081/apps/manager`. If you published the ports to different host ports, use those.

Then link the server to your Gizmo account: **Settings -> Organization -> Subscription**. See [Subscription](./../../../../configure/organization/subscription.md).

## Ports

Inside the container, Gizmo Server uses ports `8080` (HTTP), `8081` (HTTPS) and `44966` (Gizmo Client connections, optional). You can publish them to any free host ports: in `-p <host port>:<container port>`, only the left value changes. If the host ports are free, keep the same ones.

How to restrict access to ports -- see [Ports](./../databases/_index.md#ports).

## Environment variables

| Variable {width=230px} | What to set {width=556px} |
|---|---|
| `DATABASE_TYPE` | Database type: `5` -- PostgreSQL, `2` -- Microsoft SQL Server Express. The same values as `DbType` in `service.json` |
| `CONNECTION_STRING` | Database connection string, see below |
| `MOUNT_POINT` | Folder for external files inside the container. Defaults to `mount`, that is `/app/mount`. No need to change it |
| `ASPNETCORE_HTTP_PORTS` | HTTP port inside the container. Defaults to `8080`. No need to change it |

The other variables (`PATH`, `APP_UID`, `DOTNET_RUNNING_IN_CONTAINER`, `DOTNET_VERSION`, `ASPNET_VERSION`, `CONTAINER_ID`) are set by the image. Don't change them.

## Connection string

- PostgreSQL (`DATABASE_TYPE=5`):

  ```
  Host=<server address>;Port=5432;Database=<database name>;Username=<login>;Password=<password>
  ```

- Microsoft SQL Server Express (`DATABASE_TYPE=2`):

  ```
  Data Source=<server address>,1433;Initial Catalog=<database name>;User ID=<login>;Password=<password>;Trust Server Certificate=True
  ```

Signing in with a Windows account (`Integrated Security=True`) doesn't work in a container -- use a SQL Server login and password.

If the database runs on the same host, including in another container, use the host's IP address in the connection string, not `localhost`: for the container, `localhost` is the container itself.

If you specify a database name that doesn't exist on the server yet, Gizmo creates it.

## Updating

Gizmo data is stored in the database and in the external folder, so you can recreate the container without losing data:

```bash
docker pull gizmopowered/gizmo-server:latest
docker stop gizmo-server
docker rm gizmo-server
```

Then start the container with the same command as in step 3.
