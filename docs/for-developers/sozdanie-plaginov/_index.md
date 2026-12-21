---
title: Plugins creation
order: 2
---

A plugin is a .NET `.dll` library that Gizmo Server loads at startup. It runs inside the server, so it can do more than an external program that calls the API:

- add its own endpoints and web pages to the server;
- read and change Gizmo data directly in the database;
- receive events such as a guest logging in, a new order or a shift being opened;
- connect external services: messengers, SMS, your own authentication or accounting system.

> [!TIP]
>
> If you only need to export data or control Gizmo from another program, you don't need a plugin -- use the [API](./../api-endpoints.md). If you need your own interface in the browser, create a [web app](./../web-apps.md).

## How a plugin works

- **A plugin** is a `.dll` file on the server. Gizmo Manager shows it in the **Plugins** block, where you turn it on.
- **An integration** is a configured instance of a plugin with its own name and settings. You create integrations in the **Integrations** block. One plugin can have several integrations.

A plugin needs an integration if it has settings or does background work. A plugin that only adds endpoints works without one.

## What you need

- Gizmo Server version 3. Plugins made for version 2 don't work in it: the server uses a different plugin system and a different version of Entity Framework.
- [.NET SDK 10](https://dotnet.microsoft.com/download/dotnet/10.0) and any C# code editor.
- A test server. A plugin is loaded only when Gizmo Server restarts, so don't develop on the server of a working venue.

> [!WARNING]
>
> A plugin runs with the permissions of Gizmo Server and has access to the whole database. Install only plugins you trust, and check your own on a test server.

## Where to start

Start with [Your first plugin](./first-plugin.md); the other articles build on it. The projects used to check the examples are in the [documentation repository](https://github.com/GAMP/Gizmo_Documentation/tree/main/samples/plugins).

<view defs="hierarchy=none" display="List"/>
