---
title: User card
order: 2
properties: []
---

The card holds everything about one guest: their details, group, money, time, points and visit history. It comes in two forms: the form for creating a new account and the profile of an existing user.

-  The <cmd text="Create User"/> button in the [user list](./_index.md) opens the form for a new account. It is filled in and saved in one go.

-  Double-clicking a row in the list opens the user's profile. The profile has no common Save button: details are changed through separate dialogs, and each dialog saves its own changes.

## Form for a new account

Changes are saved with the <cmd text="Save"/> button in the top right corner, and <cmd text="Cancel"/> discards them. Until the changes are saved, the top of the screen shows the "Unsaved changes" label.

**IMAGE: Form for a new user with the user information column, status, user group, notes and attributes**

### User overview

The left column.

-  <cmd text="Set picture"/> -- the user's avatar. A selected picture is removed with <cmd text="Remove"/>.

-  **First name** and **Last name**.

-  **Username** -- the login the guest uses to sign in to the client shell. Required.

-  **Email**.

-  **Mobile phone** and **Additional phone** -- the country code is selected to the left of the number.

-  **Address** block -- **Country**, **Address**, **Postal code**, **City**.

-  **Individual ID number** block -- the **Identity** field: the number of the guest's ID document.

-  **Gender** -- **Unspecified**, **Male** or **Female**.

-  **Birth date**.

Which fields are required is set by the user's group -- the **Required user information** block in the [User group card](./../user-groups/user-group-card.md).

### Status

-  **Account is disabled** -- the user cannot log in.

-  **Request user data** -- at login, the user is asked to fill in the missing details.

### User organization

The **User group** field -- the group whose rules apply to the user: host access, ways to pay for time, discount, credit and points. The **Members** group suits regular registered customers. See [User groups](./../user-groups/_index.md).

### Notes and attributes

-  **Notes** -- the operator's internal notes. A new note is added with the **+** icon. The operator chooses the color of the note.

-  **Attributes** -- extra fields created in [Attributes](./../../../../configure/server/attributes/_index.md).

## User profile

The left column of the profile shows the account summary: the picture, name, the **Guest** or **Not Verified** label (if applicable), the linked RFID card, **Balance**, **Deposits**, **Points** and **Time**. The **Not Verified** label and the RFID icon are shown if **Registration verification** is on (see [Shell](./../../../../configure/client/shell.md)).

Under the summary:

-  **Ban** -- shown for a banned user: **Banned till** a date or until **further notice**.

-  The user group. The pencil icon next to it opens the **Edit user group** dialog. It is available with the **User -> Change usergroup** permission.

-  **Credit available** -- the credit limit from the user group card.

-  **User info** -- **Contact information**, **Address**, **Individual ID number** and birth date. The menu of the block has the items **Edit personal information**, **Edit contact information** and **Edit address**. They require the **User -> Edit** permission.

-  **Attributes** -- the user's attributes. The pencil icon opens the **Edit attributes** dialog.

### Profile tabs

The tabs are on the right, in this order:

-  **Time products** -- the purchased time products. You can remove a time product from the guest. Its invoice is not voided and the money is not refunded: if you need to return the payment, void the invoice.

-  **Purchases** -- the guest's purchase history.

-  **Sessions** -- all the guest's sessions: host name, start and end time, duration. The host name in a row is the PC the guest sat at.

-  **Deposits** -- the history of deposit operations: top-ups and withdrawals.

-  **Assets** -- the assets issued to the guest. The tab has the <cmd text="Check out asset"/> button; an asset checked in the list is taken back with the <cmd text="Check in"/> button.

-  **Notes** -- the operator's notes about the guest. A new note is added with the <cmd text="Add Note"/> button; a note is edited or deleted from its menu.

-  **Ban log** -- the history of the user's bans. The tab has the <cmd text="Ban"/> button, and for a banned user -- <cmd text="Renew ban"/> and <cmd text="Unban"/>.

-  **Stats** -- a summary of the guest. The tab is visible only with the **User -> View stats** permission.
   -  **Money spent** -- in total and broken down into **Products**, **Fixed time**, **Sessions** and **Time products**;
   -  **Deposits** and **Withdrawals**;
   -  **Points earned** and **Points redeemed**;
   -  **Login time** and **Logins** -- the number of logins;
   -  **Member for** -- how many days have passed since registration.

-  **Rewards** -- the challenge rewards of the guest, see [Rewards](./../rewards.md).

**IMAGE: Stats tab of the user profile with money spent, deposits, points and logins**

### Actions

In the top right corner of the profile are the <cmd text="Sell"/> button, which opens a sale for this user (permission **Sales -> Access**), and the <cmd text="Actions"/> menu. The menu shows only the items that apply to the user's current state:

-  **Request user data** -- ask the guest to fill in the missing details. Permission **User -> Edit**.

-  **Reset password** -- clear the user's password after you confirm it in the dialog. Permission **User -> Reset password**.

-  **Set picture** -- change the avatar. Permission **User -> Edit**.

-  **Assign RFID card** / **Unassign RFID card** -- link an RFID card to the user or unlink it. Permission **User -> Edit**.

-  **Ban user** -- block the guest's access to hosts permanently or for a set period; **Renew ban** -- change the ban period of a banned user. Permission **User -> Ban user**.

-  **Unban user** -- lift the ban. Permission **User -> Unban user**.

-  **Withdraw** -- return money from the deposit to the guest. Permission **Sales -> Withdraw**.

-  **Allow time credit** / **Disallow time credit** -- let the guest play on time credit or take this away. Valid until the guest logs out, then the group setting applies again. Permission **Sales -> Allow time credit**.

-  **Close balance** -- open the user's unpaid orders to pay off the debt. If the user is logged in or has assets checked out, Gizmo asks for confirmation, then ends the session, invoices it and marks the assets as returned. Permission **Sales -> Access**.

-  **Delete user** -- move the account to the deleted ones; **Restore** -- return a deleted account. Permission **User -> Delete**.

-  **Hard delete** -- remove the account for good. Permission **User -> Hard delete**.

**IMAGE: The Actions menu of the user profile**

> [!WARNING]
>
> Reset a password only at the request of the account owner and after you verify their identity.

How to create an account and top up a deposit is described in [Customer accounts](./../../../../tutorials/staff/user-accounts-guide.md).
