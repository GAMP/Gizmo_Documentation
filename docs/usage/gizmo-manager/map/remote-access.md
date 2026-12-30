---
title: Remote access
order: 1
searchPhrases:
  - Remote control
  - Remote view
  - Remote desktop
  - Screen
---

Remote access shows the screen of a client PC in Gizmo Manager and lets you work on it as if you were sitting at it: move the cursor, type, send key combinations and paste text. Use it to help a guest, to check what is happening on a PC, or to fix something without walking up to it.

There are two modes:

-  **View** -- you only see the screen. Your mouse and keyboard are not passed to the PC, so you do not get in the guest's way by accident.
-  **Control** -- the cursor, the keyboard and the mouse wheel are passed to the PC.

## How it works

Nothing needs to be installed separately: the remote access agent is built into Gizmo Client. When you open remote access, Gizmo Server creates a session and tells the client to connect to it. The picture from the PC and your input go through Gizmo Server, so the Manager and the client PC do not have to be in the same subnet.

If several operators open the same PC at the same time, they connect to the same session and see the same picture.

## Requirements

-  **The PC is connected to the server.** For a PC that is not connected, the commands are not available.
-  **The host name is set.** Open **Settings -> Server -> Network** and fill in **Host name** -- the server's IP or DNS name. The client PC connects to the server at this name, and the remote access page in your browser connects to it too, so both must be able to reach it. If the field is empty, `gizmo.local` is used. More in [Network](./../../../configure/server/network.md).
-  **The host name is not `localhost` or `127.0.0.1`.** A session cannot be created for a loopback address.
-  **The operator has permissions** in the **Management** category of the permission set:
   -  **Remote control view** -- for the **View** command and the **Screenshot** button in [Monitoring](./../monitoring.md);
   -  **Remote control** -- for the **Remote control** command and the **Remote Control** button in Monitoring.

   The buttons in the remote access window that change the PC state also depend on permissions: **Manage maintenance** -- admin mode, **Security** -- security, **Input lock** -- mouse and keyboard, **Restart client module** -- restarting the client. Without a permission, its button is hidden. The **Turn off host** and **Restart host** buttons do not depend on permissions and are available while the PC is connected. See [Permission card](./../../../configure/operators-and-permissions/permissions/permission-card.md).

## How to open remote access

Select **one** connected PC and choose a command in the remote control group of the menu -- it has no header and comes after the **Hosts** group:

-  <cmd text="Remote control"/> -- opens remote access in control mode;
-  <cmd text="View"/> -- opens it in view mode.

The commands are on the [Map](./_index.md), in the context menu and in the top toolbar, and also in the [Management](./../management/_index.md) section. In [Monitoring](./../monitoring.md), the **Remote Control** button on a PC tile opens remote access in view mode.

In a browser, remote access opens in a new tab. In the [Manager desktop app](./../../../tutorials/gizmomanager-as-an-app.md), it opens in the same window.

**IMAGE: remote access window with the toolbar above the client PC screen**

## Toolbar

Above the PC screen there is a toolbar. On the left is the PC number and name, with an indicator showing whether the PC is connected to the server.

-  **Turn off host** and **Restart host** -- turn off or restart the PC. The command is sent right away, without a confirmation.
-  **Turn on admin mode** / **Turn off admin mode** -- the same as **Admin mode on** / **Admin mode off** on the [Map](./_index.md).
-  **Turn on security** / **Turn off security** -- turns the security profiles on the PC on or off.
-  **Restart Client** -- restarts Gizmo Client without restarting the PC.
-  **Turn off mouse and keyboard** / **Turn on mouse and keyboard** -- locks or unlocks the keyboard and mouse connected to the PC.
-  **Hotkeys** -- only in control mode. The menu contains:
   -  **Clipboard paste** -- puts the text from your clipboard into the clipboard of the PC. Then paste it on the PC with Ctrl+V.
   -  **Clipboard write** -- types the text from your clipboard on the PC, as if it were entered from the keyboard. Useful where pasting does not work.
   -  **Win**, **Run** (Win+R) and **CTRL+ALT+SHIFT+A** -- send these combinations to the PC.
   -  **CTRL+ALT+DEL** -- sends Ctrl+Alt+Del.
-  **Monitor** -- appears if the PC has more than one display. Choose the display to show.
-  **Take screenshot** -- opens the current picture as a PNG image in a new browser tab.
-  **View** / **Control** -- switches the mode. The switch is shown only with the **Remote control** permission.
-  **Stretch** / **Original** -- stretches the picture to the window or shows it at its original size.
-  **Full screen** -- opens the PC screen in full screen. To exit, click **Exit** or press F11 if the window shows **F11 to exit**.

When the window is narrow, some buttons move to the **...** menu. The arrow under the toolbar hides it and shows it again.

In control mode, when the PC copies text to its clipboard, the text is copied to your clipboard too. If the browser blocks this, a message appears -- click **Copy clipboard** to copy the text again.

## Connection status

While the connection is being set up, the status is shown over the screen: authenticating, creating a session, connecting to the host, streaming the desktop. If the connection is lost, remote access tries to reconnect by itself. If it fails, a message with the reason and the **Try Again** button appears.

> [!NOTE]
>
> The guest does not get a notification that the PC screen is being viewed or controlled.

## If remote access does not work

-  **The commands are not available** -- check that exactly one PC is selected and that it is connected to the server.
-  **"Failed to create remote control session."** -- check in this order:
   -  The **Host name** in **Settings -> Server -> Network**: it must not be `localhost` or `127.0.0.1`.
   -  The Gizmo Client version on the PC: if it does not support remote access, [update the client](./../../../tutorials/operations/update-gizmo.md).
   -  The connection of the PC to the server: the PC may have lost it. See [Client PC connection issues](./../../../tutorials/client-shell/client-connection-troubleshooting.md).
-  **The session is created but the picture does not appear** -- the client PC or your browser cannot reach the server at the **Host name**. Check that the name resolves on the client PC and on the PC where the Manager is open, and that Windows Firewall or an antivirus on the client PC or on the server is not blocking the connection.
-  **The Manager is opened over HTTPS and the connection fails** -- open the Manager at the same address that is set in **Host name**, otherwise the browser may not accept the server certificate for the connection. See [SSL certificate](./../../../tutorials/client-shell/ssl-certificate.md).

## See also

-  [Remote management](./../../../tutorials/operations/remote-management-guide.md) -- a step-by-step guide: permissions, processes, files and tasks on client PCs.
-  [Monitoring](./../monitoring.md) -- screenshots of many PCs at once.
