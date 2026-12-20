---
title: Gizmo Manager
order: 0.9
aliases:
  - { path: instalation/gizmo/gizmo-manager, moved: "2026-12-20T19:35:08Z" }
  - { path: instalation/gizmo/self-hosted/gizmo-manager, moved: "2026-12-20T19:47:19Z" }
---

Gizmo Manager устанавливается вместе с Gizmo Server и работает в браузере. Адрес для входа зависит от того, как установлен сервер.

## Windows

На компьютере, где установлен Gizmo Server:

```
https://gizmo.local/apps/manager/signin
```

Альтернативный вариант:

```
http://<локальный IP сервера>/apps/manager/signin
```

Как узнать IP сервера -- в инструкции [«Доступ к Gizmo по сети»](./../tutorials/client-shell/network-access.md).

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

Вход выполняется под учётной записью оператора. Логин и пароль по умолчанию описаны в разделе [«Быстрый старт»](./quick-install.md).
