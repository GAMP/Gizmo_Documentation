---
title: User attributes
order: 2
searchPhrases:
  - attributes
  - custom user fields
  - additional user fields
---

**User attributes** are extra fields that you add to customer accounts yourself. Use them to keep data that the standard user card has no field for: a club card number, a nickname from a tournament system, an ID card number, a note for regulars and so on.

An attribute has two parts:

-  the **attribute itself** -- a field that is created once for the whole club in the Gizmo Manager settings;

-  the **attribute value** -- the text you fill in for a specific user. Each user can have their own value, and users who don't need the field don't get it at all.

## Step 1. Create an attribute

1. Open **Settings -> Server -> Attributes**.
2. Click <cmd text="Create attribute"/>.
3. Fill in the fields:
   -  **Key** -- the unique ID of the attribute, up to 45 characters. Required.
   -  **Name** -- the name of the field that operators see on the user page, up to 45 characters. If you leave it empty, Gizmo Manager shows the key instead.
4. Save the attribute.

**IMAGE: the Settings -> Server -> Attributes page with the new attribute in the table**

For the section fields, see [Attributes](./../configure/server/attributes/_index.md) and [Attribute card](./../configure/server/attributes/attribute-card.md).

## Step 2. Fill in the value for a user

**For an existing user.** Open **Users** and double-click the user -- the user page opens. If at least one attribute exists in the club, the page shows the **Attributes** block. Click the pencil icon in the block (the **Edit attributes** command) -- the **Edit attributes** window opens. The window has a button with **+** for every attribute the user doesn't have yet. Click the button -- a text field for the value appears. Enter the value and click <cmd text="Save"/>.

**For a new user.** When you create a user with the <cmd text="Create User"/> button, the form has the same **Attributes** block with the attribute buttons. Fill in the values and save the user.

**IMAGE: the Edit attributes window with one filled-in attribute and buttons for adding the others**

To remove an attribute from a user, click the trash icon next to its value and save the changes. Only the value of this user is removed; the attribute itself stays in the settings.

The value is any text up to 255 characters. Gizmo does not check its format.

> [!NOTE]
>
> Attributes can't be edited for guest accounts and for deleted users. If no attributes are created in the settings, the **Attributes** block isn't shown on the user page.

## Where attributes are used

-  **Gizmo Manager** -- the values are shown in the **Attributes** block on the user page and in the new user form. In the user list, filters and reports, attributes are not shown.

-  **Gizmo API** -- external systems can read and write attribute values: the `Attributes` endpoints manage the list of attributes, and the `Users` endpoints (`/users/{id}/attributes`) manage the values of a specific user. In API v1, a value can also be set and read by the attribute key. See [Users](./../for-developers/api-reference/v3/users.md).

-  **Sign-in plugins** -- server plugins for signing in through an external system automatically create their own attribute (its key starts with `AuthHandler:`) and keep the user's ID in the external system in it. This is how Gizmo links an external account to a local one.

> [!CAUTION]
>
> When you delete an attribute in the settings, its values are deleted from all users. Don't delete the attributes created by sign-in plugins: users who sign in through the plugin will lose the link to their Gizmo accounts and may be unable to sign in.

When a user is deleted permanently, their attribute values are deleted too.
