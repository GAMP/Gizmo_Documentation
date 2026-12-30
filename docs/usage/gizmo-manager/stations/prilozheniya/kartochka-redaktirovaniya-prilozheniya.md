---
title: App card
order: 1
---

**IMAGE: App edit card in Gizmo Manager with the Application details, Executables, Links, Cover, Application organization and Application info blocks**

The card opens when you create a new app or open an existing one.

## Application details

-  **Title** -- the name of the app card in the app list and in the client shell search.

-  **Description** -- the app description the user sees in the shell when opening the app details.

## Executables

The app's launch shortcuts. The <cmd text="Create Executable"/> button opens the [executable card](./kartochka-redaktirovaniya-ispolnyaemogo-fayla/_index.md). You can add any number of executables -- for example, one to launch the game with a "Personal account" and another to launch the same game with a "Club account".

The table has the **Executable**, **Licenses**, **Tasks** and **Branches** columns. The default executable is marked with the **Default** badge. Change the order of executables by dragging a row by the handle on the left. To open an executable, double-click its row.

The **...** button of a row opens a menu:

-  **Edit** -- opens the executable card.

-  **Set default** -- makes this executable the default one.

## Links

Links to sources that the user sees when opening the app details. Add them with the <cmd text="Add another link"/> button. Each link has these fields:

-  **Caption** -- the link name in the shell.

-  **URL** -- the link address.

-  **Description** -- the link description in the shell.

## Cover

The app's cover image in the client shell. The recommended resolution is 300×450 px, but any image with a 1:1.5 aspect ratio works. The image menu has the **Change image** and **Remove** commands.

## Application organization

-  **Application Group** -- the [app groups](./../gruppy-prilozheniy/_index.md) the app belongs to. You can select several groups. On a host whose host group (or the user group, if it overrides the app group) has an app group set, the client shows only the apps of that group. If no app group is assigned, the client shows all apps.

-  **Application Category** -- one of the categories you created or one of the defaults.

## Application info

Additional information that users see when opening the app details in the shell. Each field is added with its own button:

-  **Version** -- the app version.

-  **Developer** -- the app developer. Select it from the shared list of companies; to add a new company, use **Add new entry** in the list.

-  **Publisher** -- the app publisher. Selected from the same list; a new entry is added with **Add new entry**.

-  **Age rating** -- the minimum age to launch the app. First choose the rating type: **Manual** (you enter the age), **ESRB** or **PEGI** (you choose the rating, and Gizmo derives the age from it). The restriction works if **Age restrictions for applications** is on in <cmd text="Settings"/> -> <cmd text="Policies"/> -> <cmd text="Age Restrictions"/> (see [Age restrictions](./../../../../configure/policies/age-restrictions.md)); a user group can override this setting.

-  **Release date** -- the app's release date.

## Actions

-  **Duplicate Application** -- in the card header; opens a dialog where you enter the **Title** of the copy, then opens the card of the new app.

-  **Delete** -- at the bottom of the card; deletes the app. All its executables (the records in Gizmo; the game files on the PCs stay), links and launch statistics are permanently deleted together with it.

> [!WARNING]
>
> Save a new app before you create an executable: an executable can only be added to a saved app. If you leave an existing app card with unsaved changes, Manager asks whether to stay on the page or leave it -- unsaved changes are lost when you leave.
