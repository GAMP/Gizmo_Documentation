---
title: Management
order: 3.992
searchPhrases:
  - Management
  - Processes
  - Remote access
---

This page brings together the tools for working remotely with the club's client machines: running tasks, transferring files and the list of programs running on them. The left column with the host list and host actions is the same on all three tabs.

## Sections

-  [Tasks](./tasks.md) -- composing and running tasks manually on the checked hosts.

-  [Files](./files.md) -- transferring files between the operator's machine and the hosts.

-  [Processes](./processes.md) -- the programs running on the selected host and its CPU load.

Each tab is shown only to operators with its permission in the **Management** category: **Access tasks** for **Tasks**, **Manage files** for **Files**, **Manage processes** for **Processes**. The section opens on the first tab available to the operator.

## What the section is for

From here the club solves problems on a host without walking up to it. On this page you can:

-  see what is running on a guest's machine and end a frozen program;

-  turn hosts on and off and restart them;

-  restart the client shell;

-  connect to a host's desktop;

-  run tasks;

-  transfer files to and from hosts.

## Host list and host actions

It takes up the left column and is the same on all three tabs.

### Host filters

They are in the bar above the work area and narrow down the list of machines.

-  **Branch** -- leaves the hosts of the selected branch.

-  **Host group** -- leaves the hosts of the selected [host group](./../stations/station-groups/_index.md).

Both conditions are cleared with the <cmd text="Clear all"/> link.

### Selecting hosts

Hosts are grouped by host group; expand or collapse a group with the arrow button on the right. The <cmd text="Collapse all"/> link collapses all groups at once (when they are collapsed, the link changes to <cmd text="Expand all"/>), and the **Select all Hosts** checkbox checks all hosts in the list.

### Actions

The bar above the list. On the left is the counter of checked hosts, and to its right are the action icons. Until you check at least one host, the actions are unavailable.

-  **Turn off** -- turns the host off.

-  **Turn on** -- turns the host on.

-  **Restart** -- restarts the host.

-  **Remote control** -- opens the host's remote desktop.

-  **View** -- shows the host's screen.

The <cmd text="..."/> icon opens the full menu of actions:

-  **Hosts** group -- **Turn off**, **Turn on**, **Restart**, and also:
   -  the **Shell** submenu -- **Admin mode on** and **Admin mode off** (the **Manage maintenance** permission);
   -  **Restart shell** -- restarts the Gizmo Client shell (the **Restart client module** permission);
   -  the **System** submenu -- **Lock** and **Unlock** (the **Input lock** permission), **In order** and **Out of order**, **Security enable** and **Security disable** (the **Security** permission).

-  A group without a header -- **Remote control** (the **Remote control** permission) and **View** (the **Remote control view** permission).

-  **View user** -- opens the card of the user logged in on the host.

The commands work the same way as on the [Map](./../map/_index.md). Working with the remote desktop is described in detail in [Remote access](./../map/remote-access.md).

## What the page consists of

The section has three tabs: **Tasks**, **Files** and **Processes**.

<view defs="hierarchy=none" display="List"/>
