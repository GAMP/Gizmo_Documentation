---
title: Компоненты
order: 1
---

Gizmo -- не одна программа, а несколько приложений, которые работают вместе. Главный компонент -- **Gizmo Server**: к нему подключаются все остальные.



![](./gizmo-server.png "Архитектура Gizmo"){width=7048px height=3208px}

## <icon code="layers" /> Основные компоненты

<table header="row">
<colgroup><col width="180"/><col width="325"/><col width="117"/><col width="164"/></colgroup>
<tr>
<td>

Компонент

</td>
<td>

Что делает

</td>
<td>

Где работает

</td>
<td>

Кто с ним работает

</td>
</tr>
<tr>
<td>

[Gizmo Server](./gizmo-server.md)

</td>
<td>

Обрабатывает операции, хранит данные о клиентах и управляет остальными компонентами

</td>
<td>

Сервер клуба

</td>
<td>

Администратор при установке и обслуживании

</td>
</tr>
<tr>
<td>

[Gizmo Manager](./gizmo-manager.md)

</td>
<td>

Обслуживание зала, продажи, настройка клуба, отчёты

</td>
<td>

Браузер на любом устройстве

</td>
<td>

Операторы и администраторы

</td>
</tr>
<tr>
<td>

[Gizmo Client](./gizmo-client.md)

</td>
<td>

Оболочка, в которой гость входит в систему, запускает игры и покупает время

</td>
<td>

Игровые пк клуба

</td>
<td>

Гости

</td>
</tr>
<tr>
<td>

[Gizmo Companion](./gizmo-companion/_index.md)

</td>
<td>

Передаёт команды кассовому и торговому оборудованию

</td>
<td>

Пк, с которого ведутся продажи

</td>
<td>

Работает в фоне

</td>
</tr>
</table>

## <icon code="share-2" /> Как компоненты связаны

-  **Gizmo Server** работает вместе с **базой данных** (PostgreSQL или Microsoft SQL Server), в которой хранится вся информация клуба: профили гостей, балансы, цены, история покупок.

-  **Gizmo Manager** и все игровые пк с **Gizmo Client** подключаются к Gizmo Server по сети клуба.

-  **Gizmo Companion** устанавливается на каждую точку продаж, подключается к серверу и привязывается к кассе в Gizmo Manager. Без него проведение платежей и печать чеков недоступны.

## <icon code="hourglass" /> В разработке

-  Gizmo Manager Mobile

-  Gizmo Clubs

-  Gizmo Controller App

-  Gizmo Anywhere
