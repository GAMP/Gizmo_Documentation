---
title: Notifications
order: 2
---

**IMAGE: Settings -> Client -> Notifications page with the Time alert and Reservation alert blocks**

In this section you set up the guest notifications in Gizmo Client:

-  time alert;

-  reservation alert.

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

> [!WARNING]
> 
> In the current version of Gizmo Client the **Reservation alert** block has no effect: the client does not use this list or the **Reservation alert message**. To warn a guest about an upcoming reservation, use **Client reservation alert time** in the [reservation policy](./../policies/reservations.md).

The block has the same fields as **Time alert**: **Reservation alert message** (one for the whole block) and a list of alerts with **Minutes before alert**, **Minimize windows** and **Notification type**.

## If a notification is not visible or not audible

-  **Audio notifications** are spoken by the Windows speech synthesizer (Text-to-Speech). The client PC must have a voice installed for the language you need: **Windows Settings -> Time & Language -> Speech**. Not all languages support speech.

-  **The notification does not appear during a game.** In Windows 10 and 11, Focus Assist (Do Not Disturb) hides notifications while a full-screen game is running. Turn it off for games or add Gizmo to the list of priority apps.

-  **The notification disappears too quickly.** How long notifications stay on screen is set in **Windows Settings -> Accessibility**. You can change it on all PCs at once with a task -- see [Useful task scripts](./../../articles/useful-task-scripts.md#change-how-long-pop-up-notifications-stay-on-screen).
