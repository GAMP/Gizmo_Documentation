---
title: Database and events
order: 6
---

A plugin can work with the Gizmo database directly and find out about changes as soon as they happen.

> [!TIP]
>
> First check whether the [API](./../api-endpoints.md) already has the operation you need. The API enforces Gizmo rules; when you write to the database directly, the plugin is responsible for them.

## Database access

Add the `Gizmo.DAL` package to the project:

```xml
<PackageReference Include="Gizmo.DAL" Version="3.0.1" ExcludeAssets="runtime;native" PrivateAssets="all" />
```

Request `IGizmoDbContextProviderConcrete` in the constructor and create a context for each operation. The rest is regular Entity Framework Core, the same for MS SQL and PostgreSQL:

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

Things to keep in mind:

- Most records in Gizmo aren't deleted but marked as deleted. Add the `!IsDeleted` condition to your queries.
- Use `Select` to read only the fields you need: the tables contain guests' personal data.
- Don't change the structure of Gizmo tables. Keep your own data in the `DataDirectory` folder or in a separate database.
- A Gizmo update may change the database structure. After updating the server, check the plugin on a test server.

## Events

Add the `Gizmo.Web.Api.Models` package to the project:

```xml
<PackageReference Include="Gizmo.Web.Api.Models" Version="1.0.16" ExcludeAssets="runtime;native" PrivateAssets="all" />
```

Request `IMessageSubscriber`, subscribe in `StartAsync` and unsubscribe in `StopAsync`:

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

`EntityChangeEventMessage` arrives when any record in the database is added, changed or deleted. It contains the record type, its ID and the kind of change; read the data itself from the database if you need it.

> [!IMPORTANT]
>
> - Always check `EntityType`. For example, the server updates the `Setting` record every second.
> - Catch exceptions in the handler: an unhandled error ends the subscription.
> - Don't do long work in the handler. By default, the subscription queue holds 100 events, and when it is full, the oldest ones are lost.

### Ready-made events

Common cases have their own types:

| What happened {width=250px} | Event type {width=536px} |
|---|---|
| Guest session | `UserSessionCreatedEventMessage`, `UserSessionStateChangedEventMessage`, `UserSessionMovedEventMessage` |
| Guest balance and details | `UserBalanceChangedEventMessage`, `UserRenamedEventMessage`, `UserGroupChangedEventMessage` |
| Orders | `OrderCreatedEventMessage`, `OrderStatusChangeEventMessage` |
| Invoices and payments | `InvoicedCreatedEventMessage`, `InvoicePaymentEventMessage` |
| Reservations | `ReservationCreatedEventMessage`, `ReservationCancelledEventMessage` |
| Shifts | `ShiftStartedEventMessage`, `ShiftEndedEventMessage` |

The full list is in the `Gizmo.Web.Api.Messaging` namespace of the `Gizmo.Web.Api.Models` package.

Check on a test server that the event arrives in your particular case. For example, `UserCreatedEventMessage` arrives when guests register themselves, but not when a guest is created through the API. `EntityChangeEventMessage` is a more reliable way to track every new guest.
