---
title: Создание темы для Gizmo Client
order: 3
---

Тема оформления (скин) -- это интерфейс, который гость видит на ПК клуба: вход, главная, игры, магазин, профиль. Стандартную тему Grafit можно взять за основу и сделать из неё свою: изменить расположение блоков, тексты, стили и страницы.

> [!TIP]
>
> Чтобы сменить цвет, фон или отдельные стили, своя тема не нужна. Это настраивается в Gizmo Manager через пользовательский CSS -- см. [«Тема оформления Grafit»](./../configure/client/skins/skin_profile_grafit.md).

## Что понадобится

- [.NET SDK 10](https://dotnet.microsoft.com/download/dotnet/10.0), [Node.js](https://nodejs.org/) и [Git](https://git-scm.com/downloads).
- Базовые знания HTML и CSS. Чтобы менять логику страниц, нужны C# и [Blazor](https://learn.microsoft.com/aspnet/core/blazor/).
- Тестовый сервер и ПК с Gizmo Client, чтобы проверить готовую тему. Grafit нужен Gizmo Client новее 3.0.95: на более старых версиях сразу после входа тема покажет страницу ошибки.

> [!WARNING]
>
> Тема собирается под конкретную версию Gizmo. После обновления сервера её нужно собрать заново из свежего исходного кода и установить ещё раз. Тема от другой версии может не запуститься.

## Шаг 1. Скачайте исходный код

Код темы Grafit лежит в ветке `grafit-dev` репозитория [Gizmo.Client.UI](https://github.com/GAMP/Gizmo.Client.UI/tree/grafit-dev):

```bash
git -c core.longpaths=true clone https://github.com/GAMP/Gizmo.Client.UI.git -b grafit-dev
cd Gizmo.Client.UI
git -c core.longpaths=true submodule update --init
```

Последняя команда скачивает библиотеки, от которых зависит тема. Не заменяйте её параметром `--recurse-submodules`: с ним загрузка сейчас прерывается ошибкой.

Версия Gizmo, под которую рассчитан код, указана в файле `Gizmo.Client.UI/Gizmo.Client.UI.csproj`, в строке `GizmoVersion`. Она должна совпадать с версией вашего сервера. Если не совпадает, дождитесь обновления ветки под вашу версию или возьмите коммит, в котором `GizmoVersion` равна версии сервера. Менять число вручную не нужно: это только подпись, совместимость определяется кодом.

## Шаг 2. Запустите тему в браузере

Тему можно открыть в браузере без Gizmo Client и сервера. Для этого есть проект `Gizmo.Client.UI.Host.Web`: он показывает интерфейс с демонстрационными данными.

Сейчас без небольшой правки вместо страницы входа открывается сообщение «Shell error». Чтобы её внести:

1. Создайте в папке `Gizmo.Client.UI.Host.Web` файл `LoadedUICompositionService.cs`:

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

2. В файле `Program.cs` той же папки добавьте в начало две строки:

   ```csharp
   using Gizmo.UI.Services;
   using Microsoft.Extensions.DependencyInjection.Extensions;
   ```

   и после строки `hostBuilder.Services.AddClientServices();` ещё две:

   ```csharp
   hostBuilder.Services.RemoveAll<IUICompositionService>();
   hostBuilder.Services.AddSingleton<IUICompositionService, LoadedUICompositionService>();
   ```

3. Чтобы в браузере были видны шрифты и иконки темы, добавьте в файл `wwwroot/index.html` той же папки после строки `<base href="/" />`:

   ```html
   <link rel="stylesheet" href="_content/Gizmo.Client.UI/vendor/fonts/fonts.css" />
   <link rel="stylesheet" href="_content/Gizmo.Client.UI/vendor/phosphor/regular/style.css" />
   <link rel="stylesheet" href="_content/Gizmo.Client.UI/vendor/phosphor/bold/style.css" />
   <link rel="stylesheet" href="_content/Gizmo.Client.UI/vendor/phosphor/fill/style.css" />
   ```

Эти файлы нужны только для просмотра в браузере и в готовую тему не попадают.

Запустите проект:

```bash
cd Gizmo.Client.UI.Host.Web
dotnet run --no-launch-profile --urls http://localhost:5000
```

Первая сборка занимает больше времени: вместе с ней скачиваются пакеты npm. Когда она закончится, откройте `http://localhost:5000` и войдите с любым логином и паролем.

В браузере тема открывается только на английском, а достижения, испытания и рейтинг не загружаются: для них нет демонстрационных данных. Русские тексты и эти разделы проверяйте на ПК с Gizmo Client.

## Шаг 3. Внесите изменения

Всё, что относится к теме, лежит в папке `Gizmo.Client.UI`:

| Что изменить {width=286px} | Где {width=500px} |
|---|---|
| Страницы: вход, главная, игры, магазин, профиль | `Pages/` |
| Блоки страниц: карточки, кнопки, окна | `Components/` |
| Верхняя панель и меню | `Shared/` |
| Стили | `src/scss/`. Свои стили удобно добавлять в `external.scss` |
| Цвет по умолчанию | `src/html/index.html`, атрибут `data-accent` тега `<html>`: `blue`, `purple`, `red`, `orange`, `amber`, `green`, `teal` или `pink` |
| Тексты | `Localization/Resources/`: `GrafitResources.ru.resx` -- русские, `GrafitResources.resx` -- тексты, которых нет в файле языка. Английские тексты сначала ищутся в `GrafitResources.en.resx`, потом в `GrafitResources.resx`. Часть текстов (ключи с `GIZ_`) берётся из общей библиотеки `Submodules/Gizmo.Client.UI.Resources` |
| Свой JavaScript | `src/js/external.js` |

Например, чтобы изменить заголовок на странице входа, найдите в `GrafitResources.ru.resx` строку `SHELL_LOGIN_TITLE` и замените её значение. Место под текст ограничено: длинный заголовок обрежется многоточием.

Чтобы увидеть изменения, остановите проект сочетанием <cmd text="Ctrl+C" />, снова выполните `dotnet run` с теми же параметрами и обновите страницу. Стили и скрипты соберутся автоматически.

> [!NOTE]
>
> У браузерной версии свой `index.html`. Чтобы увидеть в ней новый цвет по умолчанию, укажите `data-accent` и в файле `Gizmo.Client.UI.Host.Web/wwwroot/index.html`.

## Шаг 4. Соберите пакет

Выполните в PowerShell из корня репозитория:

```powershell
powershell -ExecutionPolicy Bypass -File .\deploy\stage.ps1 -Build
```

Готовая тема появится в папке `deploy\skin`, а архив с установщиком -- в `deploy\dist`.

## Шаг 5. Установите тему на сервер

Устанавливайте тему под своим именем, а не поверх стандартной `Grafit`. Так обновление Gizmo Server её не перезапишет, а к стандартной теме можно будет вернуться в любой момент.

1. Скопируйте архив из `deploy\dist` на сервер и распакуйте его.
2. Откройте PowerShell от имени администратора в папке, куда распаковали архив, и выполните:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\_install-core.ps1 -SkinName MyClub -DataRoot "$env:ProgramData\MyClub"
   ```

   `MyClub` замените на имя своей темы латиницей, без пробелов и точек. Если Gizmo Server установлен не в папку по умолчанию `C:\Program Files\NETProjects\Gizmo Server`, добавьте параметр `-ServerRoot "<папка сервера>"`. Тема появится в папке `skins\MyClub` в каталоге установки сервера. Перезапускать сервер не нужно.
3. В Gizmo Manager откройте **Станции -> Группы станций**, выберите группу и укажите свою тему в поле **Тема оформления**. Начните с группы, в которой только тестовый ПК.
4. Полностью перезапустите Gizmo Client на ПК этой группы. Клиент скачивает тему, когда подключается к серверу.

> [!NOTE]
>
> Если установщик предупреждает, что тема собрана для другой версии Gizmo, обновите исходный код и соберите её заново.

Чтобы вернуть предыдущую версию темы, выполните ту же команду с параметром `-Rollback`, а чтобы удалить тему -- с `-Uninstall`. Перед удалением выберите в группах станций другую тему.

### Linux и Docker

Установщик работает только на Windows. На Linux соберите папку темы вручную:

1. Скопируйте в папке `skins` стандартную тему `Next` под именем своей темы.
2. Поверх неё скопируйте содержимое `deploy/skin`.

Папка `skins` лежит рядом с папкой [`plugins`](./sozdanie-plaginov/raspolozhenie-plaginov.md). В Docker действует то же правило, что и для плагинов: если во внешней папке есть `skins`, сервер берёт темы только из неё, поэтому скопируйте туда и стандартные. Если папку `skins` во внешней папке создали при работающем контейнере, перезапустите контейнер.

## Тема Next в качестве основы

Вместо Grafit за основу можно взять стандартную тему Next. Её код лежит в ветке `version-3` того же репозитория: в шаге 1 укажите `-b version-3` вместо `-b grafit-dev`. Остальное -- как для Grafit, с такими отличиями:

- Браузерная версия запускается без правки из шага 2.
- Страницы, блоки и стили лежат в тех же папках. Цвета по умолчанию (`data-accent`) в Next нет.
- Тексты лежат не в теме, а в общей библиотеке `Submodules/Gizmo.Client.UI.Resources` и в папку темы не попадают.
- Скриптов сборки и установки (папки `deploy`) нет. Соберите тему командой `dotnet build Gizmo.Client.UI -c Release` из корня репозитория и установите вручную:
  1. Скопируйте в папке `skins` на сервере тему `Next` под именем своей темы.
  2. Замените в копии файл `Gizmo.Client.UI.dll` файлом из `Gizmo.Client.UI\bin\Release\net10.0`.
  3. Скопируйте содержимое папки `Gizmo.Client.UI\wwwroot` в `wwwroot\_content\Gizmo.Client.UI` копии с заменой файлов.

  Затем выберите тему для группы станций и перезапустите Gizmo Client, как в шаге 5.

## После обновления Gizmo Server

1. Скачайте свежий исходный код и перенесите в него свои изменения. Удобнее всего хранить их в отдельной ветке Git.
2. Проверьте, что `GizmoVersion` совпадает с новой версией сервера.
3. Соберите пакет и установите его той же командой.

   У темы на основе Next нет `GizmoVersion` и скриптов: пересоберите тему и повторите ручную установку.
4. Перезапустите Gizmo Client на ПК.

Пока новая версия темы не готова, выберите для групп станций стандартную тему.
