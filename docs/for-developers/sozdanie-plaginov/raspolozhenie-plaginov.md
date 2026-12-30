---
title: Plugin location
order: 2
---

Gizmo Server plugins are stored in the `plugins` folder. Its location depends on how the server is installed:

| Server {width=170px} | Plugins folder {width=616px} |
|---|---|
| Windows | `C:\Program Files\NETProjects\Gizmo Server\plugins` |
| Linux | `/app/plugins`. If the server is installed in another folder, `plugins` is inside it. For example, if you followed the [Debian guide](./../../instalation/gizmo/self-hosted/gizmo-server/debian/_index.md), it is `/opt/gizmo-service/plugins` |
| Docker | `/app/mount/plugins`, which is the `plugins` folder in the [external folder](./../../instalation/gizmo/self-hosted/gizmo-server/docker.md) of the container. For example, `/opt/gizmo/plugins` on the host |

Each plugin has its own folder:

```
plugins\
  MyCompany.Hello\
    MyCompany.Hello.dll
    MyCompany.Hello.deps.json
    wwwroot\
```

Requirements for the folder:

- the `.dll` file is inside it, not directly in `plugins`;
- its top level has **exactly one** `.dll` file. If there are two or more, the server skips the folder and the plugin doesn't appear in the list;
- different plugins have different `.dll` file names.

The folder can have any name, but it is easier to give it the same name as the plugin.

## Installation

1. Copy the ready plugin folder to `plugins` as a whole, with all its files at once.
2. Open **Settings -> Server -> Plugins and Integrations** and turn the plugin on in the **Plugins** block. New plugins are always turned off. The plugin appears in the list without a server restart, as soon as its folder is in `plugins`. If the plugin is not in the list, restart the server.
3. Restart Gizmo Server -- see [How to restart the Gizmo server](./../../tutorials/operations/server-restart.md). The server loads plugins only at startup.
4. If the plugin has settings, create an integration and restart the server again -- see [Adding an integration](./../../configure/server/plugins/add-new-plugin.md).

### Docker specifics

If the external folder contains `plugins`, the server takes plugins only from there and ignores the built-in `/app/plugins` folder. So first copy the standard plugins there, and then add your own:

```bash
docker cp gizmo-server:/app/plugins /opt/gizmo/
sudo cp -r MyCompany.Hello /opt/gizmo/plugins/
sudo chown -R 1654:1654 /opt/gizmo/plugins
docker restart gizmo-server
```

After updating the image, copy the standard plugins again so that you don't keep old versions of them.

## Update and removal

While the server is running, the files of a loaded plugin are in use. To update or remove a plugin:

1. Stop the server.
2. Replace the files in the plugin folder or delete the folder.
3. Start the server again.

After an update, the plugin stays turned on if the name of the `.dll` file hasn't changed. If you remove a plugin and install it again later, you need to turn it on again.

> [!TIP]
>
> A Windows service may be shown as stopped slightly before the server process closes. If Windows says that the file is in use, wait a few seconds and try again.

## Plugin data

Files that a plugin creates while running are stored separately, in the `plugins-data\<integration ID>` folder next to `plugins`. In Docker, it is `/app/mount/plugins-data`. Updating the plugin doesn't affect them.

## Third-party libraries

The folder can have only one `.dll` file, so you can't simply put a NuGet library next to the plugin. There are two options:

- **The server already has the library**, for example `Newtonsoft.Json`. The plugin uses the server's copy. Reference the package with `ExcludeAssets="runtime"` so that the file isn't copied, and choose a version that is not newer than the server's.
- **The server doesn't have the library.** Merge it with the plugin into one file, for example with [ILRepack](https://github.com/ravibpatel/ILRepack.Lib.MSBuild.Task), and copy only the merged `.dll` to the server.
