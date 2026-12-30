---
title: Web app creation
order: 2.5
---

You can host your own web app on Gizmo Server: a dashboard for the administrator, a screen with available PCs, an order page. The server delivers the app's files, and the app gets its data through the [API](./api-endpoints.md).

Gizmo Manager itself works this way. It is a single-page application (SPA) in the `apps\manager` folder that opens at `/apps/manager`. Next to it is another standard app, `kiosk`.

You can use any technology that builds to static files: React, Vue, Angular, Svelte, Blazor WebAssembly, or plain HTML with JavaScript. Gizmo Server doesn't run server-side code such as Node.js or PHP. If the app needs its own server logic, add it with [a plugin that has endpoints](./sozdanie-plaginov/plugin-endpoints.md).

## Where apps are stored

On Windows and Linux, apps are stored in the `apps` folder next to the [`plugins`](./sozdanie-plaginov/raspolozhenie-plaginov.md) folder. On Windows, it is `C:\Program Files\NETProjects\Gizmo Server\apps`. Each app has its own folder with a `wwwroot` folder inside:

```
apps\
  manager\
  kiosk\
  stations\
    wwwroot\
      index.html
      app.js
      style.css
```

The folder name becomes the address: the app from `apps\stations` opens at `http://<server address>/apps/stations`. Use Latin letters, digits and hyphens in the name.

## Requirements for index.html

The `<head>` must contain a `<base>` tag with exactly this value:

```html
<base href="/">
```

When the page opens, the server replaces `/` with the app's address, for example `/apps/stations/`. If the tag is missing or has another value, a `500` error opens instead of the app.

Write other links to files as relative, without a leading `/`: `app.js`, not `/app.js`. Otherwise, the browser looks for the file in the server root and doesn't find it.

## Ready-made example

The [documentation repository](https://github.com/GAMP/Gizmo_Documentation/tree/main/samples/apps/stations) contains the `stations` app: an operator signs in and sees the list of hosts. It is written in plain JavaScript and doesn't need to be built.

The app and the API share the same address, so requests don't need a server name. Signing in and requesting the list of hosts looks like this:

```js
// Operator sign-in
const query = new URLSearchParams({ Username: username, Password: password });
const login = await fetch(`/api/v3/auth/accesstoken?${query}`);
if (!login.ok) throw new Error('Wrong username or password');
const token = (await login.json()).result.token;

// List of hosts
const response = await fetch('/api/v3/hosts?IsDeleted=false&Pagination.Limit=100', {
  headers: { Authorization: `Bearer ${token}` },
});
const { data } = (await response.json()).result;
const names = data.map(item => item.Model.Name);
```

For tokens and how to refresh them, see [API Authentication](./api-auth.md). For the response format, see [API Conventions](./api-conventions.md).

## Installation

1. Copy the app folder to `apps`, for example `samples/apps/stations` to `apps\stations`.
2. Restart Gizmo Server -- see [How to restart the Gizmo server](./../tutorials/operations/server-restart.md). The server finds new apps only at startup.
3. Open `http://<server address>/apps/stations`. A link to the app also appears on the server's home page, next to Manager and Kiosk. The link text is the folder name with a capital first letter.

To update the app, replace the files in its folder. You don't need to restart the server.

### Docker

Connect the app folder to the container separately. Add one more `-v` parameter to the [run command](./../instalation/gizmo/self-hosted/gizmo-server/docker.md) and recreate the container:

```bash
-v /opt/gizmo-apps/stations:/app/apps/stations
```

> [!WARNING]
>
> Don't create an `apps` folder in the external folder `/app/mount`. If it exists, the server takes apps only from there, and the standard Gizmo Manager stops opening.

## React, Vue and other frameworks

Most of these projects are built with [Vite](https://vite.dev/). To make the build work on Gizmo Server:

1. Add `<base href="/" />` to the `<head>` of `index.html`.
2. Set relative paths in `vite.config.js`. You can also forward API requests to a test server there, so that you work with real data during development:

   ```js
   import { defineConfig } from 'vite';

   export default defineConfig({
     base: './',
     server: { proxy: { '/api': 'http://<server address>' } },
   });
   ```

   If the file already has other settings, such as `plugins`, keep them.

3. Build the project with `npm run build` and copy the contents of the `dist` folder to `apps\<app name>\wwwroot`.

If the app has several pages with their own addresses:

- for a `GET` request to an address inside the app that doesn't match a file, the server returns `index.html`. This is why direct links such as `/apps/stations/history` work. This works only for addresses without a file extension: for `/apps/stations/report.csv` or `/apps/stations/user/john.doe`, the server responds with `404`;
- the router needs the base address. Take it from the `<base>` tag: `new URL(document.baseURI).pathname`;
- in your code, refer to files from the `public` folder without a leading `/`.

A Blazor WebAssembly app needs no extra setup: it takes the address from `<base>` by itself. After `dotnet publish`, copy the contents of the `publish\wwwroot` folder to `apps\<app name>\wwwroot`.

For a progressive web app (PWA): if `manifest.json` contains `"start_url": "/"` and `"scope": "/"`, written exactly like this, with a space after the colon, the server replaces `/` with the app's address, just like in `<base>`. The server sends `manifest.json`, `service-worker.js` and `service-worker-assets.js` with caching disabled, so browsers pick up a new version of the app.

## Security

Anyone who can reach the server can open the app's files without signing in. Therefore:

- don't store passwords or API keys in the code. Let the user sign in, and let the app get a token;
- don't rely on hidden buttons: permissions are checked by the API, so give operators only the permissions they need;
- the username and password are sent in the request address when signing in. If the app is used outside the venue, open it over HTTPS.
