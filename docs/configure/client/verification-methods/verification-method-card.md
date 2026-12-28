---
title: Verification method card
order: 1
---

**IMAGE: the Add method page with the Enable switch, the Method / Provider, Mechanism, Custom display name fields and the Primary switch**

The verification method card opens when you click <cmd text="Add method"/> on the **Methods** tab of the [Verification methods](./_index.md) page, or when you double-click a method row.

The method is added to the list that was open when you clicked <cmd text="Add method"/> -- **Registration** or **Password recovery**.

## Fields

-  **Enable** -- the switch in the card header. Whether the method is offered to users. On by default.

-  **Method / Provider** -- the integration the method works through. The list shows integrations as "name (type)". It has only the integrations that have at least one mechanism suitable for the current list and not yet added to it. Integrations that are turned off are listed too, but the method starts working only after the integration is turned on. Required.

-  **Mechanism** -- how the integration delivers the confirmation: SMS, flash call, Telegram, email and so on. The list depends on the selected integration; if it has only one suitable mechanism, it is selected automatically. Required. What each mechanism does is described in [Verification methods](./_index.md).

-  **Custom display name** -- the name of the method the user sees on the sign-up or recovery screen, for example "SMS code" or "Telegram". Required, up to 45 characters.

-  **Primary** -- whether the method is shown on the first screen. On by default. Methods without it are hidden until the user fails to complete verification with another method.

Click <cmd text="Save"/> to add the method or <cmd text="Cancel"/> to return to the list without saving. A new method goes to the end of the list.

> [!NOTE]
>
> The same integration and mechanism can be added to one list only once. If such a method is already in the list but turned off, turn it back on instead of adding it again.

## Editing a method

In an existing method you can change **Enable**, **Custom display name** and **Primary**. The **Method / Provider** and **Mechanism** fields are read-only: to use a different integration or mechanism, add a new method and delete the old one.

To delete a method, click <cmd text="Delete"/> at the bottom of the card and confirm. The method is deleted permanently; you can add it again later.
