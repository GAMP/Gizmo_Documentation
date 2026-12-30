---
title: Host group card
order: 1
---

**IMAGE: Host group edit card in Gizmo Manager with the Name, Availability, Branch, Skin, Skin profile, Application Group, Security Profile and Default Guests Group fields**

The card opens when you create a new host group or edit an existing one. It has two blocks: **Host group details** and **Hostgroup organization**.

## Host group details

-  **Name** -- the name of the host group. Required, up to 45 characters.

**Availability** -- "Choose the necessary products, time offers and bundles". Here you choose which shop items guests can use on the hosts of this group:

-  the tree of product groups with a search field and the **Display and use** checkbox, which selects all items at once. Check a product group or a single item to make it available on the hosts of the group. Next to each product group, the number of selected items out of the total is shown;

-  the **Order** switch next to each item -- whether guests can order the item from a host of this group. It can be turned on only for an available item;

-  **Expand all** / **Collapse all** -- expand or collapse all product groups.

For a new group, products and bundles are available by default, and time offers have to be selected explicitly. The block can be changed only with the **Products -> Edit** operator permission.

## Hostgroup organization

-  **Branch** -- the branch the host group is linked to. Hosts of the group belong to this branch. Required.

-  **Skin** -- the client shell theme (skin) for the hosts in this group. If the field is empty, the default skin from [Skins](./../../../../configure/client/skins/_index.md) is used; its name is shown in the empty field.

-  **Skin profile** -- a specific profile within the selected theme. It lets you style the shell differently for different host groups.

-  **Application Group** -- the apps available on the hosts in this group. If no app group is set, the client shows all apps. A user group can override this setting with **App group override** (see [User group card](./../../users/user-groups/user-group-card.md)). If an app from the group is missing at the specified path on a particular PC, it is not shown in that PC's shell, unless a deployment is attached to its executable.

-  **Security Profile** -- the profile applied to all PCs in this group. A user group can override it with **Security profile override**.

-  **Default Guests Group** -- the user group that one-time (guest) accounts are placed in when they log in on hosts in this group. Gizmo Manager uses it for new guests in the **Advanced Login** window, in **Guest login (multiple)** and in **Sell** on the [map](./../../map/_index.md). If the field is empty, the guest group with the lowest ID is used.

## Actions

-  <cmd text="Duplicate host group"/> -- in the card header. Opens a dialog where you enter the name of the copy, then opens the card of the new group.

-  <cmd text="Delete"/> -- at the bottom of the card of an existing group. After you confirm, the **Move host group hosts** dialog opens: choose the **Branch** and **Host Group** to move the hosts of this group to.

-  <cmd text="Save"/> and <cmd text="Cancel"/> -- appear on the bar at the bottom when there are unsaved changes.
