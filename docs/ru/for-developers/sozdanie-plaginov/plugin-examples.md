---
title: Примеры плагинов
order: 7
---

Исходный код примеров **Hello** и **TimePurchases** -- в папке [samples/plugins](https://github.com/GAMP/Gizmo_Documentation/tree/main/samples/plugins). Оба проверены на Gizmo Server 3.0.117.

## Hello: все возможности в одном плагине

`Gizmo.Samples.Hello` -- основа для своего плагина. В нём есть форма настроек, запись в файл при запуске и остановке, подписка на изменения гостей, защищённый эндпоинт с запросом к базе и веб-страница.

После установки создайте интеграцию типа **Hello module** и перезапустите сервер. Затем проверьте:

- `/modules/Gizmo.Samples.Hello/api/hello` -- приветствие из настроек и количество гостей;
- `/plugins/Gizmo.Samples.Hello/index.html` -- страница плагина;
- `plugins-data\<идентификатор интеграции>\hello.log` -- запуск, остановка, изменения настроек и гостей.

## TimePurchases: эндпоинты для внешней системы

`Gizmo.Samples.TimePurchases` показывает плагин без настроек и интеграции. Он добавляет эндпоинты, через которые внешняя система находит гостя и работает с его покупками времени.

| Запрос {width=420px} | Что делает {width=366px} |
|---|---|
| `GET users/by-identification?identification=...` | Находит гостя по номеру документа или карты |
| `GET users/{userId}` | Возвращает покупки времени, которыми ещё можно воспользоваться |
| `GET {id}/deleted` | Проверяет, помечена ли покупка удалённой |
| `PUT {id}/deleted` | Помечает покупку удалённой |

Адреса начинаются с `/modules/Gizmo.Samples.TimePurchases/api/timepurchases/`. Запросы выполняются от имени оператора, по токену или Basic.

> [!NOTE]
>
> Список покупок и их удаление есть и в стандартном API: `GET /api/v3/timeproducts` и `DELETE /api/v3/timeproducts/{id}`. Этот плагин -- пример того, как добавить эндпоинты, когда стандартных не хватает.

## Telegram-бот: подключение внешнего сервиса

Интеграция **Telegram-бот**, которая входит в Gizmo, устроена так же, как обычный плагин. По ней видно, как подключить свой мессенджер:

1. **Настройки.** API-ключ бота отмечен как обязательный и скрытый, у текстов сообщений есть значения по умолчанию.
2. **Запуск.** В `StartAsync` бот подключается к Telegram и начинает получать сообщения в фоне. Если ключ не указан или неверен, он пишет об этом в журнал и не мешает запуску сервера.
3. **Изменение настроек.** При смене ключа бот переподключается сам, без перезапуска сервера.
4. **Возможности.** Бот реализует интерфейсы, по которым Gizmo понимает, что он умеет.

### Возможности интеграции

Чтобы Gizmo использовал ваш плагин в своих сценариях, реализуйте нужный интерфейс из пакета `Gizmo.Server.Shared`:

| Интерфейс {width=310px} | Что умеет интеграция {width=476px} |
|---|---|
| `IVerificationCodeDispatchHandler` | Отправляет гостю код подтверждения |
| `IVerificationRedirectHandler` | Подтверждает гостя по ссылке во внешнем приложении |
| `ICanProvidePhone`, `ICanProvideEmail` | Передаёт подтверждённый телефон или почту |
| `IUserAuthenticationHandler` | Проверяет логин и пароль гостя во внешней системе |
| `IUserBalanceHandler` | Рассчитывает или изменяет баланс гостя |
| `ISessionBillingHandler` | Заменяет стандартное списание за сеанс |
| `IUserUsageTimeLevelHandler` | Заменяет расчёт доступного гостю времени |

### Заготовка своего мессенджера

Плагин отправляет код подтверждения через ваш сервис. Кроме `Gizmo.Shared`, добавьте в проект пакет `Gizmo.Server.Shared`:

```xml
<PackageReference Include="Gizmo.Server.Shared" Version="1.0.9" ExcludeAssets="runtime;native" PrivateAssets="all" />
```

Допишите подключение и отправку сообщения:

```csharp
using System.ComponentModel.DataAnnotations;
using Gizmo;
using Gizmo.Extensibility.Abstractions;
using Gizmo.Server.Extensibility;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace MyCompany.Messenger;

public sealed class MessengerOptions
{
    [Name("API key")]
    [Required]
    [ModuleConfigSensitive]
    public string ApiKey { get; set; } = "";
}

[ModuleMetadata("My messenger", "6c0f4c1e-3f0b-4d57-8a43-6b8f0a9d2e11")]
[ModuleOptions(typeof(MessengerOptions))]
[MessengerChannel(CommunicationChannels.WhatsApp)]
public sealed class MessengerModule : IModuleStart, IModuleStop, IVerificationCodeDispatchHandler
{
    private readonly IOptionsMonitor<MessengerOptions> _options;
    private readonly ILogger<MessengerModule> _logger;
    private IDisposable? _settings;

    public MessengerModule(IOptionsMonitor<MessengerOptions> options, ILogger<MessengerModule> logger)
    {
        _options = options;
        _logger = logger;
    }

    public Task StartAsync(CancellationToken cancellationToken = default)
    {
        Connect(_options.CurrentValue.ApiKey);
        _settings = _options.OnChange(o => Connect(o.ApiKey));
        return Task.CompletedTask;
    }

    public Task StopAsync(CancellationToken cancellationToken = default)
    {
        _settings?.Dispose();
        return Task.CompletedTask;
    }

    public async Task<SendCodeResult> SendCodeAsync(SendCodeContext context, CancellationToken cancellationToken = default)
    {
        try
        {
            await SendAsync(context.ChannelValue, $"Your code: {context.Code}", cancellationToken);
            return SendCodeResult.Sent;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to send the confirmation code");
            return SendCodeResult.Error;
        }
    }

    private void Connect(string apiKey) { /* create the messenger client */ }

    private Task SendAsync(string recipient, string text, CancellationToken cancellationToken)
        => Task.CompletedTask; /* call the messenger API */
}
```

- Атрибут `[MessengerChannel]` задаёт канал, через который интеграция доставляет коды. Значение выберите из `Gizmo.CommunicationChannels`: `Sms`, `Email`, `WhatsApp`, `Viber`, `Telegram` и другие. Без этого атрибута Gizmo не предложит интеграцию как способ верификации.
- `context.ChannelValue` -- адрес получателя в вашем сервисе, например идентификатор чата или номер телефона. Для SMS и почты это телефон или адрес почты гостя. Для мессенджеров адрес берётся из связи гостя с этим каналом. Эту связь плагин должен создать сам, иначе отправлять код некуда.
- Чтобы Gizmo начал использовать интеграцию, добавьте её как способ верификации -- см. [«Способы верификации»](./../../configure/client/verification-methods/_index.md).
