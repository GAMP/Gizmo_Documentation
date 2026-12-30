---
title: Notifications
order: 2
---

**IMAGE: Settings -> Client -> Notifications page with the Time alert and Reservation alert blocks**

In this section you set up the time alerts that the guest sees or hears in Gizmo Client. When to warn the guest about a reservation is set in another section -- see below.

## Time alert

**Time alert** -- notifications that are shown or spoken to the guest before their paid time runs out.

**Time alert message** -- one text for all time alerts in the list. To show the remaining time, use the `{0}` variable -- it is replaced with the number of minutes, for example: "You have {0} minutes left!". If the field is empty, the default notification is used.

For each alert in the list you set:

-  **Minutes before alert** -- how many minutes before the time runs out the notification is shown. The minimum value is 1.

-  **Minimize windows** -- when on, all open windows on the host are minimized when the notification is shown.

-  **Notification type** -- how the user is notified: **Visual**, **Audible** or **Visual And Audible**.

To add a new alert, click <cmd text="Create notification"/>. To edit or delete an existing one, use the pencil and trash icons next to it.

After installation the list has one alert: 5 minutes before the time runs out, visual.

## Reservation alert

The time of the warning about an upcoming reservation is set in another section: **Settings -> Policies -> Reservations**, the **Client reservation alert time** field, 30 minutes by default. For details, see [Reservations](./../policies/reservations.md).

## If a notification is not audible

-  **Audio notifications** are spoken by the Windows speech synthesizer (Text-to-Speech). The client PC must have a voice installed for the language you need: **Windows Settings -> Time & Language -> Speech**. Not all languages support speech.
