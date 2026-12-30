---
title: POS devices
order: 2
searchPhrases:
  - Cash drawer
  - Barcode scanner
  - Smart card reader
  - Fiscal printer
  - KKMServer
  - Receipt printer
  - Payment terminal
  - QR display
---

Companion works with the POS hardware of a point of sale. Some devices are connected to the Companion PC directly, others work through the third-party program KKMServer. This article describes the three Companion sections where devices are set up: **POS Devices**, **Fiscal Printer** and **Receipt Printers**.

## Which device is set up where

| Device {width=200px} | Where it is set up in Companion {width=270px} | What links it to the register {width=316px} |
|---|---|---|
| Cash drawer | **POS Devices** (COM port) | The Companion selected in the register card |
| Barcode scanner | **POS Devices** (COM port) | The Companion selected in the register card |
| Smart card reader | **POS Devices** | The Companion selected in the register card |
| Fiscal printer | **Fiscal Printer** (through KKMServer) | **Fiscal Receipt Printer Number** in the register card |
| Card terminal | **Fiscal Printer** (through KKMServer) | **Payment Terminal Number** in the register card |
| QR display | **Fiscal Printer** (through KKMServer) | **QR display number** in the register card |
| Receipt printer | **Receipt Printers** | **Receipt Printer Number** in the register card |

The register card is described in [Register card](./../../configure/finance/registers/register-card.md).

## POS Devices

The section opens with <cmd text="POS Devices"/> in the left menu of the Companion interface.

**IMAGE: the POS Devices page of Gizmo Companion with the Cash Drawer, Barcode Scanner and Smart Card Reader fields**

-  **Cash Drawer** -- the COM port the cash drawer is connected to. Companion sends the open command to this port.

-  **Barcode Scanner** -- the COM port of the barcode scanner. The scanner must work in COM port mode, not in keyboard emulation mode. Companion reads the port at 115200 baud. How to prepare the scanner -- see step 4 in [How to connect Companion and set up a register](./../../tutorials/sales/register/companion-and-register.md).

-  **Smart Card Reader** -- a smart card reader installed in Windows. Companion reads the card ID and sends it to the server.

The lists show the COM ports and readers that Windows sees right now. **Empty** means the device is not used. If the device you need is not in the list, check that it is connected and its driver is installed, then refresh the page.

Click <cmd text="Save"/>. The Companion service restarts.

## Fiscal Printer

The section sets up the connection to **KKMServer**. KKMServer is a third-party program that works with fiscal printers, card terminals and QR displays; Companion sends it commands over HTTP. Install and set up KKMServer and connect the hardware to it according to the KKMServer instructions before you fill in this section. KKMServer can run on the same PC as Companion or on another PC on the network.

The section opens with <cmd text="Fiscal Printer"/> in the left menu of the Companion interface.

**IMAGE: the Fiscal Printer Settings page of Gizmo Companion with the KKM printer type selected**

-  **Printer Type** -- **Empty** or **KKM**. Select **KKM** to show the other fields. While the type is **Empty**, Companion rejects all commands for the fiscal printer, card terminal and QR display.

-  **User** and **Password** -- the login and password of the KKMServer API.

-  **Server URL** -- the KKMServer address. If the field is empty, Companion uses `http://localhost:5893`.

-  **Use License Server** -- turn it on if the KKMServer license is provided through the Gizmo license server. The address is given by support.

-  **License Server URL** -- the license server address. The field appears when **Use License Server** is on.

-  **Internet payment support** -- Companion sends receipts to KKMServer with the internet mode flag, which is meant for online sales. Leave it off for regular sales at the register.

-  **Total Await (seconds)** -- how long Companion waits for KKMServer to complete an operation: a payment, a report and so on. 180 by default.

-  **KkmServer restart mode** -- what Companion does when it cannot connect to KKMServer. Companion restarts KKMServer once in the selected way and repeats the request:
   -  **No actions** -- nothing, the default;
   -  **Restart process** -- restarts the `KkmServer.exe` program;
   -  **Restart service** -- restarts the `KkmServer` Windows service.

-  **KKM Server Path** -- the KKMServer folder. The field appears for **Restart process**. By default, `C:\Program Files (x86)\KkmServer.ru\KkmServer`.

Click <cmd text="Save"/>. The Companion service restarts.

> [!NOTE]
>
> In Gizmo Manager, the register card gets the device numbers from KKMServer: **Fiscal Receipt Printer Number**, **Payment Terminal Number** and **QR display number**. One KKMServer can serve several devices, and the number tells Companion which one to use.

## Receipt Printers

The section is a list of numbered printers for non-fiscal receipts. Any printer installed in Windows can be used. A register addresses a printer by the number from its **Receipt Printer Number** field. If the number is set, a receipt is printed automatically after an order is paid in full, a deposit is topped up or money is refunded -- see [Register card](./../../configure/finance/registers/register-card.md). This requires Gizmo Companion from version 3.0.119 or later.

The section opens with <cmd text="Receipt Printers"/> in the left menu of the Companion interface.

**IMAGE: the Receipt Printers page of Gizmo Companion with the table of printers**

### Columns

-  **Number** -- the printer number. A whole number, 0 or more; numbers must not repeat.

-  **Printer** -- a printer installed in Windows. If the saved printer is no longer found in Windows, the field is highlighted with the **Device not found** message.

### Actions

-  <cmd text="Add printer"/> -- adds a row. The number is set to the largest existing number plus one; in an empty list it is 1.

-  Printer icon -- prints a test receipt on the printer selected in the row. You can check the printer before you save.

-  Bin icon -- removes the row.

-  <cmd text="Save"/> -- saves the list. Companion checks that every row has a printer and that the numbers are unique. The settings apply without restarting Companion.

## Common problems

**The device is not in the list.** The list is built when the page opens. Connect the device, install its driver and refresh the page.

**The card terminal or fiscal printer does not respond.** Check that **Printer Type** is **KKM**, that KKMServer is running and opens at the address from **Server URL**, and that the device numbers in the register card match the numbers in KKMServer.

**The receipt is not printed.** Check that the **Receipt Printer Number** in the register card matches a number in **Receipt Printers** and that a printer is selected for it.
