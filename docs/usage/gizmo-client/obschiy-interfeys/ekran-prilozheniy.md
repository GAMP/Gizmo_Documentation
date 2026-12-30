---
title: Apps tab
order: 6
---

The Apps tab is the catalog of games and programs available to the guest on this PC. Here they can be found, filtered, viewed in detail and launched.

**IMAGE: Gizmo Client Apps tab -- filters and a grid of application cards**

The tab opens with the <cmd text="Apps"/> button on the top bar. The catalog shows only the applications allowed for this PC and guest by the application profiles. How to add a game to the catalog -- see [How to add a game to the client shell](./../../../tutorials/client-shell/add-app-to-shell.md).

At the top of the tab, as on Home, are the quick launch bar and the news feed, and below them the **Ads** block. They are described on the [Home tab](./home-tab.md) page.

## Filters and sorting

Above the application list is the filter row. On the left is the list heading: **Popular apps**, **All apps**, **Recently added** or **New releases** -- depending on the selected sorting.

-  **Sort by:** -- the order of the cards: **Popularity**, **Title**, **Date added**, **Release date**. The default sorting is set by **Sorting option** in the **Applications page** block of the skin profile.
-  **Category:** -- shows only the applications of the selected category. The default is **All categories**.
-  **Filter by:** -- shows the applications with the selected modes, several can be checked: **Single player**, **Online multiplayer**, **LAN multiplayer**, **Settings**, **Utility**, **Game**, **Application**, **Free to play**, **Requires subscription**, **Free trial**, **Split screen**, **Co-op (LAN)**, **Co-op (online)**, **One-time purchase**.

When at least one filter is set, a filter counter with a cross appears on the left: it resets all filters and the sorting.

## Search

If you get to the tab from the top bar search (the **See all** link), **Results for** and the search phrase are shown instead of the list heading. The cross next to the phrase clears the search. If nothing is found, the message "No match found for …" appears.

## Application card

The card shows the cover, title and category of the application. Hover over the cover to see the list of the application's executables: clicking any of them launches it.

The arrow button in the corner of the card opens the application page. It can be hidden by turning off **Application details** in the **Applications page** block of the skin profile.

The number of cards per row is set by **Max items per row** in the **Applications page** block (the default is 8).

## Application page

The application page shows:

-  on the left -- the cover, **Publisher**, **Release date**, **Date added**;
-  in the center -- the category, title, description and executables. The first four executables are visible right away, the rest open with the <cmd text="Show more"/> button;
-  at the bottom -- the **Media** (images and videos) and **Links** tabs, if they are set for the application.

The **Back** link returns to the list.

## Launching an application

Click an executable -- on the quick launch bar, in a card, on the application page or in the search results. Before launching, the shell checks:

-  **age rating** -- checked if the **Age restrictions for applications** option is on (it is off by default, see [Age restrictions](./../../../configure/policies/age-restrictions.md)). The check can be turned on or off separately for a user group -- **Age rating override** in the [user group card](./../../gizmo-manager/users/user-groups/user-group-card.md). If the guest does not meet the age requirement, the "Age rating" warning appears and the launch is cancelled. Guest accounts are not checked;
-  **limit of simultaneous applications** -- if **Limit multiple App launches** is on in the shell settings and the guest already has an application running, the shell asks "You are already running an application. Do you want to terminate it and continue?". The limit does not apply to executables with the **Ignore Execution Limit** option, see [Executable card](./../../gizmo-manager/stations/prilozheniya/kartochka-redaktirovaniya-ispolnyaemogo-fayla/_index.md).

While the application is being prepared for launch (deployment, tasks, licenses), the icon shows progress. If the application is already running, clicking it again switches to its window.

Running applications are managed through the **Active applications** icon on the top bar: there they can be terminated, repaired, or their personal files opened, see [User Interface](./_index.md).

## Related pages

-  [Skin profile card](./../../../configure/client/skins/skin-profile.md) -- the **Applications page** block.
-  [Shell](./../../../configure/client/shell.md) -- the **App settings** block.
-  [How to keep guests' game progress between sessions](./../../../tutorials/client-shell/personal-files.md).
