---
title: Gizmo Manager
order: 0.9
---

Gizmo Manager is installed together with Gizmo Server and runs in a browser. The sign-in address depends on how the server is installed.

## Windows

On the PC where Gizmo Server is installed:

```
https://gizmo.local/apps/manager/signin
```

Alternatively:

```
http://<server's local IP>/apps/manager/signin
```

How to find the server's IP address -- see [Network access to Gizmo](./../tutorials/client-shell/network-access.md).

## Linux

Open Gizmo Manager by the server's IP address:

```
https://<server IP>/apps/manager/signin
```

## Docker

Use the IP address of the Docker host and the published container port:

```
http://<host IP>:8080/apps/manager
https://<host IP>:8081/apps/manager
```

If you published the ports to different host ports when starting the container, use those.

## Signing in

Sign in with an operator account. The default login and password are given in [Quick install](./quick-install.md).
