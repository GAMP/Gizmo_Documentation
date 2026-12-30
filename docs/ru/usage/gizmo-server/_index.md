---
title: Gizmo Server
order: 3.2
searchPhrases:
  - service.json
  - Логи сервера
  - GizmoService
---

Gizmo Server -- центр системы: к нему подключаются Gizmo Client на ПК клуба, Gizmo Manager и Gizmo Companion, а все данные хранятся в его базе. После установки сервер должен работать постоянно, пока открыт клуб. В разделе описано, как работает сервер, где лежат его настройки и логи и какие инструменты его обслуживают.

Как установить сервер -- см. [«Windows»](./../../instalation/gizmo/self-hosted/gizmo-server/windows/_index.md), [«Debian»](./../../instalation/gizmo/self-hosted/gizmo-server/debian/_index.md) или [«Docker»](./../../instalation/gizmo/self-hosted/gizmo-server/docker.md).

## Как работает сервер

**Windows.** Сервер работает в одном из двух режимов:

-  **служба** -- служба `GizmoService` (в списке служб Windows -- **Gizmo Service**) запускается вместе с Windows и работает в фоне. Устанавливается в [ConfigurationTool](./configuration-tool.md);

-  **консоль** -- `GizmoService.exe` работает в окне консоли, например после запуска ярлыком **Gizmo Server** на рабочем столе. Сервер работает, пока открыто окно.

Чем отличаются режимы -- см. [«Режимы работы сервера»](./run-modes.md).

На одном ПК может работать только одна копия сервера: пока запущена служба, сервер не запустится в режиме консоли, и наоборот. Кроме того, сервер не запускается на ПК, где работает Gizmo Client.

**Linux.** Сервер работает как служба systemd -- `gizmo.service`, если устанавливали по инструкции. Управление -- через `systemctl`: `sudo systemctl restart gizmo.service`, `sudo systemctl status gizmo.service`.

**Docker.** Сервер работает в контейнере, управление -- командами Docker: `docker restart gizmo-server`, `docker stop gizmo-server`.

Как перезапустить сервер, не прерывая игру гостей, -- см. [«Как перезапустить сервер Gizmo»](./../../tutorials/operations/server-restart.md).

## Файл настроек service.json

В `service.json` хранится только то, что нужно серверу для запуска:

-  `Service` -> `Database` -- тип базы (`DbType`) и строка подключения (`DbConnectionString`);

-  `Service` -> `Network` -- адрес (`BindIpAddress`, по умолчанию все адреса) и порт (`BindPort`, по умолчанию 44966) для подключения Gizmo Client по TCP. Здесь же размер очереди подключений (`Backlog`) и настройки TCP keep-alive (`KeepAlive...`); обычно их не меняют. В Docker сервер внутри контейнера всегда использует порт 44966, что бы ни было указано в `BindPort`.

Остальные настройки, включая порты HTTP и HTTPS, хранятся в базе и меняются в Gizmo Manager -- см. [«Сеть»](./../../configure/server/network.md).

Где лежит файл:

-  **Windows** -- в папке сервера, `C:\Program Files\NETProjects\Gizmo Server\service.json`. Файл создаёт [мастер настройки](./../../instalation/gizmo/self-hosted/gizmo-server/windows/setup-wizard.md) в ConfigurationTool.

-  **Linux** -- в папке сервера, `/opt/gizmo-service/service.json`, если устанавливали по инструкции.

-  **Docker** -- во внешней папке, подключённой к `/app/mount`. Если файла нет и задана переменная `CONNECTION_STRING`, сервер создаёт файл при первом запуске на её основе. Переменная `DATABASE_TYPE` необязательна; без неё тип базы -- PostgreSQL.

Сервер читает `service.json` только при запуске. После изменения файла перезапустите сервер. Примеры настроек базы -- см. [«Подключение Gizmo Server к базе данных»](./../../instalation/gizmo/self-hosted/databases/_index.md).

## Логи

Сервер сам пишет лог в файлы, в том числе когда работает как служба Windows. Файлы лежат в папке `logs`:

-  **Windows** -- `C:\Program Files\NETProjects\Gizmo Server\logs`;

-  **Linux** -- `/opt/gizmo-service/logs`, если устанавливали по инструкции;

-  **Docker** -- папка `logs` во внешней папке, подключённой к `/app/mount`.

Каждый день начинается новый файл `server-<дата>.log`, один файл -- до 50 МБ, хранятся они 30 дней. Если поддержка просит лог, отправьте все файлы за тот день, когда возникла проблема.

Те же сообщения видны и без файлов: в окне сервера, если он запущен в режиме консоли Windows; на Linux -- `sudo journalctl -u gizmo.service`; в Docker -- `docker logs gizmo-server`.

Настройки лога хранятся в файле `logging.json` рядом с папкой `logs`. Сервер создаёт его при первом запуске, а правки применяет за несколько секунд, без перезапуска. Чтобы собрать подробный лог для поддержки, найдите в файле поток `Technical` и замените в его поле `Level` значение `Information` на `Debug`. Когда лог собран, верните прежнее значение.

Параметры запуска `--log-to-file`, `--log-level` и `--log-to-console` действуют, только пока файла `logging.json` нет.

Если в режиме консоли сервер остановился из-за критической ошибки, окно не закрывается: ошибка остаётся на экране, пока вы не нажмёте Enter.

События самого клуба -- ошибки клиентских ПК, действия операторов, запуски скриптов -- смотрите в разделе [«Журналы»](./../gizmo-manager/logs.md) в Gizmo Manager.

## В этом разделе

-  [«Режимы работы сервера»](./run-modes.md) -- служба или консоль в Windows.

-  [«Конфигуратор сервера»](./configuration-tool.md) -- управление службой, подключение к базе, резервные копии и инструменты для экстренных случаев.
