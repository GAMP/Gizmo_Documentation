---
title: Интеграции и жизненный цикл
order: 4
---

Плагину с фоновой работой -- бот, таймер, подключение к внешнему сервису -- нужно знать, когда сервер запускается и останавливается. Для этого класс с `[ModuleMetadata]` реализует один или несколько интерфейсов:

| Интерфейс {width=190px} | Когда вызывается {width=290px} | Что делать {width=306px} |
|---|---|---|
| `IModuleInitialize` | При запуске, до старта всех плагинов | Подготовить папки и файлы |
| `IModuleStart` | При запуске, когда все плагины подготовлены | Подключиться к сервису, подписаться на события, запустить таймер |
| `IModuleStop` | При остановке сервера, в обратном порядке | Отписаться, закрыть подключения, сохранить данные |

## Пример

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

Сервер создаёт по одному экземпляру класса на каждую включённую интеграцию. Без интеграции этот код не выполняется.

> [!CAUTION]
>
> Новая, включённая или отключённая интеграция начинает действовать только после перезапуска сервера.

Не задерживайте `InitializeAsync` и `StartAsync`: сервер ждёт их завершения. Долгую работу запускайте в фоне, а ошибки внешних сервисов обрабатывайте внутри плагина, чтобы они не мешали запуску сервера.

## Сведения об интеграции

`ModuleContext` можно запросить в конструкторе класса с `[ModuleMetadata]`:

| Свойство {width=190px} | Что содержит {width=596px} |
|---|---|
| `ModuleId` | Название интеграции, которое задали в Gizmo Manager |
| `PublicId` | Постоянный идентификатор интеграции |
| `DataDirectory` | Папка для данных этой интеграции: `plugins-data\<PublicId>`. Сервер её не создаёт -- создайте сами |
| `BaseDirectory` | Папка с файлом плагина. Не храните в ней данные |
| `Configuration` | Параметры этой интеграции |
| `Version` | Версия плагина |

## Свои сервисы

Если плагину нужны собственные сервисы, зарегистрируйте их в классе с `IServiceRegistrar`:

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

- Класс должен быть `public`, и у него должен быть конструктор без параметров.
- Если в плагине несколько таких классов и порядок важен, реализуйте в них ещё `IOrderedRegistrar`: классы с меньшим значением `Order` вызываются раньше.
- Метод вызывается при каждом запуске сервера, если плагин включён, даже без интеграций.
- Сервисы попадают в общий контейнер сервера. Регистрируйте только свои типы и не заменяйте чужие.

## Журнал

Пишите сообщения через `ILogger<T>` -- уровень по умолчанию `Information`. Их удобно смотреть в окне сервера, если запустить его как консольное приложение: см. [«Режимы работы сервера»](./../../usage/gizmo-server/run-modes.md).
