---
title: Search
order: 1
---

**IMAGE: Search bar at the top of Gizmo Manager with results grouped by hosts, users, guests and products**

The search tool is at the top of the page. Results are grouped as follows:

-  **Hosts Data** -- hosts.

-  **Users Data** -- user accounts. If there are many results, use the pager under the group to move between pages.

-  **Guests Data** -- guests.

-  **Products Data** -- products. Time products are found here too.

## Available buttons

The buttons are shown as icons; the name appears when you hover over the icon. Which buttons you see depends on the state of the record and on the operator's permissions (see [Permission card](./../../../configure/operators-and-permissions/permissions/permission-card.md)).

### For hosts

-  **Login** -- logs a user in on this host. Shown when the host is free and the operator has the **User -> Login users** permission.

-  **Logout** -- logs the user out of this host. Shown when someone is logged in on the host.

-  **Close balance** -- logs the customer out of the host and lets you close the session and/or the active invoice. Shown when someone is logged in on the host and the operator has access to the **Sales** permission category.

-  **Admin mode on** / **Admin mode off** -- turns admin mode (full access) on this computer on or off. Shown for computers only, if the operator has the **Management -> Manage maintenance** permission.

### For users

Clicking the user's name opens the user profile.

-  **Login** -- logs the selected user in on a host. Shown when the user is not logged in and the operator has the **User -> Login users** permission.

-  **Logout** -- logs the user out. Shown instead of **Login** when the user is already logged in.

-  **Close balance** -- logs the customer out of the host and lets you close the session and/or the active invoice. Requires access to the **Sales** permission category.

-  **Deposit** -- tops up the selected customer's deposit. Requires the **Sales -> Deposit** permission.

-  **Sell** -- opens the sales section with the selected user. Requires access to the **Sales** permission category.

### For guests

The same buttons as for users: **Login** (requires the **User -> Login guests** permission), **Logout**, **Close balance**, **Deposit** and **Sell**. **Close balance**, **Deposit** and **Sell** are shown when the guest is logged in or a gaming station is reserved for them.

### For products

Clicking a product or a time product opens its settings card.
