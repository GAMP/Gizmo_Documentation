---
title: Debian
order: 2
---

Microsoft SQL Server 2025 Express устанавливается на Debian 12 по инструкции Microsoft для Ubuntu, из репозитория для Ubuntu 24.04. Редакция Express бесплатна. У неё есть ограничения, но для большинства клубов они не важны.

Установку выполняйте от `root`. Переключиться на `root`:

```bash
sudo -i
```

Если вы изначально работали не под `root`, после установки вернитесь к своему пользователю командой `exit`.

## Шаг 1. Подключите репозиторий Microsoft

```bash
apt-get update
apt-get install -y curl gpg
curl -fsSL https://packages.microsoft.com/keys/microsoft.asc | gpg --batch --yes --dearmor -o /usr/share/keyrings/microsoft-prod.gpg
curl -fsSL https://packages.microsoft.com/config/ubuntu/24.04/mssql-server-2025.list | tee /etc/apt/sources.list.d/mssql-server-2025.list
```

## Шаг 2. Установите SQL Server

```bash
apt-get update
apt-get install -y mssql-server
```

## Шаг 3. Настройте SQL Server

```bash
/opt/mssql/bin/mssql-conf setup
```

В мастере выберите редакцию **Express** и задайте пароль пользователя `sa`. Пароль должен быть не короче 8 символов и содержать символы минимум трёх групп: заглавные буквы, строчные буквы, цифры и символы.

Проверьте, что служба запущена:

```bash
systemctl status mssql-server --no-pager
```

## Параметры для Gizmo Server

- Тип базы `DbType` -- `1`.
- Логин -- `sa`, пароль -- заданный на шаге 3.
- Порт -- `1433`.

Строка подключения -- в разделе [«Подключение Gizmo Server к базе данных»](./../_index.md), вариант с логином и паролем. Если Gizmo Server работает на другом компьютере, откройте порт `1433` для его адреса, см. [«Порты»](./../_index.md#порты).
