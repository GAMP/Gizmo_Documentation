---
title: Docker
order: 3
---

> [!WARNING]
>
> Установка базы данных в Docker предназначена только для тестирования. Для работы клуба используйте PostgreSQL, установленный на Windows или Linux.

Команда запускает PostgreSQL 18 в контейнере. Тег `18` указан явно, потому что тег `latest` уже указывает на более новую версию.

```bash
docker run --name gizmo-postgres -e POSTGRES_PASSWORD=<пароль> -p 5432:5432 -v pgdata:/var/lib/postgresql -d postgres:18
```

- `POSTGRES_PASSWORD` -- пароль пользователя `postgres`. Переменная обязательна.
- `-p 5432:5432` -- порт PostgreSQL, доступный на хосте Docker.
- `-v pgdata:/var/lib/postgresql` -- хранение данных вне контейнера. При пересоздании контейнера база сохранится.

Параметры для Gizmo Server: логин `postgres`, пароль из `POSTGRES_PASSWORD`, порт `5432`, тип базы `DbType` = `5`. См. раздел [«Подключение Gizmo Server к базе данных»](./../_index.md#подключение-gizmo-server-к-базе-данных).

