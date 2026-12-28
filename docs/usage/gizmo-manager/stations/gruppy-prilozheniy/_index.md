---
title: App Groups
order: 6
---

**IMAGE: App Groups tab in Gizmo Manager with the list of app groups**

An app group combines several apps into one set that you can assign to a host group -- instead of linking each app to each host separately.

A new Gizmo database already contains one app group, **Default**.

## Group list

-  **Name** -- the name of the app group.

To open the [edit card](./kartochka-redaktirovaniya-gruppy-prilozheniya.md) of a group, double-click its row.

## Actions

-  **{0} Selected** -- the number of selected groups.

-  **Delete** -- deletes the selected app groups.

-  **Create application group** -- opens the card of a new group.

You assign a finished group to hosts in the [host group card](./../station-groups/station-group-card.md), in the **Application Group** field. A user group can override it: if **App group override** is enabled in the [user group card](./../../users/user-groups/user-group-card.md), its members get the app group of the user group instead of the one set for the host group.

> [!NOTE]
> The tab requires the **Applications -> Access** operator permission. See [Permissions](./../../../../configure/operators-and-permissions/permissions/_index.md).
