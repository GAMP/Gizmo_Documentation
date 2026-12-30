---
title: Queue
order: 3.86
searchPhrases:
  - Queue
  - Waiting line
---

The section keeps the list of users waiting for a gaming station to become free. Use it when there are no free hosts: the administrator adds the user to the waiting line, and Gizmo calculates the expected time when the user can sit down.

The section opens from <cmd text="Queue"/> in the left menu. It is visible to operators with the **Waiting Lines -> Access** permission. Adding, moving and removing users requires the **Manage waiting lines** permission -- see [Permission card](./../../configure/operators-and-permissions/permissions/permission-card.md).

The waiting line itself is set up in **Settings -> Policies -> Queue** -- see [Queue](./../../configure/policies/queue.md).

## Tabs

Above the table are the tabs: **All** shows everyone who is waiting, and there is one tab for each host group of the current branch. If you add a user with the **All** option, they join the waiting line of every host group of the branch that is available to them.

## Waiting users table

-  **Position** -- the place in the line. The lower the value, the sooner the user's turn comes.

-  **Username** -- the user in the line.

-  **User group** -- the group the user belongs to. It defines the user's permissions and prices.

-  **Host group** -- the gaming stations the user is waiting for.

-  **Time in waiting line** -- how long the user has been waiting.

-  **Estimated time** -- approximately how long is left to wait for a host.

-  **Estimated host** -- the gaming station that will become free first.

When the estimated host is known, the row shows the <cmd text="Login"/> button: it logs the user in to that host. Click it when the host is free: the user cannot be logged in to a busy host. The button is shown to operators with the **User -> Login users** permission.

## Row actions

Right-click a row to open its context menu:

-  **Login to host** -- log the user in to a host. Requires the **User -> Login users** permission and the **Manage waiting lines** permission -- without it the context menu does not open.

-  **Move to top**, **Move up**, **Move down**, **Move to bottom** -- change the user's position in the line.

-  **Remove from current** -- remove the user from the current waiting line. **Remove from all** -- remove the user from all waiting lines. Both actions ask for confirmation.

## Adding to the line

Click <cmd text="Add to queue"/> in the top right corner. In the **Add to waiting line** window:

1. In **Select a host group**, select a suitable [host group](./stations/station-groups/_index.md), or **All** if any host will do.
2. Find the users with the search field and select them. You can add several users at once. Guest accounts are not shown in the search. A user who is already playing can be added to the waiting line of another host group.
3. Click <cmd text="Continue"/>.

> [!WARNING]
> 
> The narrower the selected group, the longer the wait: a user who accepts any host gets one sooner than a user waiting for a specific zone.
