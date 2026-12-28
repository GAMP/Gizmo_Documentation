---
title: Tasks
order: 1
---

The tab runs tasks on client machines manually -- processes, scripts, notifications and folder redirects (junctions). A task can be composed right here or filled in from a task prepared in advance.

Use this tab for one-off manual runs: send a message to all machines in the room, run a script on one host, apply an action to a whole group. Tasks for regular use are created and set up on the [Tasks](./../stations/zadachi.md) tab of the **Hosts** section, and their automatic run on the [Task Activations](./../stations/task-activations.md) tab.

The left column with the host list and host actions is the same on all tabs of the section and is described in [Management](./_index.md). Until a host is checked, the work area shows "No host selected". The tab requires the **Access tasks** permission.

## Run a task

The block is called **Run a task**.

-  **Task type** -- **Script**, **Process**, **Notification** or **Junction**. The set of fields below depends on the type.

-  **Task template** -- optional. Start typing a name and select one of the tasks of the selected type. Its parameters are copied into the fields below; the template itself does not change when you edit the fields.

Fields for the **Process** type:

-  **File Name** -- the program to run.
-  **Arguments** -- command line arguments.
-  **Working Directory** -- the folder the program starts in.
-  **Wait for exit** -- wait until the program finishes.
-  **Invisible** -- run without showing a window.

Fields for the **Script** type:

-  **Script Type** -- **Batch**, **VB Script** or **Registry Script**.
-  **Script** -- the script text.
-  **Wait for exit** and **Invisible** -- the same as for a process.

Fields for the **Notification** type:

-  **Title** and **Message** -- the notification text shown on the client PC.
-  **Wait for acknowledgement** -- wait until the user confirms the notification.

Fields for the **Junction** type:

-  **Junction Point** -- the path of the folder to redirect.
-  **Destination Path** -- the folder it points to.
-  **Delete junction point** -- if a folder already exists at the **Junction Point** path, delete it before creating the link.

More about the task types and their parameters -- in [Task card](./../stations/prilozheniya/kartochka-redaktirovaniya-ispolnyaemogo-fayla/kartochka-zadachi.md).

<cmd text="Execute"/> -- the button in the top right corner. Sends the task to all checked hosts. The button is unavailable until at least one host is checked and the required fields are filled in. While the task is being sent, the button turns into <cmd text="Cancel"/>.

## Logs

A collapsible bar at the bottom of the tab. It shows how the tasks sent to the hosts ended: next to the name you see the **Active** and **Failed** counters. The columns: **Date**, **Host**, **Action**, **Status**, **Result**, **Error message**. The <cmd text="Clear log"/> button clears the list.
