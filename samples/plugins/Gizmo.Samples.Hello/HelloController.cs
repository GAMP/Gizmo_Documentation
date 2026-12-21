using Gizmo.DAL.Contexts;
using Gizmo.Extensibility.Abstractions;
using Gizmo.Server.Security;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace Gizmo.Samples.Hello;

[ApiController]
[ModuleController]
[Route("api/hello")]
[Authorize(AuthenticationSchemes = "Basic,Bearer", Roles = ClaimNames.OperatorRoleName)]
public sealed class HelloController : ControllerBase
{
    private readonly IOptionsMonitor<HelloOptions> _options;
    private readonly IGizmoDbContextProviderConcrete _db;

    public HelloController(IOptionsMonitor<HelloOptions> options, IGizmoDbContextProviderConcrete db)
    {
        _options = options;
        _db = db;
    }

    [HttpGet]
    public async Task<HelloResponse> GetAsync(CancellationToken cancellationToken)
    {
        var options = _options.CurrentValue;
        using var context = _db.GetDbNonProxyContext();
        var users = await context.Set<Gizmo.DAL.Entities.UserMember>().CountAsync(u => !u.IsDeleted, cancellationToken);

        var text = options.Style == GreetingStyle.Friendly ? $"{options.Greeting}! Have a nice day." : options.Greeting;
        return new HelloResponse(text, users);
    }
}

public sealed record HelloResponse(string Greeting, int Users);
