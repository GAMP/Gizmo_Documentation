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
