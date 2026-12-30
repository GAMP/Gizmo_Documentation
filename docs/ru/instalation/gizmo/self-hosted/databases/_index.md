---
title: Базы данных
order: 0.8
---

Для запуска Self-hosted версии Gizmo Server потребуется установленная база данных. Gizmo Server поддерживает следующие СУБД:

- [PostgreSQL](./postgresql/_index.md)
- [Microsoft SQL](./microsoft-sql/_index.md)

Для локальной установки на Windows рекомендуем Microsoft SQL Server Express.

База данных может быть установлена на том же хосте, что и Gizmo Server, или на отдельном внешнем сервере. Установка возможна на Windows, Linux и в Docker.

> [!WARNING]
>
> Установка базы данных в Docker предназначена только для тестирования. Для работы клуба используйте Windows или Linux.

## Подключение Gizmo Server к базе данных

Подключение задаётся одним из двух способов:

1. В мастере настройки Gizmo Server (ConfigurationTool) -- рекомендуемый вариант на Windows.
2. Вручную, в файле `service.json` в папке Gizmo Server. Для Gizmo Server в Docker те же значения задаются переменными окружения, см. [«Docker»](./../gizmo-server/docker.md).

Пример `service.json` для PostgreSQL, значения в угловых скобках замените на свои:

```json
{
  "Service": {
    "Network": {
      "BindIpAddress": "0.0.0.0",
      "BindPort": 44966
    },
    "Database": {
      "DbType": 5,
      "DbConnectionString": "Host=<адрес сервера>;Port=5432;Database=<имя базы>;Username=<логин>;Password=<пароль>"
    }
  }
}
```

Если база требует шифрованного подключения (так обычно настроены облачные базы), добавьте в строку подключения `SslMode=Require;`.

Для Microsoft SQL Server Express строка подключения зависит от того, где установлена база:

- **На том же Windows-компьютере, что и Gizmo Server** -- вход по учётной записи Windows, без логина и пароля:

  ```
  Data Source=localhost\SQLEXPRESS;Initial Catalog=<имя базы>;Integrated Security=True;Trust Server Certificate=True
  ```
- **На другом компьютере, на Linux или в Docker** -- вход по логину и паролю SQL Server:

  ```
  Data Source=<адрес сервера>,1433;Initial Catalog=<имя базы>;User ID=<логин>;Password=<пароль>;Trust Server Certificate=True
  ```

В `service.json` обратную косую черту нужно удвоить: `localhost\\SQLEXPRESS`.

> [!IMPORTANT]
>
> Параметр `DbType` должен соответствовать типу базы: `5` -- PostgreSQL, `2` -- Microsoft SQL Server. Мастер настройки может записать для Microsoft SQL Server значение `1` -- это тоже допустимое значение для MS SQL. С неверным значением сервер не подключится к базе.

Для создания новой базы укажите имя базы, которой ещё нет на сервере. Gizmo создаст её сам при первом запуске, создавать базу вручную не нужно. Для этого у логина базы данных должно быть право создавать базы: в Microsoft SQL Server -- роль **dbcreator** или **sysadmin**, в PostgreSQL -- `CREATEDB` (у суперпользователя `postgres` оно уже есть).

## Порты

Ниже порты по умолчанию.

| Что {width=210px} | Порт {width=150px} | Где открыть {width=426px} |
|---|---|---|
| PostgreSQL | 5432 | На сервере базы данных, для адреса Gizmo Server |
| Microsoft SQL Server | 1433 | На сервере базы данных, для адреса Gizmo Server |
| Gizmo Server -- веб | 80 (HTTP), 443 (HTTPS) | На компьютере с Gizmo Server: Gizmo Manager, подключение клиентов по WS/WSS, регистрация, восстановление пароля и достижения в оболочке |
| Gizmo Server -- клиенты | 44966 (`BindPort`) | На компьютере с Gizmo Server. Нужен клиентам, которые находят сервер автоматически или подключаются по TCP. Если все ПК подключены по WS/WSS, не нужен |
| Gizmo Server -- mDNS | UDP 5353 | На ПК с Gizmo Server: клиенты находят сервер по имени `gizmo.local` |
| Gizmo Server в Docker | 8080 (HTTP), 8081 (HTTPS), 44966 | На хосте Docker, см. [«Docker»](./../gizmo-server/docker.md) |

Порты 80 и 443 могли изменить: текущие указаны в **Настройки -> Сервер -> Сеть**. Как узнать, по какому порту подключён клиентский ПК, -- в статье [«Сеть»](./../../../../configure/server/network.md#протокол-и-порты-доступа).

Если база данных и Gizmo Server установлены на одном компьютере, порт базы открывать не нужно.

### Как открыть и закрыть порт

Открывайте порт только для того адреса, которому он нужен, -- например, порт базы только для IP-адреса Gizmo Server. Ненужные порты закрывайте. В примерах ниже порт `5432` и адрес Gizmo Server; подставьте свои значения.

**Windows** -- в PowerShell от имени администратора:

```powershell
# открыть
New-NetFirewallRule -DisplayName "Gizmo DB" -Direction Inbound -Protocol TCP -LocalPort 5432 -RemoteAddress <IP Gizmo Server> -Action Allow
# закрыть
Remove-NetFirewallRule -DisplayName "Gizmo DB"
```

**Linux (Debian)** -- с помощью `ufw`:

```bash
sudo apt install ufw
sudo ufw allow OpenSSH
sudo ufw allow from <IP Gizmo Server> to any port 5432 proto tcp
sudo ufw enable
# закрыть
sudo ufw delete allow from <IP Gizmo Server> to any port 5432 proto tcp
```

> [!WARNING]
>
> Если вы подключены к серверу по SSH, выполните `sudo ufw allow OpenSSH` до `sudo ufw enable`, иначе потеряете доступ к серверу.
>
> Порты, опубликованные контейнерами Docker (`-p`), работают в обход `ufw`. Чтобы ограничить доступ к ним, публикуйте порт только на нужный адрес или используйте брандмауэр вне хоста.
