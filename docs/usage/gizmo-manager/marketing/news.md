---
title: News
order: 0.3
searchPhrases:
  - News
  - Ads
  - Banner
---

**News** are the club's announcements that guests see in Gizmo Client: tournaments, special offers, new games, opening hours. Each news item is a slide in the **Ads** banner on the client's home, apps and shop pages. The slides change every 5 seconds.

The tab opens from <cmd text="Marketing" /> in the left menu, the **News** tab. It is the first tab of the section.

> [!NOTE]
>
> Working with news requires the **Marketing -> Access** operator permission. Without it, the tab shows an access denied message. See [Permission card](./../../../configure/operators-and-permissions/permissions/permission-card.md).

**IMAGE: the Marketing -> News tab with the list of news items**

## Actions

-  <cmd text="Create news" /> -- in the top right corner. Opens an empty news card.

-  <cmd text="Delete" /> -- on the bar above the list, deletes the checked news items. The counter on the left shows how many items are checked. News is deleted permanently, without an archive.

-  **Search** -- the magnifier icon on the right of the bar opens the search field. The <cmd text="Clear all" /> link clears the search.

Double-click a row to open the news card.

## Columns

-  **Title** -- the news title.

-  **Publishing** -- **Active** if today falls between the start and end dates (an empty date means no limit), otherwise **Inactive**. The status does not take branches into account.

-  **Start date**, **End date** -- the display period.

-  **URL** -- the link from the news card.

You can sort the list by every column except **Publishing**.

## News card

The card opens with the <cmd text="Create news" /> button or by double-clicking a row. Its title is **Create news** or **Edit news**. Changes are saved with the save bar at the bottom of the screen. The arrow next to the title returns you to the list.

**IMAGE: the news card with the News details, Publishing, Status and Data blocks**

### News details

-  **Title** -- the news title, required, up to 255 characters. With a custom template, the title can be inserted into the template.

   > [!NOTE]
   >
   > In the current version, the label above the title field reads **Custom template**, the same as the switch below it. The title is the first text field of the card.

-  **Custom template** -- the switch. When on, the slide shows only the HTML from the **Data** block, and the background, **URL** and **Media URL** fields are unavailable: the template draws the whole slide and provides its own links.

-  The background of the slide is set in one of two ways -- choose it with the toggle:

   -  **Background URL** -- a link to a picture on the internet;

   -  **Image to upload** -- drag a picture file into the field or select it. Supported formats: `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`. The picture is uploaded to the server when you save the news.

-  **URL** -- a link that opens from the slide, up to 255 characters. Depending on the link, the slide shows a button:

   -  a regular web address (`https://...`) -- the **View details** button opens it;

   -  `gizmo://products/cart/add?productId=<ID>` -- the **Add to cart** button adds the product to the guest's cart (an optional `&quantity=<N>` sets the quantity);

   -  `gizmo://products/details/navigate?productId=<ID>` -- the **View details** button opens the product page;

   -  `gizmo://apps/details/navigate?appId=<ID>` -- the **View details** button opens the app page.

   If the shop or the product (app) details page is turned off in the client settings, the button for such a link is not shown. If the guest has no access to the product or app, clicking the button opens the "not found" page.

-  **Media URL** -- a link to a video. The slide shows a video button, and clicking the slide opens the video in a window. For a YouTube link (`www.youtube.com`), the video is embedded in the client, and if no background is set, the video preview is used as the slide background.

### Publishing

-  **Start date** -- from what day the news is shown. Empty means immediately.

-  **End date** -- until what day the news is shown. Empty means with no end date.

### Status

The table of the club's branches with the **Enable** switch. The news is shown only on hosts of the branches where the switch is on.

> [!WARNING]
>
> In a new news item, all branches are off. If you do not turn on at least one branch, guests will not see the news, even if the list shows it as **Active**.

### Data

The text of the news in the built-in editor: formatting, links and pictures. This text is shown on the slide. With **Custom template** on, enter the full HTML of the slide here.

### Deleting

The <cmd text="Delete" /> button at the bottom of the card of an existing news item deletes it after confirmation. It cannot be undone.

## How the guest sees the news

-  News is shown in the **Ads** banner on the home page of Gizmo Client and on the apps and shop pages.

-  The client shows only the news that is in its display period and enabled for the branch of the host. The newest news item comes first.

-  The banner shows the background, the text from **Data** and the buttons for **URL** and **Media URL**. A slide with a custom template shows only the template's HTML.

RSS feed entries are set up separately -- see [Feeds](./feeds.md).
