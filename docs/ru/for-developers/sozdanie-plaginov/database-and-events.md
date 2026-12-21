---
title: База данных и события
order: 6
---

Плагин может работать с базой Gizmo напрямую и узнавать об изменениях сразу, когда они происходят.

> [!TIP]
>
> Сначала проверьте, нет ли нужной операции в [API](./../api-endpoints.md). API проверяет правила Gizmo, а при записи напрямую в базу за них отвечает плагин.

## Доступ к базе

Добавьте в проект пакет `Gizmo.DAL`:

```xml
<PackageReference Include="Gizmo.DAL" Version="3.0.1" ExcludeAssets="runtime;native" PrivateAssets="all" />
```

Запросите `IGizmoDbContextProviderConcrete` в конструкторе и создавайте контекст на каждую операцию. Дальше работает обычный Entity Framework Core, одинаково для MS SQL и PostgreSQL:

```csharp
using Gizmo.DAL.Contexts;
using Gizmo.DAL.Entities;
using Microsoft.EntityFrameworkCore;

public sealed class UserCounter
{
    private readonly IGizmoDbContextProviderConcrete _db;

    public UserCounter(IGizmoDbContextProviderConcrete db) => _db = db;

    public async Task<int> CountAsync(CancellationToken cancellationToken)
    {
        using var context = _db.GetDbNonProxyContext();
        return await context.Set<UserMember>().CountAsync(u => !u.IsDeleted, cancellationToken);
    }
}
```

Что учесть:

- Большинство записей в Gizmo не удаляются, а помечаются удалёнными. Добавляйте в запросы условие `!IsDeleted`.
- Выбирайте через `Select` только нужные поля: в таблицах есть личные данные гостей.
- Не меняйте структуру таблиц Gizmo. Свои данные храните в папке `DataDirectory` или в отдельной базе.
- Обновление Gizmo может изменить структуру базы. После обновления сервера проверяйте плагин на тестовом сервере.

## События

Добавьте в проект пакет `Gizmo.Web.Api.Models`:

```xml
<PackageReference Include="Gizmo.Web.Api.Models" Version="1.0.16" ExcludeAssets="runtime;native" PrivateAssets="all" />
```

Запросите `IMessageSubscriber`, подпишитесь в `StartAsync` и отпишитесь в `StopAsync`:

```csharp
using Gizmo.Extensibility.Abstractions;
using Gizmo.Web.Api.Messaging;
using Microsoft.Extensions.Logging;

[ModuleMetadata("Hello module", "0b8f6d2e-5a41-4c7e-9f3a-2d6c1e8b7a90")]
public sealed class HelloModule : IModuleStart, IModuleStop
{
    private readonly IMessageSubscriber _events;
    private readonly ILogger<HelloModule> _logger;
    private IDisposable? _subscription;

    public HelloModule(IMessageSubscriber events, ILogger<HelloModule> logger)
    {
        _events = events;
        _logger = logger;
    }

    public Task StartAsync(CancellationToken cancellationToken = default)
    {
        _subscription = _events.Subscribe<EntityChangeEventMessage>(OnEntityChanged);
        return Task.CompletedTask;
    }

    public Task StopAsync(CancellationToken cancellationToken = default)
    {
        _subscription?.Dispose();
        return Task.CompletedTask;
    }

    private void OnEntityChanged(EntityChangeEventMessage message)
    {
        if (message.EntityType != "UserMember")
            return;

        try
        {
            _logger.LogInformation("User {Id}: {Change}", message.EntityId, message.EventType);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to handle an event");
        }
    }
}
```

`EntityChangeEventMessage` приходит при добавлении, изменении и удалении любой записи в базе. В нём есть тип записи, её идентификатор и вид изменения, а сами данные при необходимости прочитайте из базы.

> [!IMPORTANT]
>
> - Всегда проверяйте `EntityType`. Например, запись `Setting` сервер обновляет каждую секунду.
> - Перехватывайте исключения в обработчике: после необработанной ошибки подписка прекращается.
> - Не выполняйте в обработчике долгую работу. По умолчанию в очереди подписки 100 событий, и при переполнении самые старые теряются.

### Готовые события

Для частых случаев есть отдельные типы:

| Что произошло {width=250px} | Тип события {width=536px} |
|---|---|
| Сеанс гостя | `UserSessionCreatedEventMessage`, `UserSessionStateChangedEventMessage`, `UserSessionMovedEventMessage` |
| Баланс и данные гостя | `UserBalanceChangedEventMessage`, `UserRenamedEventMessage`, `UserGroupChangedEventMessage` |
| Заказы | `OrderCreatedEventMessage`, `OrderStatusChangeEventMessage` |
| Счета и оплаты | `InvoicedCreatedEventMessage`, `InvoicePaymentEventMessage` |
| Бронирования | `ReservationCreatedEventMessage`, `ReservationCancelledEventMessage` |
| Смены | `ShiftStartedEventMessage`, `ShiftEndedEventMessage` |

Полный список -- в пространстве имён `Gizmo.Web.Api.Messaging` пакета `Gizmo.Web.Api.Models`.

Проверяйте на тестовом сервере, что событие приходит именно в вашем случае. Например, `UserCreatedEventMessage` приходит, когда гость регистрируется сам, но не когда его создают через API. Любое создание гостя надёжнее отслеживать через `EntityChangeEventMessage`.
