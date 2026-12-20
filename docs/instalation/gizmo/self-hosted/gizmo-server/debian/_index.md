---
title: Debian
order: 1.5
---

On Linux, Gizmo Server is installed on Debian. The Linux build is provided on request: contact support, and you will receive an archive and a key to open it.

Before installing the server, install a database: [PostgreSQL](./../../databases/postgresql/debian.md) or [Microsoft SQL Server Express](./../../databases/microsoft-sql/debian.md). The database can run on the same server or on a separate one.

## System requirements

- **Operating system** -- Debian 12.
- **CPU** -- Intel Core i3 8th generation or better.
- **Memory** -- 8 GB DDR4.
- **Disk** -- 40 GB NVMe SSD.

## Step 1. Prepare the system

Run the commands as a user with `sudo` rights or as `root`.

Update the system and its components:

```bash
sudo apt update
sudo apt upgrade -y
```

Install an archiver and a text editor:

```bash
sudo apt install -y zip unzip nano
```

Install .NET. Run these commands **without** `sudo`, as the user Gizmo will run under: .NET is installed into that user's home folder (`~/.dotnet`), so the path in the service file in step 3 will be correct.

```bash
wget https://dot.net/v1/dotnet-install.sh -O dotnet-install.sh
chmod +x ./dotnet-install.sh
./dotnet-install.sh --version latest
```

## Step 2. Install Gizmo

1. Get the `gizmo-service.zip` archive from support.
2. Unpack it. During unpacking, the system asks for the archive key -- support provides it as well.

   ```bash
   unzip gizmo-service.zip
   ```
3. Move the program to the `/opt` folder:

   ```bash
   sudo mv gizmo-service /opt/
   ```
4. If Gizmo will not run as `root`, make that user the owner of the folder (replace `USERNAME` with the user's login):

   ```bash
   sudo chown -R USERNAME:USERNAME /opt/gizmo-service
   ```
5. Open the configuration file:

   ```bash
   sudo nano /opt/gizmo-service/service.json
   ```
6. In the `Database` section, enter the database connection settings:
   - `{SERVER}` -- DNS name or IP address of the database server;
   - `{PORT}` -- database server port;
   - `{DB_NAME}` -- database name;
   - `{DB_LOGIN}` -- database login;
   - `{DB_PASSWORD}` -- database password.

   Check `DbType`: `5` -- PostgreSQL, `2` -- MS SQL Server Express. Connection string examples are in [Connecting Gizmo Server to a database](./../../databases/_index.md).

Don't forget to save the changes: in `nano`, press <cmd text="Ctrl+O" />, <cmd text="Enter" />, then exit with <cmd text="Ctrl+X" />.

## Step 3. Make Gizmo start automatically

Gizmo runs as a systemd service. Create the service file:

```bash
sudo nano /etc/systemd/system/gizmo.service
```

Paste the content that matches the user the server runs under.

If the server runs as `root`:

```ini
[Unit]
Description=GizmoService
After=network.target

[Service]
ExecStart=/root/.dotnet/dotnet GizmoService.dll
Restart=always
User=root
WorkingDirectory=/opt/gizmo-service/

[Install]
WantedBy=multi-user.target
```

If it runs as another user, replace `USERNAME` with that user's login:

```ini
[Unit]
Description=GizmoService
After=network.target

[Service]
ExecStart=/home/USERNAME/.dotnet/dotnet GizmoService.dll
Restart=always
User=USERNAME
WorkingDirectory=/opt/gizmo-service/

[Install]
WantedBy=multi-user.target
```

Save the file and enable the service:

```bash
sudo systemctl daemon-reload
sudo systemctl enable gizmo.service
sudo systemctl start gizmo.service
```

To check the service status:

```bash
sudo systemctl status gizmo.service
```

Which ports the server needs and how to open them -- see [Ports](./../../databases/_index.md#ports).

## Step 4. Link the server to your account

Open Gizmo Manager in a browser by the server's IP address: `https://<server IP>/apps/manager/signin`. See [Gizmo Manager](./../../../../gizmo-manager.md).

The server is linked to your Gizmo account in Gizmo Manager: **Settings -> Organization -> Subscription**. See [Subscription](./../../../../../configure/organization/subscription.md).
