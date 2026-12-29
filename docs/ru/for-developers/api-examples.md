---
title: Примеры использования API
order: 1.3
---

Примеры показаны для `curl` (Linux, macOS, Windows 10 и новее) и PowerShell. Значения в угловых скобках замените на свои. Как получить токен и API-ключ -- в статье [«Авторизация в API»](./api-auth.md).

Данные ответа лежат в поле `result`, см. [«Формат ответа»](./api-conventions.md#формат-ответа).

## Получить токен оператора

**curl:**

```bash
curl "https://<адрес сервера>/api/v3/auth/accesstoken?Username=<логин>&Password=<пароль>"
```

**PowerShell:**

```powershell
$server = "https://<адрес сервера>"
$auth = Invoke-RestMethod "$server/api/v3/auth/accesstoken?Username=<логин>&Password=<пароль>"
$tokenHeaders = @{ Authorization = "Bearer $($auth.result.token)" }
```

## Создать API-ключ

**curl:**

```bash
curl -X POST "https://<адрес сервера>/api/v3/apikeys" \
  -H "Authorization: Bearer <токен>" \
  -H "Content-Type: application/json" \
  -d '{"name": "Excel export", "type": 0, "expireTime": null}'
```

**PowerShell** (после примера выше):

```powershell
$body = @{ name = "Excel export"; type = 0; expireTime = $null } | ConvertTo-Json
$key = Invoke-RestMethod "$server/api/v3/apikeys" -Method Post -Headers $tokenHeaders -ContentType "application/json; charset=utf-8" -Body ([Text.Encoding]::UTF8.GetBytes($body))
$key.result.apiKey
```

Сохраните ключ в настройках своей интеграции. Дальше в примерах используется API-ключ:

```powershell
$server = "https://<адрес сервера>"
$headers = @{ "X-API-KEY" = "<ключ>" }
```

## Выгрузить список гостей

**curl:**

```bash
curl -H "X-API-KEY: <ключ>" "https://<адрес сервера>/api/v3/users?Pagination.Limit=100"
```

**PowerShell** -- выгрузка в файл CSV, который открывается в Excel:

```powershell
$users = Invoke-RestMethod "$server/api/v3/users?Pagination.Limit=100" -Headers $headers
$users.result.data | ForEach-Object { $_.Model } |
  Select-Object Id, Username, FirstName, LastName, Email, MobilePhone, RegistrationDate |
  Export-Csv users.csv -NoTypeInformation -Encoding UTF8 -UseCulture
```

Запись гостя в ответе вложенная: тип записи `Type` (`0` -- гость с учётной записью, `1` -- гостевой вход) и данные гостя `Model`. Поэтому в команде сначала берутся данные из `Model`.

Параметр `-UseCulture` ставит разделитель столбцов из региональных настроек Windows, чтобы Excel сразу разложил данные по столбцам.

Если гостей больше 100, запросите следующие страницы, как в примере со счетами ниже.

## Выгрузить счета за период

Пример выгружает все счета за декабрь 2026 года страница за страницей и сохраняет их в CSV.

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

**curl** -- первая страница:

```bash
curl -H "X-API-KEY: <ключ>" "https://<адрес сервера>/api/v3/invoices?DateFrom=2026-12-01T00:00:00&DateTo=2026-12-31T23:59:59&Pagination.Limit=100"
```

Строки счёта приходят в поле `invoiceLines`. Чтобы получить и оплаты счёта, добавьте к запросу `&Expand=invoicePayments`. Отменённые счета отбираются параметром `IsVoided`, счета одного гостя -- параметром `UserId`.

## Получить финансовый отчёт

Отчёты недоступны по API-ключу, для них нужен токен оператора или Basic. У оператора должно быть право **Доступ** в группе **Отчеты**, иначе сервер ответит `403`.

**curl:**

```bash
curl -u <логин>:<пароль> "https://<адрес сервера>/api/v3/reports/financial?DateFrom=2026-12-01T00:00:00&DateTo=2026-12-31T23:59:59"
```

**PowerShell** (с токеном из первого примера):

```powershell
$report = Invoke-RestMethod "$server/api/v3/reports/financial?DateFrom=2026-12-01T00:00:00&DateTo=2026-12-31T23:59:59" -Headers $tokenHeaders
$report.result
```

Остальные отчёты -- обзор, загрузка компьютеров, топ гостей, продажи товаров, Z-отчёт и другие -- в справочнике: [«Отчёты и журналы»](./api-reference/v3/reports.md).

## Если сервер использует самоподписанный сертификат

Если сертификат сервера не подписан доверенным центром, `curl` и PowerShell откажутся подключаться по HTTPS. Для проверки в локальной сети добавьте к `curl` ключ `-k`, а в PowerShell 7 -- параметр `-SkipCertificateCheck`. Для постоянной работы установите на сервер доверенный сертификат.
