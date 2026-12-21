---
title: API Endpoints
order: 1
---

Gizmo Server provides a Web API for integration with third-party systems: for example, to export data on users, sales and invoices to your own reports or to Excel, to create users from your own registration system, or to manage the club's computers.

## Where to find the API description

- **On your server.** Every Gizmo Server publishes an interactive API description (Scalar) at `/doc`, for example `https://<server address>/doc`. You can also send test requests there. The description matches your server version. You can open it from Gizmo Manager as well: **Settings -> Others -> About**, **Modules** block -> **API Module**. For details, see [About](./../configure/others/about.md).
- **In this documentation.** The reference for all v3 and v2 endpoints is in [API Reference](./api-reference/_index.md).

## API versions

| Version {width=120px} | Operator paths {width=200px} | User paths {width=200px} | Notes {width=266px} |
|---|---|---|---|
| v3 | `/api/v3/...` | `/api/user/v3/...` | Current version. Use it for new integrations |
| v2 | `/api/v2/...` | `/api/user/v2/...` | Previous version. It has no API keys |

## Server address

Send requests to the same address you use to open Gizmo Manager:

- **Windows and Linux** -- `https://<server address>/api/v3/...` (port 443) or `http://<server address>/api/v3/...` (port 80);
- **Docker** -- `https://<host IP>:8081/api/v3/...` or `http://<host IP>:8080/api/v3/...`, if you didn't change the ports when starting the container.

For more about ports, see [Ports](./../instalation/gizmo/self-hosted/databases/_index.md#ports).

> [!WARNING]
>
> Requests carry logins, passwords and access keys. For access from outside your local network, use HTTPS only.

## Operator API and user API

- **Operator API** (`/api/v3/...`) -- for integrations and service tasks: users, sales, reports, computers and settings. Requests are made on behalf of an operator or with an API key.
- **User API** (`/api/user/v3/...`) -- for apps that work on behalf of a user: sign-in, profile, balance, cart, reservations, achievements.

## What's next

- [API Authentication](./api-auth.md) -- how to get a token and create an API key.
- [API Conventions](./api-conventions.md) -- formats, paging, filters and errors.
- [API Examples](./api-examples.md) -- ready-made requests for common tasks.
