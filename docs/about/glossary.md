---
title: Key concepts
order: 1.8
---

Short definitions of the terms used in the Gizmo knowledge base. Details are in the linked articles.

## Programs

<table header="row">
<colgroup><col width="107"/><col width="679"/></colgroup>
<tr>
<td>

Term

</td>
<td>

What it is

</td>
</tr>
<tr>
<td>

**Gizmo Server**

</td>
<td>

The main component: tracks time and money, monitors gaming stations and guests, stores the settings. It must run all the time -- on Windows as a service or a console application, on Linux as a process, or as a Docker container. See [Gizmo Server](./overview/gizmo-server.md)

</td>
</tr>
<tr>
<td>

**Gizmo Manager**

</td>
<td>

The operator's and administrator's workspace: the floor, sales, settings, reports. It opens in a browser, and you can work from several devices at once. See [Gizmo Manager](./overview/gizmo-manager.md)

</td>
</tr>
<tr>
<td>

**Gizmo Client**

</td>
<td>

The shell on gaming PCs: replaces the Windows desktop and gives the guest access to games, the shop and their account. See [Gizmo Client](./overview/gizmo-client.md)

</td>
</tr>
<tr>
<td>

**Gizmo Companion**

</td>
<td>

Connects the server to the POS hardware at the point of sale and more. See [Gizmo Companion](./overview/gizmo-companion/_index.md)

</td>
</tr>
<tr>
<td>

**Database**

</td>
<td>

Stores all club data: guests, balances, prices, sales history. Gizmo works with Microsoft SQL Server or PostgreSQL. See [Databases](./../instalation/gizmo/self-hosted/databases/_index.md)

</td>
</tr>
</table>

## People and places

<table header="row">
<colgroup><col width="136"/><col width="650"/></colgroup>
<tr>
<td>

Term

</td>
<td>

What it is

</td>
</tr>
<tr>
<td>

**User**

</td>
<td>

A regular guest with an account. Holds purchased time products, deposit, loyalty points and personal files. See [Customer accounts](./../tutorials/staff/user-accounts-guide.md)

</td>
</tr>
<tr>
<td>

**Guest (guest account)**

</td>
<td>

A one-time guest without registration. The account is created automatically and goes to the default guest group of the host group (if the host group has none, to the first user group allowed for guests). Unused time products and deposit of a guest account are lost when the balance is closed. A guest account is not released while it has a debt, issued assets or a place in the waiting line

</td>
</tr>
<tr>
<td>

**Operator**

</td>
<td>

A club employee with an account for working in Gizmo Manager. An operator account cannot be used as a guest account. See [Operator card](./../configure/operators-and-permissions/operators/operators-card.md)

</td>
</tr>
<tr>
<td>

**Host**

</td>
<td>

A gaming station where a guest sits: a PC with Gizmo Client or an endpoint

</td>
</tr>
<tr>
<td>

**Endpoint**

</td>
<td>

A gaming station without Gizmo Client -- a console, a pool table and so on. It is created manually. See [How to add a console or another gaming station](./../tutorials/hosts-operations/add-terminal.md)

</td>
</tr>
<tr>
<td>

**Branch**

</td>
<td>

A separate club in a chain that runs on one server. See [Multiple clubs on one server](./../tutorials/operations/multiple-clubs-setup.md)

</td>
</tr>
<tr>
<td>

**Register**

</td>
<td>

A point of sale that Companion and the POS hardware are linked to. See [How to connect Companion and set up a register](./../tutorials/sales/register/companion-and-register.md)

</td>
</tr>
</table>

## Groups and profiles

<table header="row">
<colgroup><col width="112"/><col width="674"/></colgroup>
<tr>
<td>

Term

</td>
<td>

What it is

</td>
</tr>
<tr>
<td>

**User group**

</td>
<td>

A set of rules for guests: how they pay for time, which hosts they can access, credit, discounts, loyalty points. A guest belongs to only one group. See [User groups](./../tutorials/staff/user-groups.md)

</td>
</tr>
<tr>
<td>

**Host group**

</td>
<td>

Combines the gaming stations of one zone: sets their app group, security profile and skin. A host belongs to only one group and must belong to one: a PC without a group connects to the server, but guests can't log in on it, and sessions on hosts without a group or branch are ended

</td>
</tr>
<tr>
<td>

**App group**

</td>
<td>

A set of apps available to the guest. It is assigned to a host group or a user group

</td>
</tr>
<tr>
<td>

**Layout**

</td>
<td>

A plan of where the seats are on the **Map**, for example a floor or a zone. A seat can be on several layouts. See [Map](./../tutorials/operations/reading-the-map.md)

</td>
</tr>
<tr>
<td>

**Tariff**

</td>
<td>

Rules for paying for time: the hourly rate, the starting and minimum charges, steps and schedules for different hours of the week. See [Tariffs](./../tutorials/sales/pricing/tariffs-guide.md)

</td>
</tr>
<tr>
<td>

**Security profile**

</td>
<td>

A set of Windows restrictions for the guest: hidden drives, blocked programs, policies. See [Security profiles](./../tutorials/client-shell/security-profiles.md)

</td>
</tr>
</table>

## Sessions

<table header="row">
<colgroup><col width="117"/><col width="669"/></colgroup>
<tr>
<td>

Term

</td>
<td>

What it is

</td>
</tr>
<tr>
<td>

**User session**

</td>
<td>

The time from the guest's login to logout. Moving to another seat does not interrupt the session. A guest can have only one session at a time

</td>
</tr>
<tr>
<td>

**Paused session**

</td>
<td>

A session whose login command has already been sent to the host, but the host has not connected to the server yet: it is off or booting. Such a session is marked with an exclamation mark

</td>
</tr>
<tr>
<td>

**Pending session**

</td>
<td>

A session on a host that lost its connection to the server unexpectedly. If the connection comes back, the session continues; otherwise, if **Terminate Pending Sessions** is on, it is closed when the timeout runs out -- see [Shell](./../configure/client/shell.md)

</td>
</tr>
<tr>
<td>

**Billing period**

</td>
<td>

The period during which time is charged: it starts when the guest logs in and ends when an invoice for the time is issued -- automatically or through **Close Balance**. If the guest logs in again before that, for example after a PC restart, the period continues and the starting charge is not taken again. See [Invoices](./../configure/finance/invoices.md)

</td>
</tr>
</table>

## Money

<table header="row">
<colgroup><col width="122"/><col width="664"/></colgroup>
<tr>
<td>

Term

</td>
<td>

What it is

</td>
</tr>
<tr>
<td>

**Invoice**

</td>
<td>

A list of purchased items. It can be unpaid, partially paid or fully paid. Products and time products go into the invoice at the moment of sale, and per-minute time -- when the balance is closed or automatically some time after the guest logs out (see **Billing period**)

</td>
</tr>
<tr>
<td>

**Product**

</td>
<td>

A shop item. Its price is in money, in points or both

</td>
</tr>
<tr>
<td>

**Time product**

</td>
<td>

A product that contains gaming minutes. It can have an expiration period and restrictions by host group and time. See [Time packages](./../tutorials/sales/pricing/time-packages-guide.md)

</td>
</tr>
<tr>
<td>

**Bundle**

</td>
<td>

Several products and/or time products sold as one item, usually cheaper than separately

</td>
</tr>
<tr>
<td>

**Deposit**

</td>
<td>

Money the guest has put into their account. It can pay for purchases and for time by tariff

</td>
</tr>
<tr>
<td>

**Balance**

</td>
<td>

The state of settlements with the guest: deposits minus unpaid invoices and time. A negative balance is a debt. See [Time, deposit and balance -- FAQ](./../articles/billing-faq.md)

</td>
</tr>
<tr>
<td>

**Loyalty points**

</td>
<td>

The club's internal currency: earned for purchases and time, spent on products and time products. See [Loyalty points for customers](./../tutorials/loyalty/loyalty-program.md)

</td>
</tr>
<tr>
<td>

**Payment method**

</td>
<td>

How a purchase is paid: cash, card, deposit, points, online payment. See [How to set up payment methods](./../tutorials/sales/register/payment-methods.md)

</td>
</tr>
<tr>
<td>

**Credit**

</td>
<td>

Permission to play on credit after the money on the deposit runs out: set for a user group, up to a set amount or without a limit. Selling on credit is allowed not by the credit but by the operator's **Pay later** permission. See [How to enable postpay](./../tutorials/staff/postpay.md)

</td>
</tr>
<tr>
<td>

**Close balance**

</td>
<td>

Settling up with the guest: an invoice for the time is issued (if auto payment is on, it is first paid from the deposit), the guest is logged out, issued assets are returned, and the guest pays the remaining unpaid invoices. Points can't be used here; one payment uses one payment method

</td>
</tr>
<tr>
<td>

**Voiding an invoice**

</td>
<td>

Canceling a sale. Only the whole invoice can be voided; the payment can be refunded

</td>
</tr>
<tr>
<td>

**Shift**

</td>
<td>

An operator's working period at the register. All register operations after the shift is opened belong to it. See [How to manage shifts in the Manager](./../tutorials/operations/shifts.md)

</td>
</tr>
</table>

## Apps

<table header="row">
<colgroup><col width="153"/><col width="633"/></colgroup>
<tr>
<td>

Term

</td>
<td>

What it is

</td>
</tr>
<tr>
<td>

**Executable**

</td>
<td>

The launch shortcut of an app in the shell: path, arguments, deployments, PUF, licenses, tasks. See [What happens when an application is launched](./../articles/app-launch-sequence.md)

</td>
</tr>
<tr>
<td>

**Personal user files (PUF)**

</td>
<td>

Folders or registry keys from the guest's PC (for example, game saves) that Gizmo stores on the server and returns to the guest on any PC. See [How to keep guests' game progress between sessions](./../tutorials/client-shell/personal-files.md)

</td>
</tr>
<tr>
<td>

**Personal storage**

</td>
<td>

The guest's virtual drive whose files are stored on the server

</td>
</tr>
<tr>
<td>

**Deployment**

</td>
<td>

Copying game files from a source (usually a network folder) to the client PC before launch, with a choice of comparison and mirroring modes. See [Deployment -- how it works and FAQ](./../articles/deployment-faq.md)

</td>
</tr>
<tr>
<td>

**License profile**

</td>
<td>

A set of club launcher accounts that Gizmo hands out to guests. See [How to set up club accounts in game launchers](./../tutorials/client-shell/club-licenses.md)

</td>
</tr>
<tr>
<td>

**Task**

</td>
<td>

An action that Gizmo performs automatically on an event: a script, launching a program, redirecting a folder, a notification. See [Useful task scripts](./../articles/useful-task-scripts.md)

</td>
</tr>
<tr>
<td>

**Variable**

</td>
<td>

An alias for a path or value in the `%name%` format. See [Variables](./../configure/server/variables/_index.md)

</td>
</tr>
</table>
