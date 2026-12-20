---
title: Gizmo Client
order: 4
---

**Gizmo Client** -- клиентское приложение, которое устанавливается на игровые пк клуба (хосты). В оболочке Gizmo Client гость авторизуется, запускает игры и программы, покупает пакеты времени и оформляет заказы.

## <icon code="info" /> Кратко

<table header="row">
<colgroup><col width="222"/><col width="564"/></colgroup>
<tr>
<td>

**Где работает**

</td>
<td>

На каждом игровом пк клуба

</td>
</tr>
<tr>
<td>

**Кто использует**

</td>
<td>

Гости клуба

</td>
</tr>
<tr>
<td>

**Что нужно для работы**

</td>
<td>

Подключение к [Gizmo Server](./gizmo-server.md) по сети клуба

</td>
</tr>
</table>

![](./gizmo-client.webp "Gizmo Client"){width=1600px height=900px}

## <icon code="monitor" /> Что видит гость

- **Экран авторизации** -- вход в свою учётную запись.
- **Домашний экран** с вкладками **Главная**, **Приложения** и **Магазин** -- запуск игр и программ, покупка пакетов времени и заказы.

Описание экранов -- в разделе [«Gizmo Client»](./../../usage/gizmo-client/_index.md).

## <icon code="settings" /> Что настраивает клуб

Поведение оболочки задаётся в Gizmo Manager, в разделе [«Клиент»](./../../configure/client/_index.md): общие настройки и сеанс пользователя, регистрация, политика паролей, уведомления, файловая система и запросы помощи. Внешний вид оболочки меняется [темами оформления](./../../configure/client/skins/_index.md), а доступ гостя к системе пк ограничивают [профили безопасности](./../../usage/gizmo-manager/stations/profili-bezopasnosti/_index.md).

## <icon code="download" /> Установка

Установщик Gizmo Client скачивается в Gizmo Manager: <cmd text="Настройки" /> -> <cmd text="Другое" /> -> <cmd text="О программе" />, блок **Загрузки**. Порядок установки на игровые пк -- в инструкции [«Быстрый старт»](./../../instalation/quick-install.md), шаг 4.

## <icon code="book-open" /> Подробнее

- [«Как добавить игру в клиентскую оболочку»](./../../tutorials/client-shell/add-app-to-shell.md)
- [«Как свернуть, отключить или удалить оболочку»](./../../tutorials/client-shell/remove-shell.md)
- [«Проблемы подключения клиентских пк»](./../../tutorials/client-shell/client-connection-troubleshooting.md)
