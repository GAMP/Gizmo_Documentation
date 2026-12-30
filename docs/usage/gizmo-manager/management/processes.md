---
title: Processes
order: 3
---

The tab shows the programs running on the selected client machine.

Use this tab to understand what is happening on a guest's host without walking up to it: see the CPU load, find the program you need in the list and end a frozen one.

The left column with the host list and host actions is the same on all tabs of the section and is described in [Management](./_index.md). Until a host is selected, the work area shows "No host selected". The tab requires the **Manage processes** permission.

## Process list filters

They are in the bar above the process list.

-  **Host** -- the host whose processes are shown.

-  **Process name** -- enter the full process name; letter case does not matter.

## Indicators

They are on the right side of the same bar and refer to the selected host.

-  **CPU:** -- the host's CPU load in percent.

-  **Processes:** -- how many processes are running on it.

## Columns

-  **Process** -- the process name.

-  **CPU** -- the CPU load created by the process.

-  **Process ID** -- the process identifier.

-  **Parent ID** -- the identifier of the process that started it.

-  **Command line** -- the command line the process was started with.

-  **Version**, **Description**, **Company** -- data from the properties of the executable file.

## Ending a process

The <cmd text="..."/> button in a process row opens the menu:

-  **Terminate** -- ends the process on the selected host.

-  **Terminate on selected** -- ends the process with the same name on all hosts checked in the left column.

-  **Terminate on all** -- ends the process with the same name on all hosts in the list, including the unchecked ones, without confirmation.

## Refreshing the list

The <cmd text="Refresh"/> button in the top right corner of the work area reloads the list immediately. The arrow next to the button sets how often the list refreshes by itself:

-  **Refresh rate high**;

-  **Refresh rate medium**;

-  **Refresh rate low**;

-  **Paused** -- the list refreshes only manually, with the button.

## Logs

A collapsible bar at the bottom of the tab. It shows how the commands sent to the hosts ended: next to the name you see the **Active** and **Failed** counters. The columns: **Date**, **Host**, **Action**, **Status**, **Result**, **Error message**. The <cmd text="Clear log"/> button clears the list.
