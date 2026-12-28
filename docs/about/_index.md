---
title: About
order: 2
---

**Gizmo** is a complete solution for managing entertainment venues: PC and gaming clubs, internet cafes, VR spaces, lounges and more. One system covers floor service, sales and the register, customer management, loyalty, reports and control of the club's PCs.

## <icon code="users" /> Who it is for

**Gizmo** works for:

- PC clubs and internet cafes;
- lounge spaces;
- VR clubs;
- interactive exhibitions;
- tournaments and competitions;
- computer labs in schools and universities;
- digital libraries;
- and much more.

Gizmo works for a single club as well as for a chain: you can run several clubs as branches on one server.

## <icon code="layers" /> How Gizmo is built

Gizmo consists of several apps. Each one handles its own part of the club's work:

<table header="row">
<colgroup><col width="197"/><col width="428"/><col width="161"/></colgroup>
<tr>
<td>

Component

</td>
<td>

What it does

</td>
<td>

Where it runs

</td>
</tr>
<tr>
<td>

[Gizmo Server](./overview/gizmo-server.md)

</td>
<td>

The core of the system: processes operations, stores customer data and manages the other components

</td>
<td>

The club server (Windows, Linux or Docker)

</td>
</tr>
<tr>
<td>

[Gizmo Manager](./overview/gizmo-manager.md)

</td>
<td>

The operator's and administrator's workspace: the floor, sales, club settings, reports

</td>
<td>

A browser on any device

</td>
</tr>
<tr>
<td>

[Gizmo Client](./overview/gizmo-client.md)

</td>
<td>

The guest shell: login, launching games and programs, buying time and placing orders

</td>
<td>

The club's gaming PCs

</td>
</tr>
<tr>
<td>

[Gizmo Companion](./overview/gizmo-companion/_index.md)

</td>
<td>

The bridge to POS hardware: card terminals, scanners, receipt printers. It also gives Gizmo Manager access to the files of the PC it is installed on (without Companion, the file system of the PC where the Manager is open is unavailable) and sends Wake-on-LAN commands over the local network

</td>
<td>

The PC used for sales and/or another staff PC

</td>
</tr>
</table>

## <icon code="compass" /> What's in this section

- [Gizmo features](./gizmo.md) -- what you can do in the system: floor service, sales, loyalty, reports and club chains.
- [Components](./overview/_index.md) -- which apps make up Gizmo and how they are connected.
- [Demo server](./demo.md) -- how to try Gizmo before installing it.
- [Key concepts](./glossary.md) -- short definitions of Gizmo terms.
- [Support](./support.md) -- where to turn if something doesn't work.

How to get started with Gizmo and how the knowledge base is organized -- see [Introduction](./../intro.md).
