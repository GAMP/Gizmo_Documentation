---
title: Custom endpoints and pages
order: 5
---

A plugin can add its own endpoints to the server, for example for an external system that needs more than the standard API, and its own web pages.

## Controller

Endpoints are described by a regular ASP.NET Core controller with the `[ModuleController]` attribute:

```csharp
[ApiController]
[ModuleController]
[Route("api/hello")]
[Authorize(AuthenticationSchemes = "Basic,Bearer", Roles = ClaimNames.OperatorRoleName)]
public sealed class HelloController : ControllerBase
{
    [HttpGet]
    public HelloResponse Get() => new("Hello from Gizmo");
}
```

The full address is `/modules/<plugin file name without .dll>/<route>`, for example `/modules/MyCompany.Hello/api/hello`. Don't include the plugin name in `[Route]`: the server adds it itself.

How these endpoints differ from the standard API:

- the response is returned as is, without the `result` wrapper;
- the endpoints don't appear in the API description on the `/doc` page;
- they work when the plugin is turned on, even if no integration has been created.

## Authorization

> [!CAUTION]
>
> Without the `[Authorize]` attribute, an endpoint is open to anyone who can reach the server address. Put `[Authorize]` on every controller.

Plugins use the same authorization as the Gizmo API:

- `AuthenticationSchemes = "Basic,Bearer"` -- a username and password or a token. For how to get one, see [API authorization](./../api-auth.md);
- `Roles = ClaimNames.OperatorRoleName` -- operators only. The `ClaimNames` class is in the `Gizmo.Server.Security` namespace;
- `Policy = nameof(GizmoPolicies.<permission>)` -- only operators who have this Gizmo permission, for example `Policy = nameof(GizmoPolicies.Reports)`. The `GizmoPolicies` enum is in the `Gizmo.Server.Security` namespace. Add a policy if the endpoint returns or changes venue data.

Without authorization or with a wrong password, the server responds with `401`; if the operator doesn't have the permission, it responds with `403`.

If the address is called by an external service that can't send a username or a token, leave the endpoint open, but have it check a signature or a secret key from the [plugin settings](./plugin-settings.md).

## Web pages

Put the files in the `wwwroot` folder of the project and have them copied in the `.csproj`:

```xml
<ItemGroup>
  <None Include="wwwroot\**" CopyToOutputDirectory="PreserveNewest" />
</ItemGroup>
```

After installation, the file `wwwroot\index.html` opens at:

```
http://<server address>/plugins/MyCompany.Hello/index.html
```

- The address starts with `/plugins/`, not `/modules/`.
- The file name is required: the folder address without `index.html` returns `404`.
- The files are available without authorization. Don't put anything secret in `wwwroot`, and request the data for the page through a protected endpoint.

Files from the `assets` folder next to the plugin file are served at `/modules/<plugin file name without .dll>/assets/<file>`. They are also available without authorization.
