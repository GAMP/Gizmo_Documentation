---
title: Tariff card
order: 1
---

**IMAGE: the tariff card with the settings panel on the left and the weekly calendar chart on the right**

The tariff card opens when you create a new tariff or edit an existing one.

The card has two parts: the settings panel on the left and the calendar chart on the right.

In the header of an existing tariff there is a <cmd text="Duplicate Tariff"/> button. It opens the **Duplicate tariff** dialog, where you choose the branches and host groups for the copy.

## General

The **General** block holds the basic settings of the tariff profile. They apply by default to the periods that no timetable covers.

-  **Price profile name** -- the name of the tariff profile.

-  **Branches** -- the branches where the tariff applies. You can choose several. The **Host groups** list shows only the host groups of the selected branches: if you remove a branch, its host groups are removed from the selection.

-  **Host groups** -- the host groups the tariff applies to. You can choose several. A host group can have only one tariff: if you select a group that is linked to another tariff, after saving it switches to this tariff.

-  **Default rate** -- the billing type:

   -  **Hourly** -- the charge is proportional to the time the host is used.

   -  **Step based** -- the charge follows the steps you set, with separate rules for each interval.

### Hourly tariff

The hourly tariff fields can be edited only in the selected block (**General** or a timetable). The other blocks show a summary: starting fee, minimum fee and hourly rate.

-  **Starting fee** -- a fixed amount added to the hourly charge. It is charged once per session, the first time the guest is billed at the tariff rate. If the session started with a time offer, the fee is charged when the session switches to hourly billing. If the session has already been billed at another rate (for example, the **General** block), the starting fee of the next rate (timetable) is not charged.

-  **Minimum fee** -- the minimum charge: if the starting fee plus the hourly charge is less than this amount, the guest pays the minimum fee. The minimum fee includes the starting fee and is not added to it. Like the starting fee, it applies only to the first rate in the session.

-  **Hourly rate** -- the price of one hour on the host.

-  **Charge every (minutes)** -- the billing interval. Only completed intervals are charged, an incomplete interval is not. For example, with 60 minutes a guest who leaves after 59 minutes pays only the starting or minimum fee. Intervals are counted from the start of billing at this rate. Minimum value is 1, default is 1.

-  **Free minutes** -- the number of minutes that are not charged at the hourly rate. They are counted from the start of a continuous period at this rate, not from the start of the session. For example, if the time offer ran out first, the free minutes start when hourly billing starts. Free minutes are deducted from the first paid interval: with 10 free minutes and charging every 15 minutes, at the 15th minute 5 minutes are charged. The starting fee and the minimum fee still apply from the first second. Default is 0.

In a new tariff and a new timetable all amounts are 0.

> [!NOTE]
> Free minutes start again on each new continuous period at the rate: for example, if the session moves from the **General** block to a timetable and back, or if the tariff is edited during the session.

### Step tariff

A step tariff lets you set different billing rules for consecutive time intervals of one session. The starting fee and the minimum fee do not apply to step tariffs, so these fields are not shown.

For each step you set:

-  **Step minute** -- the minute from which this step applies. A step with minute N applies when N full minutes have passed. Minimum value is 1. Two steps cannot have the same minute.

-  **Action** -- what happens when the step is reached: **Charge** or **Loop To**.

-  **Charge** -- for the **Charge** action: the amount charged when the step is reached.

-  **Hourly rate** -- for the **Charge** action: the hourly rate that applies within this step. It is charged per minute, only for full minutes.

-  **Target minute** -- for the **Loop To** action: the minute billing returns to when the step is reached.

Rules for the **Loop To** step:

-  a rate can have only one **Loop To** step;

-  it must be the last step (with the largest minute);

-  the target minute must be from 1 to the step minute minus 1;

-  a step must exist at the target minute, otherwise the field is highlighted as an error.

If these rules are broken, the tariff is not saved.

Example of **Loop To**: the step minute is 40 and the target minute is 22 (there is a step at minute 22). The 40th minute of the session is then billed as the 22nd, the 41st as the 23rd, and so on. When the 40th minute of the cycle comes again (the 58th minute of the session), billing returns to the 22nd minute again. This way you can, for example, repeat a discounted block of minutes in a loop.

To add a new step, click <cmd text="Create step"/>. To delete a step, click <cmd text="Delete"/> inside its card.

## Timetables

Timetables let you set tariff terms that differ from the base ones for specific time intervals during the week.

To create a timetable, click <cmd text="Create timetable"/> at the bottom of the panel. It appears as a separate block (**Timetable 1**, **Timetable 2** and so on) in the panel on the left and on the calendar chart on the right.

Each timetable has the same billing settings as the **General** block (hourly or step tariff). You can delete it with the trash icon button.

## Calendar chart

The calendar chart shows the weekly schedule of the tariff: rows are the days of the week, columns are the hours of the day (from 00:00 to 24:00).

-  Gray blocks are labeled **General** -- in these periods the tariff from the **General** block applies.

-  Colored blocks are the timetables you created -- in these periods their tariff terms apply.

To assign a timetable to an interval, select the period on the chart: hold down the left mouse button and drag along the time scale in the row of the day you need. The selection step is 30 minutes. The timetable uses the local time of the branch.

To delete the tariff, click <cmd text="Delete"/> in the top right corner of the page.
