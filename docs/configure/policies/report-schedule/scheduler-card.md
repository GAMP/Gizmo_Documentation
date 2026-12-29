---
title: Schedule rule card
order: 1
---

**IMAGE: Delivery rule card with the Reports, Schedule report delivery and Recipients blocks**

The delivery rule card opens when you create a new rule or edit an existing one.

**Name** -- the name of the delivery rule. This field is required.

## Reports

Here you choose the reports to include in the delivery.

The table has these columns:

-  **Name** -- the report name.

-  **Report subtype** -- the subtype of the selected report.

The menu at the end of a row has the **Edit** and **Remove** commands.

To add a report, click <cmd text="Select report"/>, choose the report from the list (this field is required) and click <cmd text="Save"/>.

The **Stock** and **Products log** reports are in the list only for an operator with the **Stock level** permission. Rules that already include these reports keep sending them.

## Schedule report delivery

-  **Time** -- the time of day when reports are sent, in 30-minute steps.

-  **Type** -- how often reports are sent. The schedule depends on the working days of the week set in [General](./../../organization/general.md) (Monday to Friday by default):

   -  **Daily** -- on every working day; reports are not sent on days off;

   -  **Weekly** -- on the last working day of the week;

   -  **Monthly** -- on the last working day of the month;

   -  **Yearly** -- on the last working day of December;

   -  **One Time**.

The report period ends at the end of the working day by the schedule.

## Recipients

Here you set up the delivery recipients.

The table has these columns:

-  **User** -- the operator who receives the report.

-  **Method** -- the delivery method. Always shown as "-": reports are sent only by email.

-  **Value** -- the operator's email from the [operator card](./../../operators-and-permissions/operators/operators-card.md). An operator without an email does not receive the report.

-  **Enable** -- a switch: when it is off, the recipient does not receive the report.

The menu at the end of a row has the **Edit** and **Remove** commands.

To add a recipient, click <cmd text="Add recipient"/>, choose an operator from the list (this field is required) and click <cmd text="Save"/>.

To delete the rule, click <cmd text="Delete"/> at the bottom of the card. The button is not shown when you create a new rule.
