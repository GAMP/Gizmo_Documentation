---
title: Host Groups
order: 4
---

**IMAGE: Host Groups tab in Gizmo Manager with the group list and the Name, Branch, Skin, Application Group, Security Profile and Default Guests Group columns**

This section is where you create and manage host groups. These are groups of gaming stations that you can link tariffs (hourly rates), time products, security profiles and other settings to.

> [!IMPORTANT]
>
> The branch of a host is the branch of its host group. A PC that was added automatically when it first connected has no host group: assign one so that the group settings apply to it.

## Group list

-  **Name** -- the name of the host group.

-  **Branch** -- the branch the group is linked to.

-  **Skin** -- the client shell theme for the hosts in the group.

-  **Application Group** -- the set of apps available on the hosts in the group.

-  **Security Profile** -- the profile applied to the PCs in the group.

-  **Default Guests Group** -- the user group for guest accounts.

Above the list is the **Branch** filter.

## Actions

-  Double-click a group to open its [edit card](./station-group-card.md).

-  **Delete** -- deletes the selected host groups. After you confirm, the **Move host group hosts** dialog opens: choose the **Branch** and **Host Group** to move the hosts of the deleted groups to, then click <cmd text="Save"/>.

-  **Create host group** -- creates a new group and opens its edit card.

The tab requires the **Host groups -> Access** operator permission; creating and deleting require **Host groups -> Create** and **Host groups -> Delete**. See [Permissions](./../../../../configure/operators-and-permissions/permissions/_index.md).
