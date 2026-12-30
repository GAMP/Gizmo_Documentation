---
title: Настройки плагина
order: 3
---

Чтобы у плагина появились параметры в Gizmo Manager, опишите их классом C#. Форму настроек Gizmo Manager построит сам.

## Опишите параметры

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

## Свяжите параметры с плагином

Настройки принадлежат интеграции, поэтому плагину нужен класс с атрибутом `[ModuleMetadata]`:

```csharp
[ModuleMetadata("Hello module", "0b8f6d2e-5a41-4c7e-9f3a-2d6c1e8b7a90")]
[ModuleOptions(typeof(HelloOptions))]
public sealed class HelloModule
{
}
```

- Класс должен быть `public`, иначе сервер его не найдёт.
- Первый параметр `[ModuleMetadata]` -- название типа интеграции в Gizmo Manager. Если у класса есть ещё атрибут `[Name("...")]`, Gizmo Manager показывает название из него.
- Второй -- уникальный GUID. Создайте свой и не меняйте его в новых версиях: по нему сервер находит уже созданные интеграции.

После включения плагина и перезапуска сервера откройте **Настройки -> Сервер -> Плагины и Интеграции**, в блоке **Интеграции** нажмите **Добавить** и выберите тип **Hello module**. Заполните параметры, сохраните и перезапустите сервер.

## Прочитайте параметры

Запросите `IOptionsMonitor<T>` в конструкторе. Это работает в классе плагина, в контроллерах и в ваших сервисах:

```csharp
public sealed class HelloController : ControllerBase
{
    private readonly IOptionsMonitor<HelloOptions> _options;

    public HelloController(IOptionsMonitor<HelloOptions> options) => _options = options;

    [HttpGet]
    public HelloResponse Get() => new(_options.CurrentValue.Greeting);
}
```

Когда параметры меняют в Gizmo Manager, `CurrentValue` сразу возвращает новые значения -- перезапуск не нужен. Чтобы выполнить действие при изменении, например переподключиться к сервису, подпишитесь через `OnChange`. `IOptions<T>` не обновляется, пока сервер не перезапущен.

Пока интеграция не создана, вместо сохранённых значений используются начальные значения свойств класса.

## Атрибуты параметров

| Атрибут {width=300px} | Что делает {width=486px} |
|---|---|
| `[Name("...")]` | Название поля. Без него показывается имя свойства |
| `[ExtendedDescription("...")]` | Пояснение к полю |
| `[Required]` | Обязательное поле |
| `[DefaultValue(...)]` | Значение, которое форма подставляет по умолчанию. Задайте такое же начальное значение свойству |
| `[ModuleConfigSensitive]` | Скрывает значение в форме: пароли, ключи, токены |
| `[ModuleConfigAllowedValues("ru", "en")]` | Список допустимых значений для обычного поля |
| `[JsonIgnore]` | Не показывать свойство в форме. Нужен атрибут из `System.Text.Json.Serialization`, атрибут из Newtonsoft.Json поле не скроет |
| `[JsonPropertyName("...")]` | Задаёт ключ, под которым хранится параметр. Без него используется имя свойства. Вместе с ним укажите `[ConfigurationKeyName("...")]` с тем же именем, иначе плагин не получит значение |

Атрибуты длины `[MinLength]`, `[MaxLength]` и `[StringLength]` на форму в версии 3.0.117 не влияют. Проверяйте длину в коде плагина.

## Типы параметров

| Тип C# {width=300px} | Поле в форме {width=486px} |
|---|---|
| `string`, `Guid`, `Uri`, `DateTime` | Строка |
| `int`, `long`, `short`, `byte`, а также `uint`, `ulong`, `ushort`, `sbyte` | Целое число |
| `double`, `float`, `decimal` | Дробное число |
| `bool` | Да или нет |
| `enum` | Список. Подписи к значениям задаются атрибутами `[Name]` и `[ExtendedDescription]` |
| Свой класс | Группа вложенных параметров |

## Что учесть

Если из одного плагина создать две интеграции, `IOptions<T>` и `IOptionsMonitor<T>` у них будут общими: обе получат значения одной из них. Когда нужны разные настройки, читайте их из `ModuleContext` -- он у каждой интеграции свой:

```csharp
using Microsoft.Extensions.Configuration;

[ModuleMetadata("Hello module", "0b8f6d2e-5a41-4c7e-9f3a-2d6c1e8b7a90")]
[ModuleOptions(typeof(HelloOptions))]
public sealed class HelloModule(ModuleContext context)
{
    public HelloOptions ReadOptions() => context.Configuration.Get<HelloOptions>() ?? new HelloOptions();
}
```
