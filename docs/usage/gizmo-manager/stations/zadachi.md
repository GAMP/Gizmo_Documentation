---
title: Tasks
order: 10
---

This section is where you manage tasks. Tasks are scripts, notifications or other actions Gizmo performs when the specified event occurs.

## Task list

-  **Name** -- the task name.

-  **Type** -- the task type: process, junction, script or notification.

-  **Used by Executables** -- how many executables the task is assigned to.

-  **Task activations** -- the events on the gaming station the task is assigned to, shown as badges: **Startup**, **Shutdown**, **Login**, **Logout**.

To open a task card, double-click its row. A task is deleted from its card.

You assign a task to events on the [Task Activations](./task-activations.md) tab, and to an app launch in the [executable card](./prilozheniya/kartochka-redaktirovaniya-ispolnyaemogo-fayla/_index.md), on the **Tasks** tab.

## Actions

-  **Create task** -- opens the card of a new task.

-  The search button above the list opens the search field and the **Type** filter. **Clear all** resets the filters.

> [!NOTE]
> The tab requires the **Tasks -> Access** operator permission. See [Permissions](./../../../configure/operators-and-permissions/permissions/_index.md).

## Task types

When you create a task, first choose its type on a separate screen and click <cmd text="Continue"/>:

-  **Process** -- starts a specific process on the client PC.

-  **Junction** -- creates a symbolic link (junction) on the client PC.

-  **Script** -- runs a script in the selected language.

-  **Notification** -- shows a notification on the user's screen.

The selected type is then shown at the top of the card as **Task type**. Below it are the **Name** field and the **Configuration** block; the set of fields depends on the type. The **Delete** button at the bottom of the card of an existing task deletes it.

## Process

-  **Name** -- the task name.

-  **File Name** -- the path to the process or its system name used to start it.

-  **Arguments** -- the process launch arguments, if any.

-  **Working Directory** -- the process's working folder.

-  **Wait for exit** -- other tasks and events do not run until the process ends.

-  **Invisible** -- the task runs in the background, invisible to the user. If the process opens its own windows or apps, they are still visible. We recommend turning this on.

## Junction

-  **Name** -- the task name.

-  **Junction Point** -- the path where the junction is created.

-  **Destination Path** -- the folder where the files are actually stored; the junction created at the path from the **Junction Point** field points to it.

-  **Delete junction point** -- whether to delete a folder with the same name that already exists at the path from the **Junction Point** field.

## Script

-  **Name** -- the task name.

-  **Script Type** -- the script language and how it runs:

   -  **Batch** -- the syntax used in .bat files.

   -  **VB Script** -- the Visual Basic language.

   -  **Registry Script** -- registry script syntax; lets you change registry keys.

-  **Script** -- the script code itself.

-  **Wait for exit** -- other tasks and events do not run until the script ends.

-  **Invisible** -- the task runs in the background, invisible to the user. We recommend turning this on.

## Notification

-  **Name** -- the task name.

-  **Title** -- the notification title the user sees.

-  **Message** -- the text of the notification the user sees.

-  **Wait for acknowledgement** -- the notification stays on the screen until the user closes it.

Ready-made scripts for common tasks -- delete a folder, close a program, block a website, hide the taskbar -- are in [Useful task scripts](./../../../articles/useful-task-scripts.md).
