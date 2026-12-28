---
title: Screensaver and lock screens
order: 1
---

This page describes what Gizmo Client shows when the PC is idle or locked: the screensaver on a free PC, the profile lock set by the guest, and the "Locked" and "Out of Order" screens.

## Screensaver

When nobody touches the mouse or keyboard of a free PC for 30 seconds, the login form slides off the screen and the login screen background expands to full screen -- this is the screensaver. Anything typed in the login form is cleared. Any mouse movement or key press brings the login form back.

**IMAGE: Gizmo Client screensaver -- a full-screen image with the PC number**

What the screensaver shows:

-  **screensaver media** -- if the **Screensavers** block is on in the skin profile;
-  **login screen background** -- if screensavers are off. The image is set by the **Login screen background** field in the **Media** block of the skin profile.

On top of the screensaver are the club logo, the PC number (if enabled) and a reservation warning if the PC will be taken soon.

### Media

Screensavers are set up in the skin profile, the **Screensavers** block, see [Skin profile card](./../../../configure/client/skins/skin-profile.md):

-  **Screensaver folder on the server** -- a folder on the Gizmo Server PC with images and videos. The files are copied to the gaming PCs when Gizmo Client connects to the server, including after a reconnection. If Gizmo Server runs in Docker, use a subfolder under `/app/mount`. The field is required when screensavers are on. Enter the full path, for example `D:\Gizmo\Screensavers` on a Windows server, and the folder must exist on the server -- otherwise the profile is not saved.
-  **Rotate every [Seconds]** -- how many seconds each image is shown.
-  **Media transition animation** -- the slide change effect.

How the display works:

-  supported files are images with the `.jpg`, `.png` and `.bmp` extensions and videos with the `.mp4`, `.m4v`, `.wmv`, `.avi`, `.webm` and `.mkv` extensions. Save JPEG images with the `.jpg` extension. Files in subfolders are included too;
-  the files are shown one by one in name order. To set the order, start the names with numbers: `01-tournament.jpg`, `02-promo.mp4`;
-  an image stays on screen for the set number of seconds, a video plays in full;
-  slides change by the server clock, so all club PCs with the same screensaver show the same slide at any moment.

> [!TIP]
>
> The screensaver is visible only on free PCs, so it is a good place for tournament posters, promotions and club news.

### PC number

The login screen and the screensaver can show the PC number so that the guest and the staff see right away which seat it is. Settings -- the **Host number** block of the skin profile:

-  if screensavers are on, the number is shown when **Show On Rotator** is on and moves around the screen according to **Positioning On Rotator**;
-  if screensavers are off, **Show On Wallpaper** and **Positioning On Wallpaper** apply.

The number moves around the screen only during the screensaver. While the guest works with the login form, it stays in place. The **Prefix** (by default "PC") is shown before the number unless **Prefix Disabled** is on.

More on the setup -- in the guide [How to set up a shell skin](./../../../tutorials/client-shell/skin-setup.md).

## Profile lock

The guest can lock their session with a PIN when they need to step away from the PC for a while. The session does not end.

1. In the user menu on the top bar click **Lock PC**.
2. The **Profile Lock** screen opens. Come up with a 4-digit PIN and enter it from the keyboard or the on-screen keypad.
3. Click <cmd text="Save"/>. To change your mind, click <cmd text="Cancel"/>.

**IMAGE: "Enter your PIN to unlock" screen with the keypad**

While the profile is locked, the full screen shows **Enter your PIN to unlock**. To get back, enter the PIN and click <cmd text="Unlock"/>. A wrong PIN shows "Incorrect PIN".

> [!NOTE]
>
> A forgotten PIN cannot be recovered from the shell. If the guest forgot it, the operator can end their session from Gizmo Manager -- the lock is removed at logout.

## "Locked" and "Out of Order" screens

These screens are turned on by the operator from Gizmo Manager, through the PC context menu on the [Map](./../../gizmo-manager/map/_index.md), the **System** section. They cover both the login screen and the guest interface.

-  **Locked** -- the **Lock** command. The guest cannot use the PC until the operator selects **Unlock**.
-  **Out of Order** -- the **Out of order** command. Marks the PC as broken so nobody sits down at it. Removed with the **In order** command.

## Related pages

-  [Authorization screen](./../ekran-avtorizacii.md)
-  [Skin profile card](./../../../configure/client/skins/skin-profile.md)
-  [How to set up a shell skin](./../../../tutorials/client-shell/skin-setup.md)
