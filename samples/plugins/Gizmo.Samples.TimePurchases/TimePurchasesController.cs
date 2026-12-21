using Gizmo.DAL.Contexts;
using Gizmo.DAL.Entities;
using Gizmo.Extensibility.Abstractions;
using Gizmo.Server.Security;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Gizmo.Samples.TimePurchases;

/// <summary>
/// Endpoints for an external system that works with users' time purchases.
/// Full path: /modules/Gizmo.Samples.TimePurchases/api/timepurchases/...
/// </summary>
[ApiController]
[ModuleController]
[Route("api/timepurchases")]
[Authorize(AuthenticationSchemes = "Basic,Bearer", Roles = ClaimNames.OperatorRoleName, Policy = "access-web-api")]
public sealed class TimePurchasesController : ControllerBase
{
    private readonly IGizmoDbContextProviderConcrete _db;

    public TimePurchasesController(IGizmoDbContextProviderConcrete db) => _db = db;

    /// <summary>Finds a user by the identification string (document number, card and so on).</summary>
    [HttpGet("users/by-identification")]
    public async Task<ActionResult<UserRef>> FindUserAsync([FromQuery] string identification, CancellationToken cancellationToken)
    {
        using var context = _db.GetDbNonProxyContext();
        var userId = await context.Set<UserMember>()
            .Where(u => u.Identification == identification && !u.IsDeleted)
            .Select(u => (int?)u.Id)
            .SingleOrDefaultAsync(cancellationToken);

        return userId is null ? NotFound() : new UserRef(userId.Value);
    }

    /// <summary>Lists the user's time purchases that can still be used.</summary>
    [HttpGet("users/{userId:int}")]
    public async Task<IReadOnlyList<TimePurchase>> ListAsync(int userId, CancellationToken cancellationToken)
    {
        using var context = _db.GetDbNonProxyContext();
        return await context.Set<InvoiceLineTime>()
            .Where(il => il.UserId == userId && !il.IsDeleted && !il.IsDepleted && !il.IsVoided)
            .Select(il => new TimePurchase(il.Id))
            .ToListAsync(cancellationToken);
    }

    /// <summary>Checks whether a time purchase is marked as deleted.</summary>
    [HttpGet("{id:int}/deleted")]
    public async Task<ActionResult<bool>> IsDeletedAsync(int id, CancellationToken cancellationToken)
    {
        using var context = _db.GetDbNonProxyContext();
        var deleted = await context.Set<InvoiceLineTime>()
            .Where(il => il.Id == id)
            .Select(il => (bool?)il.IsDeleted)
            .SingleOrDefaultAsync(cancellationToken);

        return deleted is null ? NotFound() : deleted.Value;
    }

    /// <summary>Marks a time purchase as deleted.</summary>
    [HttpPut("{id:int}/deleted")]
    public async Task<IActionResult> MarkDeletedAsync(int id, CancellationToken cancellationToken)
    {
        using var context = _db.GetDbNonProxyContext();
        var purchase = await context.Set<InvoiceLineTime>().SingleOrDefaultAsync(il => il.Id == id, cancellationToken);
        if (purchase is null)
            return NotFound();

        purchase.IsDeleted = true;
        await context.SaveChangesAsync(cancellationToken);
        return NoContent();
    }
}

public sealed record UserRef(int UserId);

public sealed record TimePurchase(int Id);
