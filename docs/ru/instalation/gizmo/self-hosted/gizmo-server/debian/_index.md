---
title: Debian
order: 1.5
---

Gizmo Server на Linux устанавливается на Debian. Дистрибутив для Linux выдаётся по запросу: обратитесь в техподдержку, и вам передадут архив и ключ доступа к нему.

Перед установкой сервера установите базу данных: [PostgreSQL](./../../databases/postgresql/debian.md) или [Microsoft SQL Server Express](./../../databases/microsoft-sql/debian.md). База может работать на этом же сервере или на отдельном.

## Системные требования

- **Операционная система** -- Debian 12.
- **Процессор** -- Intel Core i3 8-го поколения или лучше.
- **Память** -- 8 ГБ DDR4.
- **Диск** -- 40 ГБ SSD NVMe.

## Шаг 1. Подготовьте систему

Команды выполняйте от пользователя с правами `sudo` или от `root`.

Обновите систему и её компоненты:

```bash
sudo apt update
sudo apt upgrade -y
```

Установите архиватор и текстовый редактор:

```bash
sudo apt install -y zip unzip nano
```

Установите .NET. Эти команды выполняйте **без** `sudo`, от того пользователя, от которого будет работать Gizmo: .NET установится в его домашнюю папку (`~/.dotnet`), и путь в файле службы на шаге 3 будет верным.

```bash
wget https://dot.net/v1/dotnet-install.sh -O dotnet-install.sh
chmod +x ./dotnet-install.sh
./dotnet-install.sh --channel 10.0 --runtime aspnetcore
```

## Шаг 2. Установите Gizmo

1. Получите у техподдержки архив `gizmo-service.zip`.
2. Разархивируйте его. При распаковке система попросит ввести ключ доступа к архиву -- его также предоставляет техподдержка.

   ```bash
   unzip gizmo-service.zip
   ```
3. Переместите программу в папку `/opt`:

   ```bash
   sudo mv gizmo-service /opt/
   ```
4. Если Gizmo будет работать не от `root`, сделайте этого пользователя владельцем папки (вместо `USERNAME` -- его логин):

   ```bash
   sudo chown -R USERNAME:USERNAME /opt/gizmo-service
   ```
5. Откройте файл конфигурации:

   ```bash
   sudo nano /opt/gizmo-service/service.json
   ```
6. В разделе `Database` укажите параметры подключения к базе:
   - `{SERVER}` -- DNS-имя или IP-адрес сервера базы данных;
   - `{PORT}` -- порт сервера базы данных;
   - `{DB_NAME}` -- имя базы данных;
   - `{DB_LOGIN}` -- логин для доступа к базе данных;
   - `{DB_PASSWORD}` -- пароль для доступа к базе данных.

   Проверьте `DbType`: `5` -- PostgreSQL, `2` -- MS SQL Server Express. Примеры строк подключения -- в разделе [«Подключение Gizmo Server к базе данных»](./../../databases/_index.md).

Не забудьте сохранить изменения: в `nano` -- <cmd text="Ctrl+O" />, <cmd text="Enter" />, затем выход <cmd text="Ctrl+X" />.

## Шаг 3. Добавьте Gizmo в автозагрузку

Gizmo запускается как служба systemd. Создайте файл службы:

```bash
sudo nano /etc/systemd/system/gizmo.service
```

Вставьте содержимое в зависимости от пользователя, от которого работает сервер.

Если используется пользователь `root`:

```ini
[Unit]
Description=GizmoService
After=network.target

[Service]
ExecStart=/root/.dotnet/dotnet GizmoService.dll
Restart=always
User=root
WorkingDirectory=/opt/gizmo-service/

[Install]
WantedBy=multi-user.target
```

Если используется другой пользователь, замените `USERNAME` на его логин:

```ini
[Unit]
Description=GizmoService
After=network.target

[Service]
ExecStart=/home/USERNAME/.dotnet/dotnet GizmoService.dll
Restart=always
User=USERNAME
AmbientCapabilities=CAP_NET_BIND_SERVICE
WorkingDirectory=/opt/gizmo-service/

[Install]
WantedBy=multi-user.target
```

Строка `AmbientCapabilities=CAP_NET_BIND_SERVICE` позволяет серверу открыть порты 80 и 443 без прав `root`. Без неё сервер не сможет открыть эти порты, и служба будет перезапускаться по кругу.

Сохраните файл и активируйте службу:

```bash
sudo systemctl daemon-reload
sudo systemctl enable gizmo.service
sudo systemctl start gizmo.service
```

Проверить статус службы можно командой:

```bash
sudo systemctl status gizmo.service
```

Какие порты нужны серверу и как их открыть -- в разделе [«Порты»](./../../databases/_index.md#порты).

## Шаг 4. Привяжите сервер к аккаунту

Откройте Gizmo Manager в браузере по IP-адресу сервера: `https://<IP сервера>/apps/manager/signin`. Подробнее -- в статье [«Gizmo Manager»](./../../../../gizmo-manager.md).

По умолчанию сервер использует для HTTPS самоподписанный сертификат, поэтому браузер покажет предупреждение о безопасности. Как установить свой сертификат -- в инструкции [«Как установить SSL-сертификат на сервер»](./../../../../../tutorials/client-shell/ssl-certificate.md).

Привязка к аккаунту Gizmo выполняется в Gizmo Manager: **Настройки -> Организация -> Подписка**. Подробнее -- в статье [«Подписка»](./../../../../../configure/organization/subscription.md).
