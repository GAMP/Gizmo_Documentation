---
title: Executable card
order: 2
---

The card opens when you create a new executable in an app or open an existing one. On the left there is the **Navigation** menu with the **Main**, **Personal Files**, **Deployments**, **Licenses** and **Tasks** items; the counter next to an item shows how many items are linked.

## Main

-  **Status** -- the main switch shows or hides the executable in the shell. It is on by default. Below it is a table with the **Branch** and **Enable** columns: turn on the branches where the executable is available. When the main switch is off, the branch switches are unavailable.

-  **Visual Options** -- how the executable looks:

   -  **Caption** -- the shortcut name shown in the shell when you hover over the app card.

   -  **Description** -- the shortcut description shown when the app details are opened. Up to 255 characters.

   -  **Image** -- the executable icon shown when you hover over the app card; added with **Add icon**. Aspect ratio 1:1, 256×256 px recommended.

-  **Executable parameters** -- the shortcut parameters themselves:

   -  **Executable path** -- the path to the .exe or other executable file on the client PC.

   -  **Arguments** -- launch arguments, if the executable supports them.

   -  **Working directory** -- the executable's working folder. It is usually the folder the executable is in.

-  **Executable organization** -- two multi-select fields. Option and mode names are shown in English in any interface language.

   -  **Executable Options** -- additional launch options:

      -  **Auto Launch** -- launches the executable right after the preparatory actions are done (deployment profiles, tasks and so on). If it is off, the user has to click twice: the first time to run the preparatory actions, the second time to confirm the launch.

      -  **Monitor Children** -- Gizmo Client tracks not only the executable itself but also the child processes the app starts (for example, separate launchers or anti-cheat modules).

      -  **Terminate Child Processes** -- ends every process started by the executable as soon as the executable itself exits.

      -  **Multirun** -- lets the user start several instances of the same executable by clicking it again.

      -  **Quick Launch** -- adds the executable to the quick launch bar on the client's home screen.

      -  **Ignore Execution Limit** -- allows this app to launch even if another app is already running. It ignores the limit on running several apps at the same time set in <cmd text="Settings"/>.

      -  **Shell Execute** -- lets the system choose how to run the app when it is launched.

   -  **Executable Modes** -- labels that describe the executable: Application, Game, Settings, Utility, Single Player, LAN Multiplayer, Co-Op LAN, Co-Op Online, Split Screen, Free To Play, Requires Subscription, Free Trial, One Time Purchase. You can choose several. The guest sees them when hovering over the shortcut in the shell. They do not affect how the app works -- they are information only.

## Personal Files

This tab lets you attach personal user files (PUF) to the executable. PUF saves the specified folders from the client PC to the server and restores them when the app is launched or when the user logs in on any PC in the club. It is useful for keeping game saves and syncing them between gaming stations and branches.

-  **Select personal file** -- attaches an existing PUF, if any have been created.

-  <cmd text="+ Create new personal file"/> -- opens the [card of a new PUF](./lichnye-fayly-polzovateley.md). After you save it, the PUF is attached to this executable automatically.

## Deployments

This tab lets you attach deployment profiles to the executable. A deployment updates a folder on the client PC with files from a source folder (usually on the server). It compares the source and destination folders and copies only the files that differ, and if needed deletes files on the client that are no longer in the source. It is suitable for updating games on client PCs and for deploying any files and folders.

-  **Select deployment** -- attaches an existing deployment profile, if any have been created.

-  <cmd text="+ Create new deployment"/> -- opens the [card of a new deployment profile](./razvertyvaniya.md). After you save it, the profile is attached to this executable automatically.

## Licenses

This tab lets you link club licenses to the executable. Their type depends on the launcher -- not all launchers are supported.

-  **License Reservation Strategy** -- how licenses are distributed between clients at launch:

   -  **First available** (default) -- the first free key is reserved, starting from the topmost license set. If none of the listed sets has a free license, the reservation fails.

   -  **One from each** -- one free license is reserved from each set. If at least one of the listed sets has no free license, the reservation fails.

-  **Licenses pool**:

   -  **Select license** -- attaches an existing license profile, if any have been created.

   -  <cmd text="+ Create new license"/> -- opens the [card of a new license profile](./kartochka-licenziy.md). After you save it, the profile is attached to this executable automatically. The card does not open if the license plugin is not enabled on the server -- see the warning in the license card article.

## Tasks

This tab lets you select tasks, create them and assign them to events. Tasks are scripts, notifications or other actions Gizmo performs when the specified condition occurs.

-  **Select task** -- attaches an existing task to the selected event.

-  <cmd text="+ Create new task"/> -- opens the [card of a new task](./kartochka-zadachi.md).

-  Available events:

   -  **Pre Deploy** -- run before the app's files start deploying.

   -  **Pre License Management** -- run before a license is assigned to the client PC.

   -  **Pre Launch** -- run before the executable they are linked to starts.

   -  **Post Termination** -- run after the process started by the executable ends.

A new task is not attached automatically: after you create it, select it in the **Select task** field for the event you need. The number of tasks is shown in brackets next to the event name. Change the order of tasks within an event by dragging them.

## Menu of linked items

Each linked PUF, deployment profile and license profile has a menu:

-  **Edit** -- opens its card.

-  **Unlink** -- detaches it from this executable.

-  **Remove everywhere** -- after confirmation, detaches it from all executables.

A linked task has the **Edit** and **Unlink** commands.

## Actions

-  **Duplicate Executable** -- in the card header; opens a dialog where you enter the **Caption** of the copy.

-  **Delete** -- at the bottom of the card; deletes the executable.

For the order in which Gizmo runs deployments, PUF, licenses and tasks at launch, see [What happens when an application is launched](./../../../../../articles/app-launch-sequence.md).
