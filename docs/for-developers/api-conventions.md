---
title: API Conventions
order: 1.2
---

## Data format

Data is sent as JSON. For requests with a body, set the `Content-Type: application/json` header.

The server also supports MessagePack, a compact binary format. To get a response in it, send the `Accept: application/x-msgpack` header.

Dates use the ISO 8601 format, for example `2026-12-01T00:00:00`.

## Response format

A successful response comes in a wrapper. The data itself is in the `result` field:

```json
{
  "version": null,
  "result": { ... },
  "httpStatusCode": 200,
  "message": null,
  "isError": false
}
```

The reference and Scalar show only the contents of `result`, without the wrapper.

## Paging

Endpoints that return lists return the data in pages. Paging parameters:

| Parameter {width=230px} | What it sets {width=556px} |
|---|---|
| `Pagination.Limit` | How many records to return per request. Default -- `10`; `-1` -- no limit |
| `Pagination.SortBy` | The field to sort by, for example `Username`. Default -- `Id` |
| `Pagination.IsAsc` | Sort order: `true` -- ascending (default), `false` -- descending |
| `Pagination.Cursor` | The cursor of the page to get |

The response to such a request:

```json
{
  "version": null,
  "result": {
    "data": [ ... ],
    "nextCursor": "eyJpZCI6NCwibmFtZSI6IklkIiwidmFsdWUiOiI0IiwiaXNGb3J3YXJkIjp0cnVlLCJpc0FzYyI6dHJ1ZX0=",
    "prevCursor": null
  },
  "httpStatusCode": 200,
  "message": null,
  "isError": false
}
```

- `data` -- records of the current page;
- `nextCursor` and `prevCursor` -- cursors of the next and previous pages. If `nextCursor` is `null`, this is the last page.

To get the next page, repeat the same request and pass the `nextCursor` value as is in the `Pagination.Cursor` parameter. The cursor can contain `=` and `+` characters, so URL-encode it. An example loop over all pages is in [API Examples](./api-examples.md#export-invoices-for-a-period).

Some endpoints return a list in a different form: `data`, the total number of records `totalItems` and the number of pages `totalPages`. The reference shows which form a response has. For such lists, the page is set with other parameters: `Pagination.PageNumber` -- page number (default `1`) and `Pagination.PageSize` -- records per page (default `10`, `-1` -- no limit).

## Filters

Lists can be filtered with query parameters. Each endpoint has its own set of filters. For example, the invoice list (`GET /api/v3/invoices`) has the period `DateFrom` and `DateTo`, the user `UserId`, the operator `OperatorId` and the branch `BranchId`. The full list of parameters is in the [reference](./api-reference/_index.md).

To select deleted or disabled records, use the `IsDeleted` and `IsDisabled` parameters if the endpoint has them.

The `Expand` parameter adds nested data that comes empty by default. Set it to a model field name: for example, for invoices `Expand=invoicePayments` adds the invoice payments. You can specify the parameter several times: `?Expand=<field>&Expand=<field>`. It is case-insensitive, and unknown values are skipped without an error.

## Errors

| Code {width=150px} | What it means {width=636px} |
|---|---|
| `200` | The request succeeded |
| `400` | Bad request, or the record was not found. Details are in the response body, see below |
| `401` | No authentication; the token has expired or is invalid; or the key is disabled or deleted. The response body is empty, except for a token request with a wrong login or password; the `WWW-Authenticate` header lists the authentication methods. See [API Authentication](./api-auth.md) |
| `403` | Not enough permissions. For example, some endpoints are not available with an API key, see [What an API key can access](./api-auth.md#what-an-api-key-can-access) |
| `404` | No such path |
| `500` | Server error. If it keeps happening, contact [support](./../about/support.md) |

For a `400` error, the response body describes it. The error type is in the `errorCodeTypeReadable` field, for example `ValidationError` -- invalid parameters, `EntityNotFound` -- no record with this ID. An example response to a request with an invalid date:

```json
{
  "httpStatusCode": 400,
  "message": "One or more validation errors occurred.",
  "isError": true,
  "errorCodeType": 21,
  "errorCodeTypeReadable": "ValidationError",
  "errorCode": null,
  "errorCodeReadable": null,
  "errors": [
    {
      "ErrorType": 2,
      "Error": {
        "PropertyName": "DateFrom",
        "Messages": ["The value 'notadate' is not valid for DateFrom."]
      }
    }
  ]
}
```
