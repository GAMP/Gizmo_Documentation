---
title: API Examples
order: 1.3
---

The examples are given for `curl` (Linux, macOS, Windows 10 and later) and PowerShell. Replace the values in angle brackets with your own. How to get a token and an API key -- see [API Authentication](./api-auth.md).

The response data is in the `result` field, see [Response format](./api-conventions.md#response-format).

## Get an operator token

**curl:**

```bash
curl "https://<server address>/api/v3/auth/accesstoken?Username=<login>&Password=<password>"
```

**PowerShell:**

```powershell
$server = "https://<server address>"
$auth = Invoke-RestMethod "$server/api/v3/auth/accesstoken?Username=<login>&Password=<password>"
$tokenHeaders = @{ Authorization = "Bearer $($auth.result.token)" }
```

## Create an API key

**curl:**

```bash
curl -X POST "https://<server address>/api/v3/apikeys" \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"name": "Excel export", "type": 0, "expireTime": null}'
```

**PowerShell** (after the example above):

```powershell
$body = @{ name = "Excel export"; type = 0; expireTime = $null } | ConvertTo-Json
$key = Invoke-RestMethod "$server/api/v3/apikeys" -Method Post -Headers $tokenHeaders -ContentType "application/json; charset=utf-8" -Body ([Text.Encoding]::UTF8.GetBytes($body))
$key.result.apiKey
```

Save the key in your integration settings. The examples below use the API key:

```powershell
$server = "https://<server address>"
$headers = @{ "X-API-KEY" = "<key>" }
```

## Export the user list

**curl:**

```bash
curl -H "X-API-KEY: <key>" "https://<server address>/api/v3/users?Pagination.Limit=100"
```

**PowerShell** -- export to a CSV file that opens in Excel:

```powershell
$users = Invoke-RestMethod "$server/api/v3/users?Pagination.Limit=100" -Headers $headers
$users.result.data | ForEach-Object { $_.Model } |
  Select-Object Id, Username, FirstName, LastName, Email, MobilePhone, RegistrationDate |
  Export-Csv users.csv -NoTypeInformation -Encoding UTF8 -UseCulture
```

A user record in the response is nested: the record type `Type` (`0` -- user with an account, `1` -- guest) and the user data `Model`. That is why the command takes the data from `Model` first.

The `-UseCulture` parameter uses the list separator from the Windows regional settings, so Excel splits the data into columns right away.

If there are more than 100 users, request the next pages as in the invoice example below.

## Export invoices for a period

The example exports all invoices for December 2026 page by page and saves them to CSV.

**PowerShell:**

```powershell
$query = "DateFrom=2026-12-01T00:00:00&DateTo=2026-12-31T23:59:59&Pagination.Limit=100"
$invoices = @()
$cursor = $null
do {
  $url = "$server/api/v3/invoices?$query"
  if ($cursor) { $url += "&Pagination.Cursor=" + [uri]::EscapeDataString($cursor) }
  $page = Invoke-RestMethod $url -Headers $headers
  $invoices += $page.result.data
  $cursor = $page.result.nextCursor
} while ($cursor)

$invoices |
  Select-Object id, date, userId, operatorId, status, subTotal, taxTotal, total, outstanding, isVoided |
  Export-Csv invoices.csv -NoTypeInformation -Encoding UTF8 -UseCulture
```

**curl** -- the first page:

```bash
curl -H "X-API-KEY: <key>" "https://<server address>/api/v3/invoices?DateFrom=2026-12-01T00:00:00&DateTo=2026-12-31T23:59:59&Pagination.Limit=100"
```

Invoice lines come in the `invoiceLines` field. To get the invoice payments as well, add `&Expand=invoicePayments` to the request. Use the `IsVoided` parameter to select voided invoices and `UserId` to select one user's invoices.

## Get the financial report

Reports are not available with an API key; they need an operator token or Basic. The operator must have the **Access** permission in the **Reports** group, otherwise the server responds with `403`.

**curl:**

```bash
curl -u <login>:<password> "https://<server address>/api/v3/reports/financial?DateFrom=2026-12-01T00:00:00&DateTo=2026-12-31T23:59:59"
```

**PowerShell** (with the token from the first example):

```powershell
$report = Invoke-RestMethod "$server/api/v3/reports/financial?DateFrom=2026-12-01T00:00:00&DateTo=2026-12-31T23:59:59" -Headers $tokenHeaders
$report.result
```

The other reports -- overview, host usage, top users, product sales, Z report and more -- are in the reference: [Reports and logs](./api-reference/v3/reports.md).

## If the server uses a self-signed certificate

If the server certificate is not signed by a trusted authority, `curl` and PowerShell refuse to connect over HTTPS. For testing on a local network, add the `-k` option to `curl` or the `-SkipCertificateCheck` parameter in PowerShell 7. For permanent use, install a trusted certificate on the server.
