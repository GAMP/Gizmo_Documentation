---
title: Gizmo Companion
order: 2
---

[Gizmo Companion](./../about/overview/gizmo-companion/_index.md) is installed on every PC used for sales. It connects the Gizmo server to the POS hardware: card terminals, barcode scanners, cash drawers and receipt printers.

## Which PC to install it on

-  **Point of sale** -- the PC where the administrator sells products and time products. One Companion per point of sale.

> [!NOTE]
>
> Companion connects to only one Gizmo server. If you need to work with several servers, each server needs its own Companion on a separate PC.

## Where to download

You download the installer in Gizmo Manager: **Settings -> Other -> About**, the **Downloads** block -> **Gizmo Companion**. See the [About](./../configure/others/about.md) article. You can also download it with the **Download Companion** button in **Settings -> Server -> Companions**.

Use only the installer from Gizmo Manager or one you got from support -- do not download Companion from third-party sources. If the installer file is missing on the server, the browser reports that the file is not found -- in this case, get the installer from support.

## Installation

1. Run the installer on the point-of-sale PC as administrator.
2. Follow the steps of the setup wizard.

You don't need to restart the PC. The installer adds the **Gizmo.Companion** Windows service with automatic startup and starts it. It also adds the Companion certificate to the trusted root certificates -- if this fails, the browser shows a certificate warning when you open the interface.

The Companion interface opens from the desktop shortcut or at [https://localhost:8000](https://localhost:8000) in a browser on the same PC. The shortcut starts the service if it is stopped and opens this address. The interface has these sections:

-  **Settings** -- the connection to the Gizmo server;

-  **POS Devices** -- barcode scanner, cash drawer, smart card reader;

-  **Fiscal Printer** -- connecting a fiscal printer (the section address is [https://localhost:8000/fiscalprinter](https://localhost:8000/fiscalprinter));

-  **Receipt Printers**.

After you click **Save**, the service restarts on its own -- you don't need to restart it manually.

The Companion version is shown at the bottom of the interface page.

## Updating

Companion does not update together with Gizmo Server. After you update the server, download a new installer in **Settings -> Other -> About** and reinstall Companion on every point of sale. See the [How to update Gizmo](./../tutorials/operations/update-gizmo.md) guide.

## What's next

Connect Companion to the server and link it to a register -- step by step in the [How to connect Companion and set up a register](./../tutorials/sales/register/companion-and-register.md) guide.
