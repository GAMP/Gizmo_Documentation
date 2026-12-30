---
title: Endpoints
order: 2
---

**IMAGE: Endpoints tab in Gizmo Manager with the list of endpoints**

This section lets you add and manage endpoints. Endpoints are gaming stations in Gizmo that cannot be connected to directly for technical reasons, but whose sales you still want to run through Gizmo for easy control. For example, game consoles or pool tables.

Devices cannot be added here automatically -- you have to create them manually.

## Endpoint list

-  **Number** -- the station's number.

-  **Name** -- the endpoint name in Gizmo.

-  **Slots** -- how many users can be logged in on the endpoint at the same time.

-  **Branch** -- the branch the endpoint belongs to. It is the branch of the endpoint's host group.

-  **Host Group** -- the group the endpoint is linked to.

-  **Layouts** -- the layouts the endpoint is shown on in the <cmd text="Map"/> section.

-  **IP Address** and **Version** -- not filled in for endpoints, since there is no Gizmo Client on them.

-  **Controller** -- the controller linked to the endpoint.

Above the list are the **Branch**, **Host Group** and **Layout** filters. The **Number**, **Name** and **Slots** columns can be sorted by clicking their headers.

## Actions

-  **Edit** -- opens the [edit card](./terminal-card.md) of the selected endpoint. If several endpoints are selected, it opens the **Edit hosts** dialog. The **Host Group** and the layouts are replaced in it for all the selected endpoints at once, and **Branch** only narrows down the group and layout lists. Always select a group and check all the layouts the endpoints must stay on. You can also open an endpoint's card by double-clicking it.

-  **Delete** -- deletes the selected endpoints.

-  **Create endpoint** -- creates a new endpoint.

The buttons require the **Hosts -> Edit**, **Hosts -> Delete** and **Hosts -> Create** operator permissions. Without them, the buttons are inactive. See [Permissions](./../../../../configure/operators-and-permissions/permissions/_index.md).
