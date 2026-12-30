---
title: Users
order: 1
---

The tab holds the list of all the club's accounts and opens first when you go to the section. For each account you can see who it is, which group they are in, how much money, time and points they have, and whether they are at a host right now.

Use this tab for everyday work with guests: find the one you need, log them in on a host and log them out, top up the deposit, make a sale, ban and unban, delete and restore an account. Two service tools also start from here -- duplicate search and bulk import of customers from a file.

## Buttons in the top right corner

-  <cmd text="Create User"/> -- opens the form for a new account, see [User card](./user-card.md). The button requires the **User -> Create user (full)** or **User -> Create user (basic)** permission.

-  <cmd text="Actions"/> -- a menu with two items: **Import users** opens the window for importing a list from a file, and **Audit users** opens the duplicate search window. Both are described below. The menu is visible only to operators with the **User -> Edit** permission.

While the club has no accounts at all, the page shows the buttons <cmd text="Create user"/> and <cmd text="Import users"/> instead of the list.

## Actions on selected accounts

The bar above the list. On the left is the counter of checked accounts, and to its right are the icons of quick actions. Until you check at least one account, the actions are unavailable. Icons are shown for **Login**, **Logout**, **Close balance**, **Allow time credit** / **Disallow time credit**, **Ban** and **Delete**.

The <cmd text="..."/> icon opens the full list of actions. The same menu opens with a right click on the list.

-  **Login** -- logs the selected user in on a host. Shortcut `CTRL+L`.

-  **Logout** -- ends the user's session on the host. Shortcut `CTRL+ALT+L`.

-  **Sell** -- goes to making a sale for the selected user. Shortcut `CTRL+S`. Requires the **Sales -> Access** permission.

-  **Deposit** -- tops up the money deposit. Shortcut `CTRL+D`. Requires the **Sales -> Deposit** permission.

-  **Other actions** -- a submenu of sale-related actions:
   -  **Close balance** -- opens the window with the user's unpaid orders to pay off the debt. If the user is logged in or has assets checked out, Gizmo asks for confirmation, then ends the session, invoices it and marks the assets as returned. Shortcut `CTRL+B`. Requires the **Sales -> Access** permission.
   -  **Withdraw** -- returns money from the user's deposit. Shortcut `CTRL+ALT+D`. Requires the **Sales -> Withdraw** permission.
   -  **Billing options** -- billing settings of the user. Requires the **Sales -> Modify user billing options** permission.
   -  **Allow time credit** / **Disallow time credit** -- lets the user play on time credit or takes this away. Valid until the user logs out, then the group setting applies again. Only the item that applies to the user's current state is shown. Requires the **Sales -> Allow time credit** permission.

-  **Ban** (permission **User -> Ban user**), **Unban** (**User -> Unban user**), **Delete** and **Restore** (**User -> Delete**), **Hard delete** (**User -> Hard delete**). **Delete** moves the account to the deleted ones, from where it can be restored; **Hard delete** removes it for good.

-  **Assets** -- a submenu with the **Check out** and **Check in** actions: issue an asset to the user or take it back.

## Counters

They are on the right side of the actions bar and show the state of the whole database, whatever filter is selected.

-  **Deposits** -- the total money on all users' deposits.

-  **Users** -- the total number of accounts.

-  **Banned** -- the number of accounts with an active ban.

-  **Deleted** -- the number of deleted accounts.

## State filters

Buttons above the table. The selected button is highlighted, and only one works at a time.

-  **All** -- shows all accounts except deleted ones.

-  **Logged In** -- only users who are in a session.

-  **Guests** -- accounts of guest groups.

-  **Banned** -- accounts with an active ban.

-  **Deleted** -- deleted accounts.

## Search and filters

The button with the search and filter icons to the right above the table opens an extra search and filter bar.

-  **Search** -- the field to search the list.

-  **Fast filter** -- the same account state as the buttons above the table. The current value is shown next to the filter name.

-  **User group** -- leaves the accounts of the selected group.

-  **Birth date** -- leaves the accounts with a birth date in the given range.

The conditions you set are cleared with the <cmd text="Clear all"/> link, and the bar closes with the <cmd text="Cancel"/> button on the right.

## User list

Each row is one account. Double-click a row to open the user profile, see [User card](./user-card.md).

-  **Username** -- the login the guest uses to sign in to the client shell.

-  **First Name**, **Last Name** -- personal details from the card.

-  **User Group** -- the [group](./../user-groups/_index.md) the account belongs to.

-  **Session** -- the user's current session.

-  **Host** -- the host the user is at right now.

-  **Slot** -- the host slot the user occupies.

-  **Balance** -- the account's money balance. A negative value means debt.

-  **Time** -- the paid time left.

-  **Deposits** -- the amount on the deposit.

-  **Points** -- the loyalty points earned.

-  **Usage** -- what is being charged while the user is at a host.

-  **Age** -- the user's age.

-  **Created** -- the date and time the account was created.

-  **Conditions** -- status icons of the account: **Verified**, **Banned**, **Notes** (the account has notes) and **Issued Assets**. The legend of these icons opens with the **i** icon next to the counters.

The accounts are split into pages; use the arrows in the bottom right corner to move between them.

## The "User audit" window

Opens with **Actions** -> **Audit users**. It looks for accounts created twice for the same person: it compares accounts by contact details and, if set, merges the pairs it finds.

The window has three blocks.

-  **Check duplicates by** -- the comparison criteria: **Phone number** and **Email**. Both are on by default; you can keep just one, but at least one must be selected.

-  **Phone number country code** -- required. The country from the regional settings is filled in automatically. The code is needed to bring the numbers to one format before comparing them.

-  **Action** -- **Find duplicates**: only detect and report, the data does not change; **Merge duplicates**: detect and merge automatically.

> [!WARNING]
>
> Merging is permanent: the accounts are combined into one, and this cannot be undone. The window shows this warning when **Merge duplicates** is selected.

At the bottom of the window are two buttons: <cmd text="Cancel"/> closes the window without changes, and <cmd text="Run audit"/> starts the check. Keep the window open while the audit is running. When it finishes, the window shows how many duplicates were found or merged and by which criterion.

## The "Import Users" window

Opens with **Actions** -> **Import users**. It imports many accounts at once from an Excel spreadsheet.

-  **Phone number country code** -- required, as in the audit. It is used to bring the numbers to one format during the check and import.

-  **Upload area** -- drag the file into it or select it with the **browse** link. Supported formats are `.xls`, `.xlsx`, `.xlsm`, `.xlsb`, `.xlt`, `.xltx`, `.xltm`, and the file size limit is 50 MB.

Under the upload area is a reminder that the required user fields are checked before the import starts. Below it are two links that download `.xlsx` files:

-  <cmd text="Download template"/> -- a spreadsheet with the column headers only: Username, First Name, Last Name, Reg date, Birth date, Usergroup Name, Email, Mobile, Sex, Banned, Deposit, Points. Fill it in and upload it.

-  <cmd text="Download example"/> -- the same spreadsheet with three sample users that show the format of each column: dates, phone number, gender, the banned flag and the decimal separator for the deposit. The third user has only the required fields filled in. The example uses a user group that exists on your server (the default one, if it is set), so you can import it as is. The deposit separator depends on the selected country, so the link is active only after you choose **Phone number country code**.

At the bottom of the window are two buttons: <cmd text="Cancel"/> closes the window, and <cmd text="Continue"/> uploads the selected file and starts the check.

The import goes in several steps:

1. The file is checked: format and required fields. Keep the window open while the check is running.
2. If the file has duplicate rows, the window says so. Rows with a phone number or email that already exists in the database also count as duplicates. Fix or remove them and upload the file again with <cmd text="Upload a different file"/>.
3. If some rows have errors, the window shows their list. The <cmd text="Download errors report"/> button saves the report. You can fix the file and upload it again, or import only the valid users.
4. When the file is ready, the window shows how many new users will be imported and how many rows will be skipped. A row with the username of an existing user is merged with their account if its phone number and email are not in the database yet (including in their own account); otherwise it counts as a duplicate (step 2). The merge cannot be undone.
5. The **Import N users** button (N is the number of users) starts the import. When it finishes, the window shows how many users were imported, created and merged, and how many rows failed or were skipped.
