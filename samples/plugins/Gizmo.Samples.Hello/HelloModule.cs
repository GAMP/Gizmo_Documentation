using Gizmo.Extensibility.Abstractions;
using Gizmo.Web.Api.Messaging;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace Gizmo.Samples.Hello;

[ModuleMetadata("Hello module", "0b8f6d2e-5a41-4c7e-9f3a-2d6c1e8b7a90")]
[ModuleOptions(typeof(HelloOptions))]
public sealed class HelloModule : IModuleInitialize, IModuleStart, IModuleStop
{
    private readonly ModuleContext _context;
    private readonly IOptionsMonitor<HelloOptions> _options;
    private readonly IMessageSubscriber _events;
    private readonly ILogger<HelloModule> _logger;

    private readonly object _fileLock = new();
    private readonly List<IDisposable> _subscriptions = [];

    public HelloModule(
        ModuleContext context,
        IOptionsMonitor<HelloOptions> options,
        IMessageSubscriber events,
        ILogger<HelloModule> logger)
    {
        _context = context;
        _options = options;
        _events = events;
        _logger = logger;
    }

    // Phase 1: prepare what the module needs before any module starts.
    public Task InitializeAsync(CancellationToken cancellationToken = default)
    {
        Directory.CreateDirectory(_context.DataDirectory);
        return Task.CompletedTask;
    }

    // Phase 2: start working and subscribe to events.
    public Task StartAsync(CancellationToken cancellationToken = default)
    {
        WriteLine($"started '{_context.ModuleId}', greeting: {_options.CurrentValue.Greeting}");

        if (_options.OnChange(o => WriteLine($"settings changed, greeting: {o.Greeting}")) is { } settings)
            _subscriptions.Add(settings);

        _subscriptions.Add(_events.Subscribe<EntityChangeEventMessage>(OnEntityChanged));

        _logger.LogInformation("Hello module started: {ModuleId}", _context.ModuleId);
        return Task.CompletedTask;
    }

    // Phase 3: release everything when the server stops.
    public Task StopAsync(CancellationToken cancellationToken = default)
    {
        foreach (var subscription in _subscriptions)
            subscription.Dispose();
        _subscriptions.Clear();

        WriteLine("stopped");
        return Task.CompletedTask;
    }

    private void OnEntityChanged(EntityChangeEventMessage message)
    {
        // The event covers every table, and the server updates Setting once a second,
        // so handle only the entities the module needs.
        if (message.EntityType != nameof(Gizmo.DAL.Entities.UserMember))
            return;

        try
        {
            WriteLine($"{message.EntityType} {message.EventType}, id: {message.EntityId}");
        }
        catch (Exception ex)
        {
            // An exception that leaves the handler ends the subscription.
            _logger.LogError(ex, "Hello module failed to handle an event");
        }
    }

    private void WriteLine(string text)
    {
        lock (_fileLock)
            File.AppendAllText(Path.Combine(_context.DataDirectory, "hello.log"), $"{DateTime.Now:O} {text}{Environment.NewLine}");
    }
}
