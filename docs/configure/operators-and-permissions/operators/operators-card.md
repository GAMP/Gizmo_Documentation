---
title: Operator card
order: 1
---

**IMAGE: the operator card with the Information, Permission, Shift, Address and Details blocks**

The operator card opens when you create a new operator or edit an existing one.

## Information

-  **First Name** -- the operator's first name.

-  **Last Name** -- the operator's last name.

-  **Username** -- the operator's login for Gizmo Manager. This field is required, 5 to 30 characters. The username must be unique among operators.

-  **Password** and **Repeat Password** -- for a new operator both fields are required. For an existing operator, fill in both fields only to change the password; if you leave them empty, the password stays the same. The password is 5 to 64 characters long.

-  **Email** -- the operator's email address. It must be unique among operators.

## Permission (required)

-  **Branches** -- the branches where the operator can work. You can choose several. This field is required.

-  **Permission preset** -- the permission set that defines which actions the operator can perform in the system. You choose it from the presets you set up in advance -- see [Permissions](./../permissions/_index.md). This field is required.

## Shift (required)

Sets whether this operator needs to open a shift. For a new operator **Disabled** is selected by default:

-  **Disabled** -- shifts are not used, and the operator can work without opening a shift.

-  **Optional** -- the operator can work with or without a shift.

-  **Mandatory** -- the operator must open a shift before starting work.

You cannot select **Disabled** while the operator has an open shift.

## Address (optional)

-  **Country/Region** -- the operator's country or region of residence.

-  **Postal code** -- the postal code.

-  **City** -- the city of residence.

-  **Address** -- the home address.

## Details (optional)

-  **Image** -- a photo or avatar of the operator. To choose one, click <cmd text="Set picture"/>. To delete the image, click <cmd text="Remove"/>.

-  **Mobile Phone** -- the operator's mobile phone number, with a country code selector.

-  **Additional phone** -- another contact phone number of the operator, with a country code selector.

-  **Gender** -- the operator's gender.

-  **Birth Date** -- the operator's date of birth.

To suspend an operator, click <cmd text="Suspend"/> in the bottom right corner of the page. The operator loses access to the system and moves to the **Suspended** tab of the operator list.

To restore access for a suspended operator, open their card and click <cmd text="Reactivate"/>. The button is not shown when you create a new operator.
