---
title: Debian
order: 2
---

PostgreSQL 18 устанавливается из официального репозитория PostgreSQL по [инструкции с сайта PostgreSQL](https://www.postgresql.org/download/linux/debian/). Команды выполняйте от пользователя с правами `sudo` или от `root`.

## Шаг 1. Подключите репозиторий PostgreSQL

```bash
sudo apt install -y postgresql-common
sudo /usr/share/postgresql-common/pgdg/apt.postgresql.org.sh
```

Если скрипт попросит подтверждение, нажмите <cmd text="Enter" />.

## Шаг 2. Установите PostgreSQL 18

```bash
sudo apt update
sudo apt install -y postgresql-18
```

## Шаг 3. Задайте пароль пользователю postgres

```bash
sudo -u postgres psql
```

В открывшейся консоли выполните команду, заменив `<пароль>` на свой:

```sql
ALTER USER postgres PASSWORD '<пароль>';
```

Выйдите командой `\q`.

Проверьте, что служба запущена:

```bash
sudo systemctl status postgresql
```

## Параметры для Gizmo Server

- Тип базы `DbType` -- `5`.
- Логин -- `postgres`, пароль -- заданный на шаге 3.
- Порт -- `5432`.

Строка подключения -- в разделе [«Подключение Gizmo Server к базе данных»](./../_index.md).

## Подключение с другого компьютера

По умолчанию PostgreSQL принимает только локальные подключения. Если Gizmo Server работает на другом компьютере:

1. В файле `/etc/postgresql/18/main/postgresql.conf` укажите:

   ```
   listen_addresses = '*'
   ```

2. В конец файла `/etc/postgresql/18/main/pg_hba.conf` добавьте строку с IP-адресом Gizmo Server:

   ```
   host    all    all    <IP Gizmo Server>/32    scram-sha-256
   ```

3. Перезапустите PostgreSQL:

   ```bash
   sudo systemctl restart postgresql
   ```

4. Откройте порт `5432` для адреса Gizmo Server, см. раздел [«Порты»](./../_index.md#порты).

## Подключение Gizmo Server к PostgreSQL

- **Gizmo Server на Windows** -- в [мастере настройки](./../../gizmo-server/windows/setup-wizard.md) на странице **Параметры базы данных** выберите тип базы **POSTGRE** и укажите адрес сервера базы данных, порт `5432`, пользователя `postgres` и пароль, заданный на шаге 3.
- **Gizmo Server на Debian** -- мастер настройки не используется. В файле `service.json` в папке Gizmo Server укажите `"DbType": 5` и строку подключения `Host=<адрес сервера>;Port=5432;Database=<имя базы>;Username=postgres;Password=<пароль>`. Полный пример -- в разделе [«Подключение Gizmo Server к базе данных»](./../_index.md). Если PostgreSQL на этом же сервере, укажите адрес `localhost`.
- **Gizmo Server в Docker** -- те же значения задаются переменными окружения, см. [«Docker»](./../../gizmo-server/docker.md).
