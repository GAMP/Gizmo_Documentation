---
title: Action center
order: 1
---

**IMAGE: the Settings -> Other -> Action center page with the Sounds table**

Here you set up the Gizmo Manager sound notifications -- for example, for new guest orders or for guests logging out. Open this page in **Settings -> Other -> Action center**.

The settings are stored on the server and apply to all Gizmo Managers of the club.

## Sounds

The **Sounds** table lists the events that have a sound:

-  **Event** -- the event that plays the sound.

-  **Sound** -- the name of the uploaded sound file, or **Default** if the built-in sound is used.

-  **Enabled** -- turns the sound of the event on or off.

## Events

-  **Logout** -- a guest's session on a computer ended, and the guest owes nothing.

-  **Logout with outstanding balance** -- a guest's session ended, and the guest left with an outstanding balance or did not return issued items. This sound is used for any station, including consoles. If automatic invoicing and automatic payment from the deposit are on in [Invoices](./../finance/invoices.md) and the deposit covers the session, the guest owes nothing, and this sound is not played.

-  **Console session ended** -- a guest's session on a console ended, and the guest owes nothing.

-  **Order received** -- a guest placed an order that waits for an operator. Orders placed by the operator at the counter do not play a sound.

-  **Assistance requested** -- a guest sent an assistance request.

-  **Host security disabled** -- security was turned off on a station during a guest's session.

-  **Host disconnected** -- a station dropped off the network while a guest was using it. A station shut down after the guest has logged out does not play a sound.

-  **User logged in** -- a guest's session started.

By default, the sounds of all events are on and the built-in sounds are used.

## Actions

Each row has three buttons:

-  **Test** (play icon) -- plays the selected sound, even if the sound of the event is off.

-  **Upload sound** (upload icon) -- choose your own sound file instead of the built-in one. Supported formats are WAV, MP3 and OGG, up to 2 MB.

-  **Clear** (cross icon) -- go back to the built-in sound. The button is inactive while the built-in sound is used.

Click <cmd text="Save"/> to apply the changes or <cmd text="Cancel"/> to discard them. The uploaded file is used only after you save.

> [!NOTE]
>
> If an uploaded sound file is no longer available on the server, Gizmo Manager plays the built-in sound.
