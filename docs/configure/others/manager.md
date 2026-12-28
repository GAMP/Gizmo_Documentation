---
title: Manager settings
order: 3
searchPhrases:
  - User search
  - Search priority
  - Default user type
  - Advanced Login
  - Log out after shift
---

This section holds the settings of Gizmo Manager itself: in what order user search results are ranked, which user type the **Advanced Login** window offers first, and whether the operator is logged out after closing a shift.

The section opens in **Settings -> Other -> Manager settings**.

**IMAGE: Settings -> Other -> Manager settings page with the User search, Default user settings at login and Shift blocks**

## User search

The list of fields Gizmo Manager searches users by. Drag a field by the drag handle <icon code="grip-vertical" /> to change its place in the list: the higher the field, the higher its priority.

Fields in the list:

-  **Mobile phone**
-  **Username**
-  **Identification number**
-  **First and last name**
-  **Last and first name**
-  **First name**
-  **Last name**
-  **Email**
-  **Attributes** -- values of [user attributes](./../server/attributes/_index.md).
-  **Phone**
-  **User group**

By default, the fields go in the order shown above.

How the priority works: the search results are ranked first by how well the value matches -- an exact match comes before a match at the beginning of the value, and that comes before a match anywhere in the value. The field priority decides the order only among results with the same match quality. For example, if the search value fully matches one user's phone and another user's username, the user whose field is higher in this list comes first.

The **First and last name** and **Last and first name** fields are used only when the search value looks like a name made of several words, for example `John Smith`.

The order applies to user search in Gizmo Manager -- for example, in the global search and in the user selection field of a sale or a reservation. Guest accounts are not included in this search.

## Default user settings at login

-  **Default user type at login** -- which user type is selected when the **Advanced Login** window opens: **Member** or **Guest**. The default is **Member**.

The setting works only if the operator has permission to log in both members and guests. If the operator can log in only one type, that type is selected regardless of this setting.

## Shift

-  **Log out of the manager after closing the shift** -- when on, after the operator closes the shift, Gizmo Manager logs them out and shows the sign-in screen. When off, Gizmo Manager offers to start a new shift. Off by default.

Click <cmd text="Save"/> to apply the changes or <cmd text="Cancel"/> to discard them.

> [!NOTE]
>
> These settings are stored on the server and apply to every Gizmo Manager connected to it.

## See also

-  [How to manage shifts in the Manager](./../../tutorials/operations/shifts.md)
-  [Map](./../../tutorials/operations/reading-the-map.md) -- the **Log In** command that opens the **Advanced Login** window.
