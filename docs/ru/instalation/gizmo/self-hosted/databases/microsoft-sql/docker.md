---
title: Docker
order: 3
---

> [!WARNING]
>
> Установка базы данных в Docker предназначена только для тестирования. Для работы клуба используйте Microsoft SQL Server Express, установленный на Windows или Linux.

Команда запускает Microsoft SQL Server 2025 в контейнере. Пароль `sa` должен соответствовать требованиям SQL Server: не короче 8 символов и содержать символы минимум трёх групп (заглавные, строчные буквы, цифры, символы).

```bash
docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=<пароль>" -e "MSSQL_PID=Express" -p 1433:1433 -v mssql-data:/var/opt/mssql -d mcr.microsoft.com/mssql/server:2025-latest
```

- `ACCEPT_EULA=Y` -- принятие лицензионного соглашения, обязательно.
- `MSSQL_SA_PASSWORD` -- пароль пользователя `sa`.
- `MSSQL_PID=Express` -- редакция Express.
- `-p 1433:1433` -- порт SQL Server на хосте Docker.
- `-v mssql-data:/var/opt/mssql` -- хранение данных вне контейнера. При пересоздании контейнера база сохранится.

Параметры для Gizmo Server: логин `sa`, пароль из `MSSQL_SA_PASSWORD`, порт `1433`, тип базы `DbType` = `1`. Так как Gizmo Server подключается к SQL Server по логину, в строке подключения не используйте `Integrated Security=True`. См. раздел [«Подключение Gizmo Server к базе данных»](./../_index.md#подключение-gizmo-server-к-базе-данных).
