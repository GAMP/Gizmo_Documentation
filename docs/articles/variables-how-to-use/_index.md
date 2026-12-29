---
title: Variables. How to use
order: 3
searchPhrases:
  - variables
  - environment variables
  - "%HOST_NUMBER%"
---

A **variable** is a name in percent signs, for example `%HOST_NUMBER%` or `%Games%`. You write it into a path or a command instead of a specific value, and Gizmo replaces it with the value at the moment the path is used. This way one setting works on every PC, even if the folders or user names on them are different.

## Kinds of variables

-  **Built-in Gizmo variables** -- Gizmo fills them in itself: host number and name, current user, current app and so on. The full list is in [Internal variables](./internal-variables.md).

-  **Your own variables** -- you create them in **Settings -> Server -> Variables** and set the value yourself. For example, the `%Games%` variable with the value `D:\Games` lets you write `%Games%\Dota 2\game\bin\win64\dota2.exe` in all apps. If the games folder moves to another disk, change one variable instead of every app. See [Variables](./../../configure/server/variables/_index.md) and [Adding a new variable](./../../configure/server/variables/add-new-var.md).

-  **Windows environment variables** -- `%LocalAppData%`, `%AppData%`, `%UserProfile%`, `%ProgramData%`, `%windir%` and others. Windows fills them in itself.

## How it works

Gizmo sets its variables as environment variables of the Gizmo process and then expands the paths with the standard Windows mechanism. That's why all three kinds of variables are written and work the same way.

-  Gizmo Client sets your variables with the **Client** scope when it starts. Gizmo Server sets the variables with the **Server** scope when the service starts. After you change a variable, restart Gizmo Client on the PCs (or Gizmo Server, for server variables) so that the new value is used.

-  The value of your variable can contain other variables, for example `%ProgramData%\Games`.

-  Variables about the user (`%CUR_USER%`, `%CUR_USER_ID%` and others) are filled in only while a user is logged in. Variables about the app (`%ENTRYTITLE%`, `%CUR_EXE_PATH%` and others) are filled in only while the app is being launched.

-  If a variable is not set, Gizmo leaves its name in the path as is -- for example, the path stays `%Games%\game.exe`. If an app doesn't start because of a wrong path, check that the variable exists and has the right scope.

## Where you can use variables

**In apps** -- in the [Executable card](./../../usage/gizmo-manager/stations/prilozheniya/kartochka-redaktirovaniya-ispolnyaemogo-fayla/_index.md):

-  **Executable path**, **Arguments** and **Working directory**. For example, the `%HOST_NUMBER%` argument passes the host number to the game. For ready-made examples, see [Paths and launch arguments for launchers and applications](./../../tutorials/client-shell/launch-arguments.md).

**In deployments** -- in the [Deployment card](./../../usage/gizmo-manager/stations/prilozheniya/kartochka-redaktirovaniya-ispolnyaemogo-fayla/razvertyvaniya.md):

-  **Source** and **Destination**, and also **Include files**, **Exclude files**, **Include directories** and **Exclude directories**. In the executable's paths, you can refer to the folders of its default deployment with `%ENTRYSOURCE%` and `%ENTRYDESTINATION%`.

**In personal user files** -- in the [PUF card](./../../usage/gizmo-manager/stations/prilozheniya/kartochka-redaktirovaniya-ispolnyaemogo-fayla/lichnye-fayly-polzovateley.md):

-  **Source** -- the folder with the game's saves or settings. Saves are often kept in the Windows user profile, so `%AppData%`, `%LocalAppData%` and `%UserProfile%` are handy here. See [How to keep guests' game progress between sessions](./../../tutorials/client-shell/personal-files.md).

**In tasks** -- in the [task card](./../../usage/gizmo-manager/stations/zadachi.md):

-  **Process** tasks -- **File Name**, **Arguments** and **Working Directory**;

-  **Junction** tasks -- **Junction Point** and **Destination Path**;

-  **Script** tasks -- the script and the processes it starts run with the variables already set, so you can use them inside the script as ordinary environment variables (`%HOST_NUMBER%` in cmd, `$env:HOST_NUMBER` in PowerShell). For examples, see [Useful task scripts](./../useful-task-scripts.md).

**On the server** -- variables with the **Server** scope can be used in server paths, for example in **User storage path** in the [File System](./../../configure/client/file-system.md) settings.

> [!TIP]
>
> To check what a variable turns into on a particular PC, create a **Script** task with the command `echo %HOST_NUMBER% > %PUBLIC%\vars.txt` (with the variable you need), assign it to the **Startup** event on the [Task Activations](./../../usage/gizmo-manager/stations/task-activations.md) tab, restart the PC and open the file `C:\Users\Public\vars.txt`.

## Articles in this section

<view defs="hierarchy=none" display="List"/>
