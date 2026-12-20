---
title: Gizmo Manager
order: 1
---

Gizmo Manager устанавливается вместе с Gizmo Server и работает в браузере. Адрес для входа зависит от того, как установлен сервер.

## Windows

На компьютере, где установлен Gizmo Server:

```
https://gizmo.local/apps/manager/signin
```

С другого устройства в той же сети:

```
http://<локальный IP сервера>/apps/manager/signin
```

Как узнать IP сервера -- в инструкции [«Доступ к Gizmo по сети»](./../../tutorials/client-shell/network-access.md).

## Linux

Открывайте Gizmo Manager по IP-адресу сервера:

```
https://<IP сервера>/apps/manager/signin
```

## Docker

Используйте IP-адрес хоста Docker и опубликованный порт контейнера:

```
http://<IP хоста>:8080/apps/manager
https://<IP хоста>:8081/apps/manager
```

Если при запуске контейнера порты опубликованы на другие порты хоста, укажите их.

## Вход

Вход выполняется под учётной записью оператора. Логин и пароль по умолчанию описаны в разделе [«Быстрый старт»](./../quick-install.md).
