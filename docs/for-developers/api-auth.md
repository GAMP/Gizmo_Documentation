---
title: API Authentication
order: 1.1
---

Almost all API requests require authentication. Without it, the server responds with `401 Unauthorized`. Three methods are supported:

| Method {width=170px} | How it is sent {width=270px} | When to use {width=346px} |
|---|---|---|
| Token (JWT) | `Authorization: Bearer <token>` header | Apps that work on behalf of a specific operator or user. Gives access to everything the operator is allowed to do |
| API key | `X-API-KEY: <key>` header | Integrations and scripts that run continuously: exporting users, invoices, products, sync. Operations that require an operator permission, such as reports, are performed with a token |
| Basic | `Authorization: Basic <login:password in Base64>` header | One-off requests and trying out the API. Operator login and password |

## Operator token

A token is issued for an operator's login and password:

```
GET /api/v3/auth/accesstoken?Username=<login>&Password=<password>
```

The optional `BranchId` and `RegisterId` parameters set the branch and register the operator works with.

Response:

```json
{
  "version": null,
  "result": {
    "token": "<token>",
    "refreshToken": "<refresh token>",
    "requiredInfo": 0
  },
  "httpStatusCode": 200,
  "message": null,
  "isError": false
}
```

Send the token from `result.token` in the header of every request:

```
Authorization: Bearer <token>
```

The token is valid for 24 hours and gives the same permissions the operator has in Gizmo Manager. When the server starts responding with `401`, get a new token using the refresh token. If the token has expired, the `401` response contains the `Token-Expired: true` header.

```
GET /api/v3/auth/accesstoken/refresh?Token=<token>&RefreshToken=<refresh token>
```

The response contains a new pair: `token` and `refreshToken`. A refresh token can be used only once, so save the new `refreshToken` each time. If you set a branch and a register when logging in, pass `BranchId` and `RegisterId` in the refresh request too: they are not carried over to the new token by themselves.

The login and password are sent in the request URL, so request tokens over HTTPS only.

## User token

For the user API, a token is issued for a user's login and password:

```
GET /api/user/v3/auth/accesstoken?Username=<login>&Password=<password>
GET /api/user/v3/auth/accesstoken/refresh?Token=<token>&RefreshToken=<refresh token>
```

The `requiredInfo` field in the response shows which user details are missing from the profile: first name, last name, birth date, address and others.

## API key

An API key suits integrations: it doesn't need an operator's login and password, and it doesn't have to be refreshed like a token. Keys are created and managed only through the API; Gizmo Manager has no settings for them.

1. Get an operator token as described above.
2. Create a key:

   ```
   POST /api/v3/apikeys
   Authorization: Bearer <token>
   Content-Type: application/json

   {
     "name": "Excel export",
     "type": 0,
     "expireTime": null
   }
   ```

   - `name` -- key name, so you can tell later what it is for. Up to 30 characters, unique, including among deleted keys. The name must not match an operator's login;
   - `type` -- key type. Use `0`. A key of type `1` gets `403` on all requests unless configured further;
   - `expireTime` -- date and time when the key expires, for example `2027-12-31T23:59:59`. `null` -- never expires.

3. The response contains the key and its ID:

   ```json
   {
     "version": null,
     "result": {
       "apiKey": "<key>",
       "id": 1
     },
     "httpStatusCode": 200,
     "message": null,
     "isError": false
   }
   ```

4. Send the key in the header of every request:

   ```
   X-API-KEY: <key>
   ```

The key can be viewed later in the key list, so access to the API with an operator token means access to all keys. Keep the key as safe as a password: in the integration settings, not in code that other people can see.

### What an API key can access

A type `0` key is intended for reading and exporting data: with it you can get lists and records of the operator API (users and user groups, invoices, products, hosts, applications and others) and create some records. You cannot create a user with a key: this requires an operator token.

Requests that require a specific operator permission in Gizmo are **not available** with a key (response `403`). For them, use the token of an operator who has the permission. These include:

- reports (`/api/v3/reports/...`);
- reservations, discounts, promotions, news and feeds;
- register transactions, receipts, logs, client tasks;
- most changes: editing and deleting users and products, writing settings, voiding invoices and accepting payments, managing computers and devices.

Current operator endpoints (`/api/v3/operators/current/...`) don't work with a key: a key has no operator.

### Managing keys

| Request {width=330px} | What it does {width=456px} |
|---|---|
| `GET /api/v3/apikeys` | List keys, including deleted ones. Active keys only -- `?IsDeleted=false` |
| `GET /api/v3/apikeys/{id}` | Get one key |
| `PUT /api/v3/apikeys/{id}/disable` | Disable a key |
| `PUT /api/v3/apikeys/{id}/enable` | Enable a key |
| `DELETE /api/v3/apikeys/{id}` | Delete a key |
| `PUT /api/v3/apikeys/{id}/undelete` | Restore a deleted key |

Requests with a disabled or deleted key get `401`. If a key is no longer needed or may have leaked, disable or delete it.

## Basic

To try out the API, you can send an operator's login and password right in the request. For example, with `curl`:

```bash
curl -u <login>:<password> "https://<server address>/api/v3/users?Pagination.Limit=10"
```

The permissions are the same as with this operator's token. For permanent integrations, use an API key.

## Real-time events

Browser apps cannot send their own headers when connecting to event hubs (SignalR). For hub connections, pass the token in the `access_token` query parameter (for `/api/events` and `/api/user/events`) or the key in the `api_key` query parameter.

The full list of authentication endpoints is in the reference: [Authentication and security](./api-reference/v3/auth.md).
