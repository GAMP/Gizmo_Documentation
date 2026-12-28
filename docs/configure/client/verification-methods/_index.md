---
title: Verification methods
order: 6
searchPhrases:
  - Verification
  - Confirmation code
  - SMS
  - Flash call
  - Telegram
  - Password recovery
  - SMS template
---

Verification methods are the ways a user can confirm their phone or email when they sign up or recover a password: an SMS code, a flash call, a code in Telegram, an email and so on. Here you choose which methods users are offered, in what order, and which of them are shown first. The same list is used by every client platform: Gizmo Client, the web and the mobile app.

The section opens in **Settings -> Client -> Verification methods**.

**IMAGE: Settings -> Client -> Verification methods page, the Methods tab with the Registration and Password recovery tabs and the table of methods**

A verification method is a pair of an **integration** (a connected SMS provider, Telegram bot or System SMTP) and a **mechanism** -- how exactly this integration delivers the confirmation. So the integrations must be added first, see [Adding an integration](./../../server/plugins/add-new-plugin.md).

The page has two tabs: **Methods** and **Templates**.

## Methods tab

The methods are set separately for two cases. Switch between them with the tabs:

-  **Registration** -- methods offered when a user signs up.
-  **Password recovery** -- methods offered when a user recovers a password.

To add a method to the open list, click <cmd text="Add method"/> -- the [verification method card](./verification-method-card.md) opens. To edit a method, double-click its row.

### Columns

-  **Custom name** -- the name of the method the user sees.
-  **Provider / Integration name** -- the integration the method works through, and its type under the name.
-  **Type** -- the mechanism, see **Mechanisms** below.
-  **Primary** -- whether the method is shown on the first screen.
-  **Enable** -- whether the method is offered to users at all.

The **Primary** and **Enable** switches are saved as soon as you click them -- you do not need to click <cmd text="Save"/>.

### Order and primary methods

The user sees the enabled methods in the order of the list. To change the order, drag a row by the drag handle <icon code="grip-vertical" />. The new order is saved immediately.

-  Methods with **Primary** on are shown right away on the first sign-up or recovery screen.
-  Methods without it are hidden and work as a fallback: the user sees them if verification with another method fails. If no method in the list is primary, the user sees all enabled methods at once.

A method is not offered to users, even if it is enabled in the list, when its integration is turned off or deleted, or when the integration was added after the last server start -- see the note about the restart in [Adding an integration](./../../server/plugins/add-new-plugin.md).

> [!NOTE]
> 
> On a database upgraded from an older Gizmo version, registration or password recovery may still be limited to one channel (email only or phone only) if that channel was chosen in the old **Shell** settings. Methods of the other channel are then not offered, and this setting can no longer be changed in Gizmo Manager.

### Mechanisms

What appears in the **Type** column and which integrations provide it:

-  **SMS** -- a confirmation code by SMS. Any SMS integration, for example **Twilio** or **Custom**.
-  **Flash call** -- the code is the last digits of an incoming call.
-  **Telegram** -- the code is sent to the Telegram account linked to the phone number.
-  **Voice call** -- a call in which the code is read out.
-  **Wait call** -- the user calls a given number to confirm the phone.
-  **Push confirmation** -- the user confirms a request shown on the phone.
-  **Email** -- a confirmation code by email. Provided by the **System SMTP** integration.
-  **Send code** -- the code is sent to the user's linked Telegram account. Provided by the **Telegram bot** integration.
-  **Continue in app** -- the user continues verification in Telegram. Provided by the **Telegram bot** integration.

Flash call, Telegram, Voice call, Wait call and Push confirmation are available only for SMS integrations whose provider supports them. **Twilio** and **Custom** send SMS only.

Not every mechanism fits both lists:

-  For **Registration**, only mechanisms that work with a phone number or an email the user enters are available, plus **Continue in app**. **Send code** cannot be used for registration.
-  For **Password recovery**, all mechanisms except **Continue in app** are available. The code is sent to the phone, email or Telegram account saved in the user's profile, so a method works only if the profile has the matching contact.

> [!NOTE]
>
> **Changes apply globally to all client platforms (web + mobile).** The list is shared by Gizmo Client, the web and the mobile app.

## Templates tab

**IMAGE: the Templates tab with the SMS Templates block**

The **SMS Templates** block sets the text of the SMS with the confirmation code:

-  **Registration template** -- the SMS sent when a user signs up.
-  **Recovery password template** -- the SMS sent when a user recovers a password.

Rules for both templates:

-  the text must include the `{0}` token -- it is replaced with the confirmation code. Without it, <cmd text="Save"/> is not available;
-  the maximum length is 70 characters;
-  an empty field means the default text, which is shown in grey in the field. If you clear the field and save, the default text is restored.

Click <cmd text="Save"/> to apply the template changes or <cmd text="Cancel"/> to discard them.

## Before you start

For users to see the methods, turn on the matching options in [Shell](./../shell.md), the **User registration** block:

-  for the **Registration** list -- **Client registration** and **Registration verification**; for the mobile app -- **Mobile app registration**;
-  for the **Password recovery** list -- **Client password recovery** (or **Mobile app password recovery** for the mobile app).

For email methods, also set up the mail server -- see [Communication methods](./../../server/communication-methods.md).

> [!NOTE]
>
> To change verification methods, the operator needs access to the settings -- the permission from the **Settings** group, see [Permission card](./../../operators-and-permissions/permissions/permission-card.md).
