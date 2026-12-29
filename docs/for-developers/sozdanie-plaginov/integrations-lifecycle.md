---
title: Integrations and lifecycle
order: 4
---

A plugin that works in the background -- a bot, a timer, a connection to an external service -- needs to know when the server starts and stops. For this, the class with `[ModuleMetadata]` implements one or more interfaces:

| Interface {width=190px} | When it is called {width=290px} | What to do {width=306px} |
|---|---|---|
| `IModuleInitialize` | At startup, before any plugin starts | Prepare folders and files |
| `IModuleStart` | At startup, when all plugins are prepared | Connect to a service, subscribe to events, start a timer |
| `IModuleStop` | When the server stops, in reverse order | Unsubscribe, close connections, save data |

## Example

```csharp
using Gizmo.Extensibility.Abstractions;
using Microsoft.Extensions.Logging;

[ModuleMetadata("Hello module", "0b8f6d2e-5a41-4c7e-9f3a-2d6c1e8b7a90")]
[ModuleOptions(typeof(HelloOptions))]
public sealed class HelloModule : IModuleInitialize, IModuleStart, IModuleStop
{
    private readonly ModuleContext _context;
    private readonly ILogger<HelloModule> _logger;

    public HelloModule(ModuleContext context, ILogger<HelloModule> logger)
    {
        _context = context;
        _logger = logger;
    }

    public Task InitializeAsync(CancellationToken cancellationToken = default)
    {
        Directory.CreateDirectory(_context.DataDirectory);
        return Task.CompletedTask;
    }

    public Task StartAsync(CancellationToken cancellationToken = default)
    {
        _logger.LogInformation("Hello module started: {ModuleId}", _context.ModuleId);
        return Task.CompletedTask;
    }

    public Task StopAsync(CancellationToken cancellationToken = default)
    {
        _logger.LogInformation("Hello module stopped: {ModuleId}", _context.ModuleId);
        return Task.CompletedTask;
    }
}
```

The server creates one instance of the class for each integration that is turned on. Without an integration, this code doesn't run.

> [!CAUTION]
>
> An integration that was added, turned on or turned off takes effect only after the server restarts.

Don't hold up `InitializeAsync` and `StartAsync`: the server waits for them to finish. Run long work in the background, and handle external service errors inside the plugin so that they don't stop the server from starting.

## Integration details

You can request `ModuleContext` in the constructor of the class with `[ModuleMetadata]`:

| Property {width=190px} | What it contains {width=596px} |
|---|---|
| `ModuleId` | The integration name set in Gizmo Manager |
| `PublicId` | The permanent ID of the integration |
| `DataDirectory` | The data folder of this integration: `plugins-data\<PublicId>`. The server doesn't create it, so create it yourself |
| `BaseDirectory` | The folder with the plugin file. Don't store data in it |
| `Configuration` | The settings of this integration |
| `Version` | The plugin version |

## Your own services

If the plugin needs its own services, register them in a class that implements `IServiceRegistrar`:

```csharp
using Gizmo.Extensibility.Abstractions;
using Microsoft.Extensions.DependencyInjection;

public sealed class Registrar : IServiceRegistrar
{
    public void RegisterServices(IServiceCollection services)
    {
        services.AddSingleton<ReportService>();
        services.AddHttpClient("my-service", client => client.BaseAddress = new Uri("https://api.example.com"));
    }
}
```

- The class must be `public` and have a constructor without parameters.
- If the plugin has several such classes and the order matters, also implement `IOrderedRegistrar` in them: classes with a lower `Order` value are called first.
- The method is called at every server start if the plugin is turned on, even without integrations.
- The services go into the server's shared container. Register only your own types and don't replace existing ones.

## Log

Write messages through `ILogger<T>`; the default level is `Information`. The easiest place to read them is the server window when the server runs as a console application: see [Server run modes](./../../usage/gizmo-server/run-modes.md).
