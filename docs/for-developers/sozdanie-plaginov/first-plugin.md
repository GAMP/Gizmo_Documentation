---
title: Your first plugin
order: 1
---

In this article, you build a plugin that adds one endpoint with a greeting to the server, and run it.

## Step 1. Create a project

```bash
dotnet new classlib -n MyCompany.Hello -f net10.0
```

Delete `Class1.cs` from the project and replace the contents of `MyCompany.Hello.csproj`:

```xml
<Project Sdk="Microsoft.NET.Sdk">

  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
    <EnableDynamicLoading>true</EnableDynamicLoading>
  </PropertyGroup>

  <ItemGroup>
    <FrameworkReference Include="Microsoft.AspNetCore.App" />
    <PackageReference Include="Gizmo.Shared" Version="1.0.17" ExcludeAssets="runtime;native" PrivateAssets="all" />
  </ItemGroup>

</Project>
```

Use `ExcludeAssets="runtime;native"` for all `Gizmo.*` packages: the server already has these libraries, and copies in the plugin folder prevent the plugin from loading.

Packages you may need later:

| Package {width=230px} | What it is for {width=556px} |
|---|---|
| `Gizmo.Shared` | The base of any plugin: attributes, settings, lifecycle |
| `Gizmo.DAL` | Working with the database |
| `Gizmo.Web.Api.Models` | Server events |
| `Gizmo.Server.Shared` | Guest verification, authentication, balance, billing |

## Step 2. Add an endpoint

Create the file `HelloController.cs`:

```csharp
using Gizmo.Extensibility.Abstractions;
using Gizmo.Server.Security;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MyCompany.Hello;

[ApiController]
[ModuleController]
[Route("api/hello")]
[Authorize(AuthenticationSchemes = "Basic,Bearer", Roles = ClaimNames.OperatorRoleName)]
public sealed class HelloController : ControllerBase
{
    [HttpGet]
    public HelloResponse Get() => new("Hello from Gizmo");
}

public sealed record HelloResponse(string Greeting);
```

Without the `[ModuleController]` attribute, the server doesn't register the controller and the request returns `404`.

## Step 3. Build the plugin

```bash
dotnet build -c Release
```

The result is in the `bin\Release\net10.0` folder. The top level of this folder must contain only one `.dll` file: the plugin itself.

## Step 4. Install and turn on

1. Prepare the plugin folder separately: create a `MyCompany.Hello` folder and copy the contents of `bin\Release\net10.0` to it. Then copy the whole ready folder to `plugins` in the server installation directory. On Windows, you get `C:\Program Files\NETProjects\Gizmo Server\plugins\MyCompany.Hello`.
2. Open **Settings -> Server -> Plugins and Integrations**. `MyCompany.Hello.dll` appears in the **Plugins** block. If the plugin is not in the list, restart the server. A new plugin is always turned off, so turn it on.
3. [Restart the server](./../../tutorials/operations/server-restart.md).

## Step 5. Check the result

Call the endpoint with an operator's username and password:

```bash
curl -u <username>:<password> "http://<server address>/modules/MyCompany.Hello/api/hello"
```

Response:

```json
{"greeting":"Hello from Gizmo"}
```

The address consists of `/modules/`, the plugin file name without `.dll`, and the controller route.

## Troubleshooting

| What happens {width=290px} | What to check {width=496px} |
|---|---|
| The plugin is not in the **Plugins** list | The plugin is in its own folder inside `plugins`, and the top level of that folder has exactly one `.dll` file. See [Plugin location](./raspolozhenie-plaginov.md) |
| `404` response | The plugin is turned on, the server was restarted after that, the controller has `[ModuleController]`, and the address starts with `/modules/<file name>/` |
| `401` response | You are sending an operator's username and password or an operator token. An API key doesn't work with these authorization settings |

## What's next

- [Plugin settings](./plugin-settings.md) -- parameters that are filled in in Gizmo Manager.
- [Custom endpoints and pages](./plugin-endpoints.md) -- authorization, responses, web pages.
