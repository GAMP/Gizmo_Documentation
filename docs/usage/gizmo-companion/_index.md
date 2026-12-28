---
title: Gizmo Companion
order: 1.2
searchPhrases:
  - Companion
  - localhost:8000
  - POS devices
---

Gizmo Companion runs on the point-of-sale PC as a Windows service. It keeps a connection to Gizmo Server, takes commands from it and sends them to the hardware: it opens the cash drawer, prints receipts, sends payments to the card terminal. In the other direction, it sends scanned barcodes and smart card reads to the server. Companion also gives Gizmo Manager access to the files of the PC it runs on.

This section describes the Companion web interface and what Companion does while it runs. How to install it is described in [Gizmo Companion](./../../instalation/gizmo-companion.md), and the step-by-step setup of a point of sale in [How to connect Companion and set up a register](./../../tutorials/sales/register/companion-and-register.md).

## How to open the interface

The interface opens in a browser on the PC where Companion is installed:

-  with the **Gizmo Companion** desktop shortcut -- it starts the Companion service if it is stopped and opens the interface;

-  at [https://localhost:8000](https://localhost:8000), if you did not change the port in the settings.

The interface is available only on this PC: Companion does not accept connections from other computers.

Companion works over HTTPS with its own certificate. Companion creates the certificate itself on first start and adds it to the trusted certificates of Windows, so the browser opens the page without warnings.

**IMAGE: the Gizmo Companion interface with the menu on the left and the Settings page open**

## Interface sections

The menu on the left has four sections:

-  **Settings** -- the connection to Gizmo Server and the Companion ID. See [Settings](./settings.md).

-  **POS Devices** -- the cash drawer, barcode scanner and smart card reader.

-  **Fiscal Printer** -- the connection to KKMServer, through which fiscal printers, card terminals and QR displays work.

-  **Receipt Printers** -- the list of numbered printers for non-fiscal receipts.

The last three sections are described in [POS devices](./pos-devices.md).

The flag in the top right corner switches the interface language: English or Russian. The Companion version is shown at the bottom of the page.

## When settings apply

When you click <cmd text="Save"/> in **Settings**, **POS Devices** or **Fiscal Printer**, Companion saves the settings and restarts its service about a second later. The page can be unavailable for a few seconds -- refresh it. Settings in **Receipt Printers** apply without a restart.

## What Companion does in the background

**POS hardware.** Companion handles the commands of the register it is linked to in Gizmo Manager. Which device gets a command is defined by the numbers in the [register card](./../../configure/finance/registers/register-card.md).

**Card terminals, fiscal printers and QR displays.** Companion does not talk to them directly: it sends commands to **KKMServer**, a third-party program that works with the hardware. KKMServer is installed and set up separately; Companion only needs its address. See [POS devices](./pos-devices.md#fiscal-printer).

**File transfer.** The **This Device** pane on the **Files** tab in Gizmo Manager shows the files of the PC where Manager is open. Manager gets them from Companion at `https://localhost:8000`, so for file transfer Companion must be installed on the same PC as the browser with Manager, and its port must stay 8000. See [Files](./../gizmo-manager/management/files.md).

**Wake On LAN.** When an operator turns on a PC from Gizmo Manager, the server sends the Wake On LAN signal itself and also asks all connected Companions to send it. Companion sends the signal through all active wired (Ethernet) network adapters of its PC. This helps when the server is in another network segment, for example in Docker. See [How to turn on, restart and shut down PCs remotely](./../../tutorials/hosts-operations/power-management.md).

## Common problems

**The interface does not open.** Check that the **Gizmo.Companion** service is running in Windows services, or start Companion with the desktop shortcut. If you changed the port, open the interface with the new port.

**Companion is not connected to the server.** In Gizmo Manager, open **Settings -> Server -> Companions** and check the **Status** column. If Companion is not connected, check the server address and the ID in [Settings](./settings.md): the ID must match the token of the companion in Gizmo Manager. See [Companion](./../../configure/server/companions/_index.md).

**The This Device pane on the Files tab is empty.** Companion is not installed on the PC where Manager is open, its service is stopped, or the port is not 8000.
