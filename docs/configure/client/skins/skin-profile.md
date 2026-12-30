---
title: Skin profile card
order: 1
---

**IMAGE: Skin profile card with the Login Page, Host Number, Media and other blocks**

**The skin profile card opens when you create a new profile or edit an existing one.**

**Name** -- the name of the skin profile.

> [!IMPORTANT]
>
> In a new profile, **User login**, **Home page** and **Shop page** are off. Turn them on before you assign the profile to a host group: otherwise guests will not see the login form, the home page and the shop.

## Login page

This subsection sets the look and behavior of the Gizmo Client login screen.

- **User login** -- when on, the login screen shows the user login form.
- **Show host QR code** -- when on, the login screen shows the host QR code. The QR code always contains the host data: branch, host, host number, host group and integration ID.
- **Host QR code is base64** -- when on, the host data in the QR code (JSON) is encoded in base64.
- **Encode URL in QR code** -- when on and **QR Code URL** is filled in, the QR code also contains this URL with the host parameters added to it (`?BranchId=…&HostId=…&Number=…` and so on). The host data stays in the QR code as well.
- **QR Code URL** -- the URL added to the QR code.
- **QR Code Title** -- the title text shown next to the QR code.
- **QR Code Description** -- the description text shown next to the QR code.

## Host number

This subsection sets how the host number is shown on the Gizmo Client login screen.

- **Prefix Disabled** -- when on, no prefix is shown before the host number.
- **Show On Wallpaper** -- when on, the host number is shown on the login screen when **Screensavers** are off.
- **Show On Rotator** -- when on, the host number is shown on the login screen when **Screensavers** are on.
- **Prefix** -- the text added before the host number.
- **Positioning On Wallpaper** -- how the host number moves around the login screen when screensavers are off.
- **Positioning On Rotator** -- how the host number moves around the login screen when screensavers are on.
- **Fixed Position** -- the position of the host number (for example, Top Right) used when **Fixed** is selected in the positioning field.
- **Timeout Between Position** -- the interval in seconds between position changes of the host number.
- **Animation Duration** -- the length of the transition animation between positions, in seconds.

Positioning options: Clockwise, Counterclockwise, Horizontal Top, Horizontal Center, Horizontal Bottom, Vertical Left, Vertical Center, Vertical Right, Wall Bounce, Fixed.

> [!NOTE]
> Choosing a fixed position does not turn off the movement by itself: the number stays in place only if **Fixed** is selected in the positioning field. The number also stays in the fixed position if both **Timeout Between Position** and **Animation Duration** are 0 -- these are the values of a new profile. The number moves only while the login screen is idle.

## Media

In this subsection you upload images used in the Gizmo Client interface. The maximum file size is 10 MB.

- **Home screen background** -- the background image of the client interface. Formats: JPG, PNG or WebP, 16:9 aspect ratio recommended.
- **Login screen background** -- the background image of the login screen. Formats: JPG, PNG or WebP, 16:9 aspect ratio recommended.
- **Logo** -- the logo shown in the client interface. Formats: PNG, SVG, WebP or JPG.

To upload a file, drag it to the matching area or click <cmd text="Upload file" />.

## Screensavers

When this option is on, the login screen shows images and videos from the folder you specify, switching them at the set interval.

- **Rotate every \[Seconds\]** -- the interval in seconds between images; a video is played to the end. If you leave 0, the client uses 5 seconds.
- **Screensaver folder on the server** -- the absolute path to an existing folder with images and videos on the PC with Gizmo Server. JPG, PNG, BMP, MP4, M4V, WMV, AVI, WEBM and MKV files are supported; `.jpeg` and `.webp` files are not shown. If the folder does not exist or the path is not absolute, the profile cannot be saved. When Gizmo Server runs in Docker, the folder must be inside `/app/mount`.
- **Media transition animation** -- how one file replaces another: Left to right (default), Top to bottom, Right to left, Bottom to top, In sequence.

How to add your own images and videos:

1. Put the images and videos into a folder on the PC with Gizmo Server.
2. Turn on **Screensavers** and enter the full path to this folder in **Screensaver folder on the server**.
3. Save the profile. When Gizmo Client starts, the server copies the files to the client PC automatically.

## Home page

When this option is on, Gizmo Client shows the home page.

- **Quick launch max items** -- the number of apps in the quick launch panel on the home page and on the apps page. If you leave 0, the client shows 16. This field does not depend on the **Home page** switch.
- **Max items per row** -- the maximum number of items in one row on the home page. If you leave 0, the client uses 8.

## Shop page

When this option is on, Gizmo Client shows the shop page.

- **Product details** -- when on, the product card shows detailed information about the product.
- **Hide purchase history** -- when on, the purchase history tab is hidden in the user profile in the client.
- **Max items per row** -- the maximum number of products in one row on the shop page. If you leave 0, the client uses 6.
- **Max popular products** -- the maximum number of products in the popular products block on the **home page**. 0 hides the block.

> [!NOTE]
> In the Grafit skin, **Max items per row** on the home page is not used. On the shop page Grafit uses only values from 2 to 10 and never shows more products in a row than fit on the screen.

## Applications page

- **Application details** -- when on, the app card shows detailed information about the app.
- **Max items per row** -- the maximum number of apps in one row on the apps page. If you leave 0, the client uses 8.
- **Max popular applications** -- the maximum number of apps in the popular apps block on the **home page**. 0 hides the block.
- **Sorting option** -- the default sort order of apps: Popularity, Date Added, Name or Release Date.

## Feeds

When this option is on, Gizmo Client shows the feeds section.

- **Feeds rotate every** -- the interval in seconds between automatic feed changes. If you leave 0, the client uses 5 seconds.

## Other

- **Integration ID** -- an identifier added to the host QR code data (the `IntegrationId` field).
- **Custom CSS** -- a field for custom CSS styles that let you customize the look of the Gizmo Client interface. You can type the styles by hand or load them from a file by clicking <cmd text="Upload CSS file" />. Variables of the Grafit skin are described in [Grafit skin](./skin_profile_grafit.md).

**To delete the skin profile, click** <cmd text="Delete" /> **in the lower right corner of the page.**
