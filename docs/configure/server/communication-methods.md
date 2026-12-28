---
title: SMTP Settings
order: 7
searchPhrases:
  - SMTP
  - Email
  - Communication methods
---

This section sets the mail server that Gizmo uses to send emails: registration confirmations, password recovery, verification codes and scheduled reports. Without these settings, no email will be sent from the system.

The section opens in **Settings -> Server -> SMTP Settings**.

## Fields

-  **Enable** -- turns email in Gizmo on or off. Off by default. While it is off, the other fields are inactive.

-  **SMTP Host** -- the address of the mail server that sends the emails.

-  **SMTP Port** -- the port of this server. The default is **465**, the port for a secure connection.

-  **SMTP Security** -- how the connection is encrypted: **None** (no encryption), **SSL** or STARTTLS (shown in the list as **STAR TTLS**). The default is **SSL**.

-  **Reply to address** -- the address all emails are sent from: Gizmo puts it in both the sender (From) and the "Reply to" fields, and uses the club name as the sender name. Guests' replies go to this address too. The field is required in practice: without it, emails are not sent. Many mail services accept an email only if the sender address matches the mail account, so usually it is the same address as in **Username**.

-  **SMTP Authentication** -- turn it on if the mail server requires you to sign in before it accepts an email. Most external mail services require it. Off by default. When it is on, the **Username** and **Password** fields of the mail account appear.

Click <cmd text="Save"/> to apply the changes or <cmd text="Cancel"/> to discard them. The server uses the new settings for the next email, no restart is needed.

> [!WARNING]
>
> Because of a known issue, emails for registration, password recovery and verification are not sent if the **Password** field is empty, even when **SMTP Authentication** is off. If your mail server does not need authentication, check that these emails are actually delivered.

## Example: Gmail

<table header="row">
<colgroup><col width="126"/><col width="660"/></colgroup>
<tr>
<td>

Field

</td>
<td>

Value

</td>
</tr>
<tr>
<td>

**Enable**

</td>
<td>

on

</td>
</tr>
<tr>
<td>

**SMTP Host**

</td>
<td>

`smtp.gmail.com`

</td>
</tr>
<tr>
<td>

**SMTP Port**

</td>
<td>

`465`

</td>
</tr>
<tr>
<td>

**SMTP Security**

</td>
<td>

SSL

</td>
</tr>
<tr>
<td>

**SMTP Authentication**

</td>
<td>

on

</td>
</tr>
<tr>
<td>

**Username**

</td>
<td>

your Gmail address

</td>
</tr>
<tr>
<td>

**Password**

</td>
<td>

a Google [app password](https://myaccount.google.com/apppasswords), not your account password. App passwords are available only when 2-Step Verification is turned on

</td>
</tr>
<tr>
<td>

**Reply to address**

</td>
<td>

the same Gmail address

</td>
</tr>
</table>

**"Username and password not accepted" error:**

- check that **Username** and **Reply to address** are the same address;
- create a new app password and paste it again;
- if nothing helps, restart Gizmo Server -- see [How to restart the Gizmo server](./../../tutorials/operations/server-restart.md).

## Why you need it

Registration, password recovery, verification codes and scheduled reports send emails directly through these settings -- no integration is needed for them. When SMTP is enabled, email is also available as a built-in verification provider.

The **System SMTP** integration is needed only where a communication method is chosen from the list of integrations, for example in [Verification methods](./../client/verification-methods/_index.md). This integration has no settings of its own and sends email through the server configured here. The order is: first fill in this section, then add the System SMTP integration in **Plugins and Integrations** -- see [Plugins and Integrations](./plugins/_index.md).
