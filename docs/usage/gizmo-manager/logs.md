---
title: Logs
order: 3.6
searchPhrases:
  - Log
---

**IMAGE: Logs section with the filter bar and the table of log records**

The **Logs** section collects the logs of the Gizmo system:

-  messages from Gizmo Client;

-  messages from Gizmo Server;

-  operations, critical errors and changes in how the service or the shell works;

-  notifications about tasks run with a timer and a scenario, about script runs and more.

The section opens from <cmd text="Logs"/> in the left menu. It is visible to operators who have the **Log** category checked in their permissions. Clearing the log requires the **Log -> Clear** permission -- see [Permission card](./../../configure/operators-and-permissions/permissions/permission-card.md).

The screen has a filter bar at the top and the table of records below it.

## Records table

Each row is one log record.

-  **Id** -- the record number. Records are sorted by Id in descending order: the newest are at the top of the list.

-  **Message** -- the text of the record: what exactly happened, a short description of the error.

-  **Category** -- which part of the system the record belongs to.

-  **Module type** -- which program made the record: the service, the manager, the client or the web manager.

-  **Module version** -- the version of the program that made the record.

-  **Host name** -- the host the event is linked to.

-  **Time** -- when the record appeared in the log.

Records are shown 50 per page. Use the "\< >" arrows in the bottom right corner of the page to move between pages.

While the page is open, new records do not appear live. To show new records in the log, click <cmd text="Refresh"/> in the top right corner.

## Record actions

Right-click a record to open its context menu:

-  **Open** -- opens the record card with the full text, including the exception (**Exception**) if there is one. The card also opens when you double-click the record.

-  **Reset** -- resets all filters.

-  **Copy** -- copies the record (Id, message, time, category, host and module data) to the clipboard.

-  **Clear All** -- deletes all records from the log. Requires the **Log -> Clear** permission.

> [!WARNING]
>
> **Clear All** deletes the records right away, without confirmation. They cannot be restored.

## Filters

The filters are in the bar above the table and work together: if you set several, only the records that match all the conditions remain.

### Module Type

Leaves only the records from the selected parts of the system. Select the ones you need in the list -- you can select several. By default all are selected, and the filter shows **All**.

-  **Service** -- Gizmo Server, that is, the server service itself.

-  **Manager** -- the Gizmo Manager app.

-  **Client** -- Gizmo Client on the gaming PCs.

-  **Web Manager** -- Gizmo Manager opened in a browser.

### Message Type

Leaves the records of the selected severity. You can select several types; by default all are selected:

-  **Information**

-  **Warning**

-  **Error**

-  **Event**

### Message

Searches the records by text. Select the condition, enter a word or part of it in the field and click <cmd text="Apply"/>. The conditions are:

-  **Contains** -- the text contains the entered fragment;

-  **Is Equal To** -- the text matches the entered value exactly;

-  **Starts With** / **Ends With** -- the text starts or ends with the entered fragment;

-  **Is Empty** / **Is Not Empty** -- the record has no text or has any text.

The search runs on the **Message** column -- the same text you see in the table. Letter case does not matter.

### Date

Limits the records by time. The period is set on the left, and two calendars with time fields for exact limits are on the right.

-  **Custom** -- any range: select the start and end dates in the calendars, and set the time if needed.

-  **Is Greater Than** -- everything after the specified moment.

-  **Is Less Than** -- everything before the specified moment.

-  **Daily**, **Weekly**, **Monthly**, **Yearly** -- the previous period and the first day of the current one, taking into account the business day start set for the club: **Daily** -- the previous and the current business day, **Weekly** -- the previous week from the first day of the business week and the first day of the current week, **Monthly** -- the previous calendar month and the first day of the current month, **Yearly** -- the previous calendar year and the first day of the current year.

The selected period applies when you click <cmd text="Apply"/> and is discarded with <cmd text="Cancel"/>.

If the table is still empty after you reset all the filters, the system has not recorded any events yet -- this happens on a freshly deployed server.
