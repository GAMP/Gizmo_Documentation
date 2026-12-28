---
title: Gizmo Server
order: 3.2
searchPhrases:
  - service.json
  - Server logs
  - GizmoService
---

Gizmo Server is the center of the system: Gizmo Client on the club PCs, Gizmo Manager and Gizmo Companion all connect to it, and all data is stored in its database. After installation, the server must run all the time while the club is open. This section describes how the server runs, where its settings and logs are, and which tools maintain it.

How to install the server -- see [Windows](./../../instalation/gizmo/self-hosted/gizmo-server/windows/_index.md), [Debian](./../../instalation/gizmo/self-hosted/gizmo-server/debian/_index.md) or [Docker](./../../instalation/gizmo/self-hosted/gizmo-server/docker.md).

## How the server runs

**Windows.** The server runs in one of two modes:

-  **service** -- the `GizmoService` service (**Gizmo Service** in the Windows service list) starts with Windows and runs in the background. It is installed in [ConfigurationTool](./configuration-tool.md);

-  **console** -- `GizmoService.exe` runs in a console window, for example from the **Gizmo Server** desktop shortcut. The server works while the window is open.

How the modes differ -- see [Run Modes](./run-modes.md).

Only one copy of the server can run on a PC: while the service is running, the server does not start in console mode, and the other way around. The server also does not start on a PC where Gizmo Client is running.

**Linux.** The server runs as a systemd service, `gizmo.service` if you installed it by the instructions. It is managed with `systemctl`: `sudo systemctl restart gizmo.service`, `sudo systemctl status gizmo.service`.

**Docker.** The server runs in a container and is managed with Docker commands: `docker restart gizmo-server`, `docker stop gizmo-server`.

How to restart the server without interrupting guests -- see [How to restart the Gizmo server](./../../tutorials/operations/server-restart.md).

## Configuration file service.json

`service.json` holds only what the server needs to start:

-  `Service` -> `Database` -- the database type (`DbType`) and the connection string (`DbConnectionString`);

-  `Service` -> `Network` -- the address (`BindIpAddress`, all addresses by default) and port (`BindPort`, 44966 by default) for Gizmo Client connections over TCP. The section also holds the connection queue size (`Backlog`) and the TCP keep-alive settings (`KeepAlive...`); usually they are not changed. In Docker the server always uses port 44966 inside the container, whatever `BindPort` says.

All other settings, including the HTTP and HTTPS ports, are stored in the database and changed in Gizmo Manager -- see [Network](./../../configure/server/network.md).

Where the file is:

-  **Windows** -- in the server folder, `C:\Program Files\NETProjects\Gizmo Server\service.json`. The file is created by the [setup wizard](./../../instalation/gizmo/self-hosted/gizmo-server/windows/setup-wizard.md) in ConfigurationTool.

-  **Linux** -- in the server folder, `/opt/gizmo-service/service.json` if you installed it by the instructions.

-  **Docker** -- in the external folder mounted to `/app/mount`. If there is no file and the `CONNECTION_STRING` variable is set, the server creates the file on first start from it. The `DATABASE_TYPE` variable is optional; without it the database type is PostgreSQL.

The server reads `service.json` only at startup. After you edit the file, restart the server. Examples of the database settings -- see [Connecting Gizmo Server to a database](./../../instalation/gizmo/self-hosted/databases/_index.md).

## Logs

The server writes its log to the console:

-  **Windows, console mode** -- the messages are shown in the server window;

-  **Linux** -- the messages go to the system journal: `sudo journalctl -u gizmo.service`;

-  **Docker** -- `docker logs gizmo-server`.

When the server runs as a Windows service, it does not write a log by default. To see the errors, stop the service and start the server in console mode -- see [Run Modes](./run-modes.md).

To save the log to a file, start the server with the `--log-to-file` parameter and the file path, for example:

```
"C:\Program Files\NETProjects\Gizmo Server\GizmoService.exe" --log-to-file C:\GizmoLogs\server.log
```

The log is written in JSON format. Each file grows up to 1 MB, then a new one starts; the server keeps the last 5 files. Use it when support asks you to collect a log.

Other start parameters:

-  `--log-level` -- the minimum level of messages in the log: `Verbose`, `Debug`, `Information` (the default), `Warning`, `Error`, `Fatal`. For a detailed log for support use `--log-level Debug`;

-  `--log-to-console false` -- turns off log output to the console window.

If the server stops on a fatal error in console mode, the window does not close: the error stays on the screen until you press Enter.

Events of the club itself -- errors of client PCs, operator actions, script runs -- are in the [Logs](./../gizmo-manager/logs.md) section of Gizmo Manager.

## In this section

-  [Run Modes](./run-modes.md) -- service or console on Windows.

-  [Configuration Tool](./configuration-tool.md) -- service management, database connection, backups and emergency tools.
