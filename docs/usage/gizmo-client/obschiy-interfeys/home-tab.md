---
title: Home tab
order: 5
---

The Home tab opens right after login. It collects what the guest needs most often: the quick launch bar, news, club ads, popular games and products.

**IMAGE: Gizmo Client Home tab -- quick launch bar and news feed at the top, ads and popular items below**

The tab opens with the <cmd text="Home"/> button on the top bar. It can be turned off in the skin profile, the **Home page** block, see [Skin profile card](./../../../configure/client/skins/skin-profile.md). In that case the Apps tab opens after login.

## Quick launch bar

The bar at the top of the tab shows executable icons. The switch to the left of the icons changes the set:

-  **rocket icon** -- executables with the **Quick Launch** option on in their card, see [Executable card](./../../gizmo-manager/stations/prilozheniya/kartochka-redaktirovaniya-ispolnyaemogo-fayla/_index.md);
-  **clock icon** -- the executables this guest launches most often.

Clicking an icon launches the program. While it is being prepared for launch, the icon shows progress. Hover over an icon to see a tooltip with the name, description and a <cmd text="Details"/> button.

The number of icons on the bar is set by the **Quick launch max items** parameter of the skin profile. The default is 16.

The same bar is on the Apps tab.

## News feed

To the right of the quick launch bar, entries from the RSS feeds connected in the club rotate. Clicking an entry opens it. Hovering pauses the rotation.

Feeds are added in Gizmo Manager, see [Feeds](./../../gizmo-manager/marketing/feeds.md). You can turn the feed on and set the rotation interval in the skin profile, the **Feeds** block. If the feed is off, the quick launch bar takes the full width.

## Ads

The **Ads** block shows club news from the [News](./../../gizmo-manager/marketing/news.md) section of Gizmo Manager -- the ones whose display period has started and has not ended yet. Ads scroll automatically every 5 seconds. The block can be collapsed by clicking its header.

An ad can have a button:

-  <cmd text="Add to cart"/> -- adds a product to the shop cart;
-  <cmd text="Launch"/> -- launches a program;
-  <cmd text="View details"/> -- opens the link from the ad.

If the ad has a video, there is also a button with a video icon: it opens a window with the video.

If there are no active ads, the block is not shown. The same block is on the Apps and Shop tabs.

## Popular products and apps

-  **Popular products** -- the products bought most often in the club. The block is shown only if the shop is on. The number is set by **Max popular products** in the **Shop page** block of the skin profile.
-  **Popular apps** -- the applications launched most often in the club. The number is set by **Max popular applications** in the **Applications page** block.

If you set 0, the corresponding block is not shown. The number of cards per row is set by **Max items per row** in the **Home page** block (the default is 8).

The cards work the same as on the [Apps](./ekran-prilozheniy.md) and [Shop](./magazin.md) tabs.
