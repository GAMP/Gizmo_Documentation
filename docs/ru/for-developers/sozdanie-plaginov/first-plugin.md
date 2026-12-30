---
title: Первый плагин
order: 1
---

Соберём плагин, который добавляет на сервер один эндпоинт с приветствием, и запустим его.

## Шаг 1. Создайте проект

```bash
dotnet new classlib -n MyCompany.Hello -f net10.0
```

Удалите из проекта `Class1.cs` и замените содержимое `MyCompany.Hello.csproj`:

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

`ExcludeAssets="runtime;native"` нужен для всех пакетов `Gizmo.*`: эти библиотеки уже есть на сервере, и их копии в папке плагина мешают его загрузке.

Какие пакеты могут понадобиться дальше:

| Пакет {width=230px} | Для чего {width=556px} |
|---|---|
| `Gizmo.Shared` | Основа любого плагина: атрибуты, настройки, жизненный цикл |
| `Gizmo.DAL` | Работа с базой данных |
| `Gizmo.Web.Api.Models` | События сервера |
| `Gizmo.Server.Shared` | Подтверждение гостей, авторизация, баланс, тарификация |

## Шаг 2. Добавьте эндпоинт

Создайте файл `HelloController.cs`:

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

Без атрибута `[ModuleController]` сервер не зарегистрирует контроллер, и запрос вернёт `404`.

## Шаг 3. Соберите плагин

```bash
dotnet build -c Release
```

Результат -- в папке `bin\Release\net10.0`. На верхнем уровне этой папки должен быть только один файл `.dll` -- сам плагин.

## Шаг 4. Установите и включите

1. Подготовьте папку плагина отдельно: создайте папку `MyCompany.Hello` и скопируйте в неё содержимое `bin\Release\net10.0`. Затем скопируйте готовую папку целиком в `plugins` в каталоге установки сервера. На Windows получится `C:\Program Files\NETProjects\Gizmo Server\plugins\MyCompany.Hello`.
2. Откройте **Настройки -> Сервер -> Плагины и Интеграции**. В блоке **Плагины** появится `MyCompany.Hello.dll`. Если плагина в списке нет, перезапустите сервер. Новый плагин всегда выключен -- включите его.
3. [Перезапустите сервер](./../../tutorials/operations/server-restart.md).

## Шаг 5. Проверьте

Запросите эндпоинт с логином и паролем оператора:

```bash
curl -u <логин>:<пароль> "http://<адрес сервера>/modules/MyCompany.Hello/api/hello"
```

Ответ:

```json
{"greeting":"Hello from Gizmo"}
```

Адрес складывается из `/modules/`, имени файла плагина без `.dll` и маршрута контроллера.

## Если не работает

| Что происходит {width=290px} | Что проверить {width=496px} |
|---|---|
| Плагина нет в списке **Плагины** | Плагин лежит в отдельной папке внутри `plugins`, и на её верхнем уровне ровно один файл `.dll`. Подробнее -- в статье [«Расположение плагинов»](./raspolozhenie-plaginov.md) |
| Ответ `404` | Плагин включён, сервер после этого перезапущен, у контроллера есть `[ModuleController]`, а адрес начинается с `/modules/<имя файла>/` |
| Ответ `401` | Переданы логин и пароль оператора или его токен. API-ключ с этими настройками авторизации не подходит |

## Что дальше

- [«Настройки плагина»](./plugin-settings.md) -- параметры, которые заполняют в Gizmo Manager.
- [«Свои эндпоинты и страницы»](./plugin-endpoints.md) -- авторизация, ошибки, веб-страницы.
