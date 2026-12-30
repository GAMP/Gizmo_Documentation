---
title: Plugin settings
order: 3
---

To give a plugin settings in Gizmo Manager, describe them as a C# class. Gizmo Manager builds the settings form itself.

## Describe the settings

```csharp
using System.ComponentModel;
using System.ComponentModel.DataAnnotations;
using Gizmo.Extensibility.Abstractions;

namespace Gizmo.Samples.Hello;

public enum GreetingStyle
{
    [Name("Short")]
    [ExtendedDescription("Only the greeting itself.")]
    Short,

    [Name("Friendly")]
    [ExtendedDescription("The greeting with a wish.")]
    Friendly
}

public sealed class HelloOptions
{
    [Name("Greeting")]
    [ExtendedDescription("Text that the module returns from its endpoint.")]
    [Required]
    [DefaultValue("Hello from Gizmo")]
    public string Greeting { get; set; } = "Hello from Gizmo";

    [Name("Style")]
    [ExtendedDescription("How the greeting is formatted.")]
    public GreetingStyle Style { get; set; } = GreetingStyle.Short;

    [Name("Secret token")]
    [ExtendedDescription("Example of a value that Gizmo Manager masks.")]
    [ModuleConfigSensitive]
    public string? SecretToken { get; set; }
}
```

## Link the settings to the plugin

Settings belong to an integration, so the plugin needs a class with the `[ModuleMetadata]` attribute:

```csharp
[ModuleMetadata("Hello module", "0b8f6d2e-5a41-4c7e-9f3a-2d6c1e8b7a90")]
[ModuleOptions(typeof(HelloOptions))]
public sealed class HelloModule
{
}
```

- The class must be `public`, otherwise the server doesn't find it.
- The first parameter of `[ModuleMetadata]` is the name of the integration type in Gizmo Manager. If the class also has the `[Name("...")]` attribute, Gizmo Manager shows the name from it.
- The second is a unique GUID. Generate your own and don't change it in new versions: the server uses it to find integrations that already exist.

Turn the plugin on and restart the server. Then open **Settings -> Server -> Plugins and Integrations**, click **Add** in the **Integrations** block and select the **Hello module** type. Fill in the settings, save and restart the server.

## Read the settings

Request `IOptionsMonitor<T>` in the constructor. This works in the plugin class, in controllers and in your own services:

```csharp
public sealed class HelloController : ControllerBase
{
    private readonly IOptionsMonitor<HelloOptions> _options;

    public HelloController(IOptionsMonitor<HelloOptions> options) => _options = options;

    [HttpGet]
    public HelloResponse Get() => new(_options.CurrentValue.Greeting);
}
```

When the settings are changed in Gizmo Manager, `CurrentValue` returns the new values right away, without a restart. To do something when they change, for example reconnect to a service, subscribe with `OnChange`. `IOptions<T>` isn't updated until the server restarts.

Until an integration is created, the initial values of the class properties are used.

## Setting attributes

| Attribute {width=300px} | What it does {width=486px} |
|---|---|
| `[Name("...")]` | Field name. Without it, the property name is shown |
| `[ExtendedDescription("...")]` | Field description |
| `[Required]` | Required field |
| `[DefaultValue(...)]` | The value the form fills in by default. Give the property the same initial value |
| `[ModuleConfigSensitive]` | Hides the value in the form: passwords, keys, tokens |
| `[ModuleConfigAllowedValues("de", "en")]` | List of allowed values for a regular field |
| `[JsonIgnore]` | Don't show the property in the form. Use the attribute from `System.Text.Json.Serialization`; the Newtonsoft.Json attribute doesn't hide the field |
| `[JsonPropertyName("...")]` | Sets the key under which the setting is stored. Without it, the property name is used. Add `[ConfigurationKeyName("...")]` with the same name, otherwise the plugin does not get the value |

The length attributes `[MinLength]`, `[MaxLength]` and `[StringLength]` don't affect the form in version 3.0.117. Check the length in the plugin code.

## Setting types

| C# type {width=300px} | Form field {width=486px} |
|---|---|
| `string`, `Guid`, `Uri`, `DateTime` | Text |
| `int`, `long`, `short`, `byte`, as well as `uint`, `ulong`, `ushort`, `sbyte` | Whole number |
| `double`, `float`, `decimal` | Decimal number |
| `bool` | Yes or no |
| `enum` | List. Set the labels with the `[Name]` and `[ExtendedDescription]` attributes |
| Your own class | Group of nested settings |

## Things to keep in mind

If you create two integrations from one plugin, they share `IOptions<T>` and `IOptionsMonitor<T>`: both get the values of one of them. When you need different settings, read them from `ModuleContext`, which is separate for each integration:

```csharp
using Microsoft.Extensions.Configuration;

[ModuleMetadata("Hello module", "0b8f6d2e-5a41-4c7e-9f3a-2d6c1e8b7a90")]
[ModuleOptions(typeof(HelloOptions))]
public sealed class HelloModule(ModuleContext context)
{
    public HelloOptions ReadOptions() => context.Configuration.Get<HelloOptions>() ?? new HelloOptions();
}
```
