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

Instead of `latest`, you can pin a specific version tag -- then the server version changes only when you change the tag yourself.

## Step 2. Prepare an external folder

The external folder (volume) is mounted into the container at `/app/mount`. It is required: the server stores the license (`license.bin`), the account link, settings, data, files and templates there, as well as the logs (the `logs` folder) and their settings (`logging.json`), and the folder is kept when the container is restarted or recreated. Without a mounted folder, the container does not start.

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

`DATABASE_TYPE` and `CONNECTION_STRING` are used only on the first start, while there is no `service.json` file in the external folder: the server creates `service.json` from them. If `CONNECTION_STRING` is not set on the first start, the container does not start. To change the database later, edit `/app/mount/service.json` (on the host -- `service.json` in the external folder) and restart the container -- changing the variables has no effect.

To check that the container is running and view its log:

```bash
docker ps
docker logs gizmo-server
```

## Step 4. Open Gizmo Manager

In a browser, open `http://<host IP>:8080/apps/manager` or `https://<host IP>:8081/apps/manager`. If you published the ports to different host ports, use those. The server uses a self-signed certificate for HTTPS, so the browser shows a security warning -- see the [How to install an SSL certificate on the server](./../../../../tutorials/client-shell/ssl-certificate.md) guide.

Then link the server to your Gizmo account: **Settings -> Organization -> Subscription**. See [Subscription](./../../../../configure/organization/subscription.md).

## Ports

Inside the container, Gizmo Server always uses ports `8080` (HTTP), `8081` (HTTPS) and `44966` (Gizmo Client connections, optional) -- they cannot be changed. You can publish them to any free host ports: in `-p <host port>:<container port>`, only the left value changes. If the host ports are free, keep the same ones.

If you published the ports to different host ports, in Gizmo Manager open **Settings -> Server -> Network** and enter the host name or IP address of the Docker host and the external ports -- see the [Network](./../../../../configure/server/network.md) article.

Auto discovery by the name `gizmo.local` (mDNS) is turned off in the container. In Gizmo Client, enter the IP address of the Docker host as the server address: see step 3 of [How to minimize, disable or remove the shell](./../../../../tutorials/client-shell/remove-shell.md).

How to restrict access to ports -- see [Ports](./../databases/_index.md#ports).

## Environment variables

| Variable {width=230px} | What to set {width=556px} |
|---|---|
| `DATABASE_TYPE` | Database type: `5` -- PostgreSQL, `2` -- Microsoft SQL Server. The same values as `DbType` in `service.json`. If not set, PostgreSQL is used. Only used on the first start |
| `CONNECTION_STRING` | Database connection string, see below. Required on the first start; only used while there is no `service.json` |
| `MOUNT_POINT` | Folder for external files inside the container. Defaults to `mount`, that is `/app/mount`. No need to change it |

The other variables (`PATH`, `APP_UID`, `DOTNET_RUNNING_IN_CONTAINER`, `DOTNET_VERSION`, `ASPNET_VERSION`, `ASPNETCORE_HTTP_PORTS`, `CONTAINER_ID`) are set by the image. Don't change them -- for example, `ASPNETCORE_HTTP_PORTS` does not change the server port.

## Connection string

- PostgreSQL (`DATABASE_TYPE=5`):

  ```
  Host=<server address>;Port=5432;Database=<database name>;Username=<login>;Password=<password>
  ```

- Microsoft SQL Server (`DATABASE_TYPE=2`):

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

> [!WARNING]
>
> The built-in Gizmo backup does not work in Docker. Back up the database with the database system tools and copy the external folder yourself. See the [Backup](./../../../../configure/server/backup.md) article.
