---
title: Endpoint card
order: 1
---

**IMAGE: Endpoint edit card in Gizmo Manager with the Name, Number, Slots, Branch, Host Group, Layouts and Controller fields**

The card opens when you create a new endpoint manually or edit an existing one. It has two blocks: **Endpoint details** and **Endpoint organization**.

## Endpoint details

-  **Name** -- the endpoint name. It is shown in the host list, on the club map and in search results. Required, up to 45 characters.

-  **Number** -- the endpoint's number in Gizmo. Required, starts from 1.

-  **Slots** -- how many users can be logged in on this endpoint at the same time. Starts from 1, the default is 1.

## Endpoint organization

-  **Branch** -- narrows down the **Host Group**, **Layouts** and **Controller** lists to the items of the selected branch. The endpoint's branch itself is set by its host group. When you change the branch, these three fields are cleared. Required.

-  **Host Group** -- the group the endpoint belongs to. Required. The group sets the endpoint's branch, and tariffs and time offers are linked to host groups in their own settings. The shell theme, app group and security profile of the group do not apply to an endpoint, since there is no Gizmo Client on it.

-  **Layouts** -- the layouts the endpoint is shown on in the <cmd text="Map"/> section. You can select several.

-  **Controller** -- the controller linked to the endpoint. You need it to turn the HDMI signal at this station on and off remotely. Optional.

## Actions

-  <cmd text="Delete"/> -- at the bottom of the card of an existing endpoint. Deletes the endpoint.

-  <cmd text="Save"/> and <cmd text="Cancel"/> -- appear on the bar at the bottom when there are unsaved changes.
