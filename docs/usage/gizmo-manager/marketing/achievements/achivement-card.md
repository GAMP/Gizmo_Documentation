---
title: Achievement card
order: 1
aliases:
  - path: >-
      usage/gizmo-manager/marketing/achievements/kartochka-sozdaniya-dostizheniya
    moved: "2026-10-19T09:04:26Z"
---

The card holds all the parameters of one achievement: general information, the completion condition, the schedule and the filters.

The card opens with the <cmd text="Add achievement"/> button on the **Achievements** tab. For an existing achievement, double-click its badge or click <cmd text="Edit"/> in the preview.

## General parameters

-  **Enabled** -- whether the achievement is active. An inactive achievement is not counted. A new achievement is enabled by default.

-  **Hide from customers** -- if on, the achievement is not shown in the Gizmo Client interface. Users can still earn this achievement, but they do not see it in the Gizmo Client interface.

-  **Name** -- the achievement name, shown in the Gizmo Client and Gizmo Manager interfaces. Required. The maximum length is 45 characters.

-  **Description** -- the achievement description. Enter detailed information about the achievement here: this field is also shown in Gizmo Client.

-  **Media** -- the achievement badge. Supported formats: JPG/JPEG, PNG, GIF, WEBP, BMP, SVG. SVG is strongly recommended: it is a vector format and looks equally good in all interfaces of the system. You can drop an image onto the area, choose a file with <cmd text="Add image"/>, or copy an image and paste it with <cmd text="Paste from clipboard"/> (or hover over the paste area and press Ctrl+V).

## Achievement options

-  **Signal** -- the main parameter the achievement reacts to. A signal is the trigger parameter the system uses to calculate the achievement. The available signals:

   -  **Deposits made** -- the total amount of deposits the user made.

   -  **Application time** -- the total time the user ran apps.

   -  **Play time** -- the total time of the user's sessions.

   -  **Logins** -- the total number of the user's logins to Gizmo Client.

   -  **Days since registration** -- the number of days since the user registered.

   -  **Points earned** -- the total number of points the user earned.

   -  **Visits** -- the number of days on which the user visited the club.

   -  **Points spent** -- the total number of points the user spent.

   -  **Money spent** -- the total amount of money the user spent on purchases. Deposits are not counted.

   > [!TIP]
   >
   > You can create your own signals with the plugin system, for example a "Follows the club on social media" signal.

-  **Range** -- the period over which the achievement signals are calculated. The available periods:

   -  **Day**.

   -  **Week** (calendar week).

   -  **Month** (calendar month).

   The default is **Day**.

-  **Target value** -- the signal value, at least 1. Each signal uses its own measure: for example, for the **Points earned** signal, the target value is the minimum number of points the user must earn to get this achievement.

   For time signals (**Application time**, **Play time**) you choose the unit next to the field: **Hours**, **Minutes** or **Seconds**.

-  **Max completions per range** -- the maximum number of times the user can get the achievement in the specified range. The default is 1.

   > [!IMPORTANT]
   >
   > **Example**
   >
   > An achievement is created with the following parameters:
   >
   > **Achievement options**\
   > Name: "Daily deposit top-up"\
   > Signal: **Deposits made**\
   > Range: **Day**\
   > Target value: $20\
   > Max completions per range: 1\
   > \
   > **Result**\
   > If the customer tops up the deposit by more than $20 in a day, they get this achievement. If the top-ups for the day add up to $40, the customer still gets only one achievement -- this is limited by the **Max completions per range** parameter.

> [!NOTE]
>
> **Signal** and **Range** are set only when the achievement is created. After saving, they cannot be changed.

## Completion schedule

The schedule limits the period in which users' achievements are counted.

If the schedule is empty, all days are counted.

For some signals, such as **Days since registration**, you cannot set a schedule.

To add a schedule, click <cmd text="Add day"/> and select a day of the week.

By default the whole day is added. To limit the completion time, clear the **All day** checkbox and set the **Start time** and **End time**. A day can have several intervals: to add one more, click <cmd text="Add interval"/>.

To remove a day of the week, click the trash icon in that day's row.

> [!IMPORTANT]
>
> **Example**
>
> You set up an "Early bird" achievement with the **Play time** signal and want it to count only on weekdays and only in the morning. To do this, add all weekdays and set a time limit for each day. Then the achievement counts for the user only if it is completed in the morning on weekdays.

## Filters

Besides the completion schedule, you can add more filtering of the completion conditions.

To add a filter, click <cmd text="Add filter"/>.

To edit a filter, click the pencil icon in its row.

To delete a filter, click the trash icon in its row.

The set of available filters depends on the signal.

The table shows which filters are available for each signal.

<table header="row">
<colgroup><col width="260"/><col width="526"/></colgroup>
  <tr><td>Signal</td><td>Filters</td></tr>
  <tr>
    <td>Deposits made</td>
    <td>
      - Payment method
    </td>
  </tr>
  <tr>
    <td>Application time</td>
    <td>
      - Host group
      - Branch
      - App
      - App executable
      - App group
      - App category
    </td>
  </tr>
  <tr>
    <td>Play time</td>
    <td>
      - Host group
      - Branch
    </td>
  </tr>
  <tr>
    <td>Logins</td>
    <td>
      - Host group
      - Branch
    </td>
  </tr>
  <tr><td>Days since registration</td><td>\-</td></tr>
  <tr>
    <td>Points earned</td>
    <td>
      - Branch
      - Product
      - Product group
    </td>
  </tr>
  <tr>
    <td>Visits</td>
    <td>
      - Host group
      - Branch
    </td>
  </tr>
  <tr>
    <td>Points spent</td>
    <td>
      - Branch
      - Product
      - Product group
    </td>
  </tr>
  <tr>
    <td>Money spent</td>
    <td>
      - Branch
      - Product
      - Product group
      - Payment method
    </td>
  </tr>
</table>
