---
title: Docker
order: 3
---

Gizmo Server можно запустить в контейнере Docker на Linux или Windows. Образ опубликован на Docker Hub: `gizmopowered/gizmo-server`.

Перед запуском подготовьте базу данных -- см. раздел [«Базы данных»](./../databases/_index.md).

## Шаг 1. Загрузите образ

```bash
docker pull gizmopowered/gizmo-server:latest
```

## Шаг 2. Подготовьте внешнюю папку

Внешняя папка монтируется в контейнер в `/app/mount`. В ней хранятся пользовательские файлы, и она сохраняется при перезапуске и пересоздании контейнера.

Gizmo смотрит в эту папку при запуске: если в ней есть папки `skins`, `plugins` или файл `service.json`, сервер использует их вместо встроенных.

Контейнер работает от пользователя с UID `1654`. У него должны быть права на чтение и запись в эту папку. На Linux создайте папку и выдайте права:

```bash
sudo mkdir -p /opt/gizmo
sudo chown -R 1654:1654 /opt/gizmo
```

На Windows достаточно создать папку, например `C:\Gizmo`.

## Шаг 3. Запустите контейнер

Значения в угловых скобках замените на свои. В примере база PostgreSQL; для MS SQL укажите `DATABASE_TYPE=1` и строку подключения для MS SQL (см. ниже).

**Linux:**

```bash
docker run -d --name gizmo-server --restart unless-stopped \
  -p 8080:8080 -p 8081:8081 -p 44966:44966 \
  -e DATABASE_TYPE=5 \
  -e "CONNECTION_STRING=Host=<адрес сервера>;Port=5432;Database=<имя базы>;Username=<логин>;Password=<пароль>" \
  -v /opt/gizmo:/app/mount \
  gizmopowered/gizmo-server:latest
```

**Windows (PowerShell):**

```powershell
docker run -d --name gizmo-server --restart unless-stopped `
  -p 8080:8080 -p 8081:8081 -p 44966:44966 `
  -e DATABASE_TYPE=5 `
  -e "CONNECTION_STRING=Host=<адрес сервера>;Port=5432;Database=<имя базы>;Username=<логин>;Password=<пароль>" `
  -v C:\Gizmo:/app/mount `
  gizmopowered/gizmo-server:latest
```

Проверить, что контейнер запущен, и посмотреть журнал:

```bash
docker ps
docker logs gizmo-server
```

## Шаг 4. Откройте Gizmo Manager

В браузере откройте `http://<IP хоста>:8080/apps/manager` или `https://<IP хоста>:8081/apps/manager`. Если порты опубликованы на другие порты хоста, укажите их.

Затем привяжите сервер к аккаунту Gizmo: **Настройки -> Организация -> Подписка**. Подробнее -- в статье [«Подписка»](./../../../../configure/organization/subscription.md).

## Порты

Внутри контейнера Gizmo Server использует порты `8080` (HTTP), `8081` (HTTPS) и `44966` (подключение Gizmo Client, необязательный). Снаружи их можно опубликовать на любые свободные порты хоста: в `-p <порт хоста>:<порт контейнера>` меняется только левое значение. Если порты хоста свободны, оставьте те же.

Как ограничить доступ к портам -- в разделе [«Порты»](./../databases/_index.md#порты).

## Переменные окружения

| Переменная {width=230px} | Что указать {width=556px} |
|---|---|
| `DATABASE_TYPE` | Тип базы данных: `5` -- PostgreSQL, `1` -- Microsoft SQL Server Express. Те же значения, что и `DbType` в `service.json` |
| `CONNECTION_STRING` | Строка подключения к базе данных, см. ниже |
| `MOUNT_POINT` | Папка для внешних файлов внутри контейнера. По умолчанию `mount`, то есть `/app/mount`. Менять не нужно |
| `ASPNETCORE_HTTP_PORTS` | HTTP-порт внутри контейнера. По умолчанию `8080`. Менять не нужно |

Остальные переменные (`PATH`, `APP_UID`, `DOTNET_RUNNING_IN_CONTAINER`, `DOTNET_VERSION`, `ASPNET_VERSION`, `CONTAINER_ID`) задаёт сам образ. Их не меняйте.

## Строка подключения

- PostgreSQL (`DATABASE_TYPE=5`):

  ```
  Host=<адрес сервера>;Port=5432;Database=<имя базы>;Username=<логин>;Password=<пароль>
  ```

- Microsoft SQL Server Express (`DATABASE_TYPE=1`):

  ```
  Data Source=<адрес сервера>,1433;Initial Catalog=<имя базы>;User ID=<логин>;Password=<пароль>;Trust Server Certificate=True
  ```

Вход по учётной записи Windows (`Integrated Security=True`) в контейнере не работает -- используйте логин и пароль SQL Server.

Если база запущена на этом же хосте, в том числе в другом контейнере, укажите в строке подключения IP-адрес хоста, а не `localhost`: для контейнера `localhost` -- это он сам.

Имя базы, которой ещё нет на сервере, Gizmo создаст сам.

## Обновление

Данные Gizmo хранятся в базе и во внешней папке, поэтому контейнер можно пересоздать без потери данных:

```bash
docker pull gizmopowered/gizmo-server:latest
docker stop gizmo-server
docker rm gizmo-server
```

После этого запустите контейнер той же командой, что и в шаге 3.
