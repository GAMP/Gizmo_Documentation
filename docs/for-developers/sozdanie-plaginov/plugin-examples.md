---
title: Plugin examples
order: 7
---

The source code of the **Hello** and **TimePurchases** examples is in the [samples/plugins](https://github.com/GAMP/Gizmo_Documentation/tree/main/samples/plugins) folder. Both were checked on Gizmo Server 3.0.117.

## Hello: all features in one plugin

`Gizmo.Samples.Hello` is a base for your own plugin. It has a settings form, writes to a file at startup and shutdown, subscribes to guest changes, and adds a protected endpoint with a database query and a web page.

After installation, create an integration of the **Hello module** type and restart the server. Then check:

- `/modules/Gizmo.Samples.Hello/api/hello` -- the greeting from the settings and the number of guests;
- `/plugins/Gizmo.Samples.Hello/index.html` -- the plugin page;
- `plugins-data\<integration ID>\hello.log` -- startup, shutdown, changes to settings and guests.

## TimePurchases: endpoints for an external system

`Gizmo.Samples.TimePurchases` shows a plugin without settings or an integration. It adds endpoints that an external system uses to find a guest and work with the guest's time purchases.

| Request {width=420px} | What it does {width=366px} |
|---|---|
| `GET users/by-identification?identification=...` | Finds a guest by document or card number |
| `GET users/{userId}` | Returns time purchases that can still be used |
| `GET {id}/deleted` | Checks whether a purchase is marked as deleted |
| `PUT {id}/deleted` | Marks a purchase as deleted |

The addresses start with `/modules/Gizmo.Samples.TimePurchases/api/timepurchases/`. Requests are made on behalf of an operator, with a token or Basic.

> [!NOTE]
>
> The standard API can also list and delete time purchases: `GET /api/v3/timeproducts` and `DELETE /api/v3/timeproducts/{id}`. This plugin is an example of how to add endpoints when the standard ones aren't enough.

## Telegram bot: connecting an external service

The **Telegram bot** integration that comes with Gizmo works the same way as a regular plugin. It shows how to connect your own messenger:

1. **Settings.** The bot API key is marked as required and hidden, and the message texts have default values.
2. **Startup.** In `StartAsync`, the bot connects to Telegram and starts receiving messages in the background. If the key is missing or wrong, the bot writes this to the log and doesn't stop the server from starting.
3. **Changing settings.** When the key changes, the bot reconnects by itself, without a server restart.
4. **Capabilities.** The bot implements interfaces that tell Gizmo what it can do.

### Integration capabilities

For Gizmo to use your plugin in its own scenarios, implement the right interface from the `Gizmo.Server.Shared` package:

| Interface {width=310px} | What the integration can do {width=476px} |
|---|---|
| `IVerificationCodeDispatchHandler` | Sends a confirmation code to the guest |
| `IVerificationRedirectHandler` | Verifies the guest through a link to an external app |
| `ICanProvidePhone`, `ICanProvideEmail` | Provides a verified phone number or email |
| `IUserAuthenticationHandler` | Checks the guest's username and password in an external system |
| `IUserBalanceHandler` | Calculates or changes the guest's balance |
| `ISessionBillingHandler` | Replaces the standard session billing |
| `IUserUsageTimeLevelHandler` | Replaces the calculation of the guest's available time |

### Template for your own messenger

This plugin sends a confirmation code through your service. Besides `Gizmo.Shared`, add the `Gizmo.Server.Shared` package to the project:

```xml
<PackageReference Include="Gizmo.Server.Shared" Version="1.0.9" ExcludeAssets="runtime;native" PrivateAssets="all" />
```

Fill in the connection and the message sending:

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

- The `[MessengerChannel]` attribute sets the channel the integration delivers codes through. Choose a value from `Gizmo.CommunicationChannels`: `Sms`, `Email`, `WhatsApp`, `Viber`, `Telegram` and others. Without this attribute, Gizmo doesn't offer the integration as a verification method.
- `context.ChannelValue` is the recipient's address in your service, for example a chat ID or a phone number. For SMS and email, it is the guest's phone number or email address. For messengers, it is taken from the link between the guest and this channel; the plugin must create this link itself, otherwise there is nowhere to send the code.
- For Gizmo to start using the integration, add it as a verification method: see [Verification methods](./../../configure/client/verification-methods/_index.md).
