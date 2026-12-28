---
title: Components
order: 1
---

Gizmo is not one program but several apps that work together. The main component is **Gizmo Server**: all the others connect to it.



![](./overview.webp "Gizmo Arch"){width=7048px height=3208px}

## <icon code="layers" /> Main components

<table header="row">
<colgroup><col width="183"/><col width="298"/><col width="91"/><col width="214"/></colgroup>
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
<td>

Who works with it

</td>
</tr>
<tr>
<td>

[Gizmo Server](./gizmo-server.md)

</td>
<td>

Processes operations, stores customer data and manages the other components

</td>
<td>

The club server

</td>
<td>

The administrator, during installation and maintenance

</td>
</tr>
<tr>
<td>

[Gizmo Manager](./gizmo-manager.md)

</td>
<td>

Floor service, sales, club settings, reports

</td>
<td>

A browser on any device

</td>
<td>

Operators and administrators

</td>
</tr>
<tr>
<td>

[Gizmo Client](./gizmo-client.md)

</td>
<td>

The shell where the guest logs in, launches games and buys time

</td>
<td>

The club's gaming PCs

</td>
<td>

Guests

</td>
</tr>
<tr>
<td>

[Gizmo Companion](./gizmo-companion/_index.md)

</td>
<td>

Sends commands to POS and retail hardware; gives Gizmo Manager access to the files of the PC it is installed on (for example, to send them to PCs running Gizmo Client); sends Wake-on-LAN commands

</td>
<td>

The PC used for sales

</td>
<td>

Runs in the background

</td>
</tr>
</table>

## <icon code="share-2" /> How the components are connected

- **Gizmo Server** works together with a **database** (PostgreSQL or Microsoft SQL Server) that stores all club information: guest profiles, balances, prices, purchase history.
- **Gizmo Manager** and all gaming PCs with **Gizmo Client** connect to Gizmo Server over the club network.
- **Gizmo Companion** is installed on every point of sale, connects to the server and is linked to a register in Gizmo Manager. Without it, payments through a card terminal and receipt printing are not available. It is also needed to send files from the operator's PC to PCs running Gizmo Client: Companion gives Gizmo Manager access to the files of its PC, and the files are delivered to the client PCs through Gizmo Server.

## <icon code="hourglass" /> In development

- Gizmo Manager Mobile
- Gizmo Clubs
- Gizmo Controller App
- Gizmo Anywhere
