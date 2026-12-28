---
title: Task card
order: 4
---

The card opens when you create a new task or edit an existing one. Tasks are scripts, notifications or other actions Gizmo performs when the specified event occurs.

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
