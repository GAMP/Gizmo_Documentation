---
title: Gizmo Companion
order: 2
---

**Gizmo Companion** is a bridge app that connects the club's POS and retail hardware to the Gizmo server. A PC with Companion installed becomes a point of sale. Gizmo Companion is also installed on any PC from which files need to be sent to PCs running Gizmo Client.

## <icon code="info" /> In short

<table header="row">
<colgroup><col width="104"/><col width="682"/></colgroup>
<tr>
<td>

**Where it runs**

</td>
<td>

On every PC used for sales (usually the administrator's PC) or a PC from which files need to be sent to PCs running Gizmo Client

</td>
</tr>
<tr>
<td>

**Who uses it**

</td>
<td>

It runs in the background:

- the operator sells in Gizmo Manager, and Companion sends the commands to the hardware;
- an operator exchanges files between their PC and a PC running Gizmo Client.

</td>
</tr>
<tr>
<td>

**What it needs**

</td>
<td>

A connection to [Gizmo Server](./../gizmo-server.md) and a link to a register in Gizmo Manager

</td>
</tr>
</table>

## <icon code="plug" /> Why you need Gizmo Companion

Gizmo Companion handles the communication between the Gizmo server and the club's POS and retail hardware, and takes part in file exchange between the PC it is installed on and PCs running Gizmo Client:

- **card terminals** -- to accept card payments through a terminal (terminals work through the third-party **KKMServer** app);
- **POS peripherals** -- cash drawers, barcode scanners (connected to a COM port), smart card readers and receipt printers (through the Windows print spooler);
- **file exchange** -- Companion gives Gizmo Manager access to the files of the PC it is installed on: the file system of the PC where Gizmo Manager is open is available only if Companion is installed on that PC; files are delivered to and from PCs running Gizmo Client through Gizmo Server;
- **Wake-on-LAN** -- Gizmo Server sends power-on commands to the club's PCs through all connected companions as well.

![](./gizmo-companion.webp "Gizmo Companion"){width=1865px height=866px}

> [!WARNING]
>
> Without Gizmo Companion installed and set up, Gizmo cannot send commands to the POS hardware, so payments through a card terminal and receipt printing will not be available. You can still record a card payment as a payment method without a terminal.

## <icon code="book-open" /> Learn more

- [How to connect Companion and set up a register](./../../../tutorials/sales/register/companion-and-register.md) -- installing it and linking it to a register step by step.
- [Companion](./../../../configure/server/companions/_index.md) -- Companion settings in Gizmo Manager.
