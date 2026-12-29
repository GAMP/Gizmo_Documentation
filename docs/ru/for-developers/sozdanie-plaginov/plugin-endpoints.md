---
title: Свои эндпоинты и страницы
order: 5
---

Плагин может добавить на сервер свои эндпоинты -- например, для внешней системы, которой не хватает стандартного API, -- и веб-страницы.

## Контроллер

Эндпоинты описываются обычным контроллером ASP.NET Core с атрибутом `[ModuleController]`:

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

Полный адрес -- `/modules/<имя файла плагина без .dll>/<маршрут>`, например `/modules/MyCompany.Hello/api/hello`. Имя плагина в `[Route]` не указывайте: сервер добавит его сам.

Чем такие эндпоинты отличаются от стандартного API:

- ответ возвращается как есть, без обёртки `result`;
- эндпоинты не попадают в описание API на странице `/doc`;
- они работают, когда плагин включён, даже если интеграция не создана.

## Авторизация

> [!CAUTION]
>
> Без атрибута `[Authorize]` эндпоинт доступен всем, кто может открыть адрес сервера. Указывайте `[Authorize]` на каждом контроллере.

Плагин использует ту же авторизацию, что и API Gizmo:

- `AuthenticationSchemes = "Basic,Bearer"` -- логин и пароль или токен. Как их получить, описано в статье [«Авторизация в API»](./../api-auth.md);
- `Roles = ClaimNames.OperatorRoleName` -- только операторы. Класс `ClaimNames` находится в пространстве имён `Gizmo.Server.Security`;
- `Policy = nameof(GizmoPolicies.<право>)` -- только операторы, у которых есть это право Gizmo, например `Policy = nameof(GizmoPolicies.Reports)`. Перечисление `GizmoPolicies` находится в пространстве имён `Gizmo.Server.Security`. Добавьте политику, если эндпоинт отдаёт или меняет данные клуба.

Без авторизации или с неверным паролем сервер отвечает `401`, а если у оператора нет нужного права -- `403`.

Если адрес вызывает внешний сервис, который не умеет передавать логин или токен, оставьте эндпоинт открытым, но проверяйте в нём подпись или секретный ключ из [настроек плагина](./plugin-settings.md).

## Веб-страницы

Положите файлы в папку `wwwroot` проекта и добавьте в `.csproj` их копирование:

```xml
<ItemGroup>
  <None Include="wwwroot\**" CopyToOutputDirectory="PreserveNewest" />
</ItemGroup>
```

После установки файл `wwwroot\index.html` откроется по адресу:

```
http://<адрес сервера>/plugins/MyCompany.Hello/index.html
```

- Адрес начинается с `/plugins/`, а не с `/modules/`.
- Имя файла обязательно: адрес папки без `index.html` вернёт `404`.
- Файлы доступны без авторизации. Не кладите в `wwwroot` ничего секретного, а данные для страницы запрашивайте через защищённый эндпоинт.

Файлы из папки `assets` рядом с файлом плагина сервер отдаёт по адресу `/modules/<имя файла плагина без .dll>/assets/<файл>`. Они тоже доступны без авторизации.
