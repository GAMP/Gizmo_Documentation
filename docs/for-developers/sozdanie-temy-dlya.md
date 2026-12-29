---
title: New skin for Gizmo Client
order: 3
---

A skin is the interface that a guest sees on a venue PC: sign-in, home page, games, shop, profile. You can use the standard Grafit skin as a base and make your own from it: change the layout, texts, styles and pages.

> [!TIP]
>
> To change the colour, background or a few styles, you don't need your own skin. You can do it in Gizmo Manager with custom CSS -- see [Grafit skin](./../configure/client/skins/skin_profile_grafit.md).

## What you need

- [.NET SDK 10](https://dotnet.microsoft.com/download/dotnet/10.0), [Node.js](https://nodejs.org/) and [Git](https://git-scm.com/downloads).
- Basic HTML and CSS. To change how the pages work, you also need C# and [Blazor](https://learn.microsoft.com/aspnet/core/blazor/).
- A test server and a PC with Gizmo Client to check the finished skin. Grafit needs Gizmo Client newer than 3.0.95: on older versions, the skin shows an error page right after sign-in.

> [!WARNING]
>
> A skin is built for a specific version of Gizmo. After a server update, build it again from the latest source code and reinstall it. A skin built for another version may not start.

## Step 1. Download the source code

The Grafit source code is in the `grafit-dev` branch of the [Gizmo.Client.UI](https://github.com/GAMP/Gizmo.Client.UI/tree/grafit-dev) repository:

```bash
git -c core.longpaths=true clone https://github.com/GAMP/Gizmo.Client.UI.git -b grafit-dev
cd Gizmo.Client.UI
git -c core.longpaths=true submodule update --init
```

The last command downloads the libraries that the skin depends on. Don't replace it with the `--recurse-submodules` option: at the moment, the download fails with it.

The Gizmo version that the code is made for is in the `GizmoVersion` line of the `Gizmo.Client.UI/Gizmo.Client.UI.csproj` file. It must match the version of your server. If it doesn't, wait until the branch is updated for your version, or take the commit in which `GizmoVersion` equals your server version. Don't change the number by hand: it is only a label, and compatibility depends on the code.

## Step 2. Run the skin in a browser

You can open the skin in a browser without Gizmo Client or a server. The `Gizmo.Client.UI.Host.Web` project shows the interface with demo data.

At the moment, the project opens a "Shell error" message instead of the sign-in page unless you make a small change:

1. In the `Gizmo.Client.UI.Host.Web` folder, create a file named `LoadedUICompositionService.cs`:

   ```csharp
   using System;
   using System.IO;
   using System.Reflection;
   using System.Threading;
   using System.Threading.Tasks;

   using Gizmo.UI;
   using Gizmo.UI.Services;

   using Microsoft.Extensions.Logging;
   using Microsoft.Extensions.Options;

   namespace Gizmo.Client.UI.Host.Web
   {
       public sealed class LoadedUICompositionService(
           IOptionsMonitor<UICompositionOptions> options,
           ILogger<LoadedUICompositionService> logger,
           IServiceProvider serviceProvider) : UICompositionServiceBase(options, logger, serviceProvider)
       {
           protected override Task<Assembly> LoadAssemblyAsync(string assemblyName, CancellationToken ct = default) =>
               Task.FromResult(Assembly.Load(Path.GetFileNameWithoutExtension(assemblyName)));
       }
   }
   ```

2. In `Program.cs` in the same folder, add two lines at the top:

   ```csharp
   using Gizmo.UI.Services;
   using Microsoft.Extensions.DependencyInjection.Extensions;
   ```

   and two more after the `hostBuilder.Services.AddClientServices();` line:

   ```csharp
   hostBuilder.Services.RemoveAll<IUICompositionService>();
   hostBuilder.Services.AddSingleton<IUICompositionService, LoadedUICompositionService>();
   ```

3. To see the skin's fonts and icons in the browser, add these lines to `wwwroot/index.html` in the same folder, after `<base href="/" />`:

   ```html
   <link rel="stylesheet" href="_content/Gizmo.Client.UI/vendor/fonts/fonts.css" />
   <link rel="stylesheet" href="_content/Gizmo.Client.UI/vendor/phosphor/regular/style.css" />
   <link rel="stylesheet" href="_content/Gizmo.Client.UI/vendor/phosphor/bold/style.css" />
   <link rel="stylesheet" href="_content/Gizmo.Client.UI/vendor/phosphor/fill/style.css" />
   ```

These files are used only for the browser preview and don't become part of the finished skin.

Run the project:

```bash
cd Gizmo.Client.UI.Host.Web
dotnet run --no-launch-profile --urls http://localhost:5000
```

The first build takes longer because it also downloads npm packages. When it finishes, open `http://localhost:5000` and sign in with any username and password.

In the browser, the skin is available only in English. Achievements, challenges and the ladder don't load because there is no demo data for them. Check these sections and other languages on a PC with Gizmo Client.

## Step 3. Make your changes

Everything that belongs to the skin is in the `Gizmo.Client.UI` folder:

| What to change {width=286px} | Where {width=500px} |
|---|---|
| Pages: sign-in, home, games, shop, profile | `Pages/` |
| Parts of pages: cards, buttons, dialogs | `Components/` |
| Top bar and menu | `Shared/` |
| Styles | `src/scss/`. `external.scss` is a convenient place for your own styles |
| Default colour | `src/html/index.html`, the `data-accent` attribute of the `<html>` tag: `blue`, `purple`, `red`, `orange`, `amber`, `green`, `teal` or `pink` |
| Texts | `Localization/Resources/`: `GrafitResources.<language>.resx` for a specific language and `GrafitResources.resx` for texts that the language file doesn't have. English texts are first looked up in `GrafitResources.en.resx`. Some texts (keys starting with `GIZ_`) come from the shared `Submodules/Gizmo.Client.UI.Resources` library |
| Your own JavaScript | `src/js/external.js` |

For example, to change the title of the sign-in page, find `SHELL_LOGIN_TITLE` in `GrafitResources.resx` and replace its value. This key isn't in `GrafitResources.en.resx`; if a key is there, change it in `GrafitResources.en.resx` as well, otherwise the English interface won't change. Space is limited: a long title is cut off with an ellipsis.

To see your changes, stop the project with <cmd text="Ctrl+C" />, run `dotnet run` with the same options again and refresh the page. Styles and scripts are built automatically.

> [!NOTE]
>
> The browser version has its own `index.html`. To see a new default colour in it, set `data-accent` in `Gizmo.Client.UI.Host.Web/wwwroot/index.html` too.

## Step 4. Build the package

In PowerShell, run this command from the root of the repository:

```powershell
powershell -ExecutionPolicy Bypass -File .\deploy\stage.ps1 -Build
```

The finished skin appears in the `deploy\skin` folder, and the archive with the installer in `deploy\dist`.

## Step 5. Install the skin on the server

Install the skin under its own name, not over the standard `Grafit`. This way a Gizmo Server update doesn't overwrite it, and you can switch back to the standard skin at any time.

1. Copy the archive from `deploy\dist` to the server and extract it.
2. Open PowerShell as administrator in the folder with the extracted files and run:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\_install-core.ps1 -SkinName MyClub -DataRoot "$env:ProgramData\MyClub"
   ```

   Replace `MyClub` with the name of your skin, using Latin letters, without spaces or dots. If Gizmo Server is installed in a folder other than the default `C:\Program Files\NETProjects\Gizmo Server`, add the `-ServerRoot "<server folder>"` parameter. The skin appears in the `skins\MyClub` folder of the server installation directory. You don't need to restart the server.
3. In Gizmo Manager, open **Hosts -> Host Groups**, choose a group and select your skin in the **Skin** field. Start with a group that contains only a test PC.
4. Fully restart Gizmo Client on the PCs of this group. The client downloads the skin when it connects to the server.

> [!NOTE]
>
> If the installer warns that the skin was built for another Gizmo version, update the source code and build the skin again.

To return to the previous version of the skin, run the same command with the `-Rollback` parameter. To remove the skin, use `-Uninstall`. Before removing it, select another skin for the host groups that use it.

### Linux and Docker

The installer works only on Windows. On Linux, prepare the skin folder manually:

1. In the `skins` folder, copy the standard `Next` skin and give the copy the name of your skin.
2. Copy the contents of `deploy/skin` over it.

The `skins` folder is next to the [`plugins`](./sozdanie-plaginov/raspolozhenie-plaginov.md) folder. In Docker, the same rule applies as for plugins: if the external folder contains `skins`, the server takes skins only from there, so copy the standard skins there too. If you create the `skins` folder in the external folder while the container is running, restart the container.

## Using Next as a base

Instead of Grafit, you can use the standard Next skin as a base. Its source code is in the `version-3` branch of the same repository: in step 1, use `-b version-3` instead of `-b grafit-dev`. Everything else is the same as for Grafit, with these differences:

- The browser version runs without the change from step 2.
- Pages, page blocks and styles are in the same folders. Next has no default colour (`data-accent`).
- Texts aren't part of the skin: they are in the shared `Submodules/Gizmo.Client.UI.Resources` library and don't go into the skin folder.
- There are no build and install scripts (no `deploy` folder). Build the skin with `dotnet build Gizmo.Client.UI -c Release` from the repository root and install it manually:
  1. In the `skins` folder on the server, copy the standard `Next` skin and give the copy the name of your skin.
  2. In the copy, replace `Gizmo.Client.UI.dll` with the file from `Gizmo.Client.UI\bin\Release\net10.0`.
  3. Copy the contents of the `Gizmo.Client.UI\wwwroot` folder to `wwwroot\_content\Gizmo.Client.UI` in the copy, replacing the files.

  Then select the skin for a host group and restart Gizmo Client, as in step 5.

## After a Gizmo Server update

1. Download the latest source code and move your changes to it. It is easiest to keep them in a separate Git branch.
2. Check that `GizmoVersion` matches the new server version.
3. Build the package and install it with the same command.

   For a skin based on Next, there is no `GizmoVersion` and no scripts: build the skin again and repeat the manual installation.
4. Restart Gizmo Client on the PCs.

Until the new version of your skin is ready, select a standard skin for the host groups.
