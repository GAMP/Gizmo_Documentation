---
title: Reports
order: 3.9
searchPhrases:
  - Reports
  - Reporting
  - Revenue
---

The section holds the club's reports: a summary of revenue and utilization, and the operation logs -- for orders, shifts, products, transactions, assets and licenses.

The section opens from <cmd text="Reports"/> in the left menu. It is available to an operator with the **Access** permission in the **Reports** group.

## Report menu

On the left of the page there are two lists:

-  **Favorites** -- saved report presets for quick access.

-  **All reports** -- all available reports, sorted by name: Applications, Assets Log, [Financial](./finansovyy.md), Hosts, Invoices Log, Licenses, Orders Log, Orders Statistics, Overview, Products, Products log, Sessions, Shifts Log, Stock, Top Users, Transactions Log, User Registration, Z Log. For example:

   -  **Applications** -- for each app: the number of users and runs, the total time, the average time per day and the percentage. The filters are **User** and **Hide Unused**.

   -  **Products** -- how many products, time products and bundles were sold and returned, and how many points were awarded.

   -  **Sessions** -- guest logins and logouts with filters by host, operator and user.

   -  **Invoices Log** -- the issued invoices.

   -  **Orders Log** -- the order history.

   -  **Assets Log** -- what happened to the hosts and assets.

   -  **Shifts Log** -- shift openings and closings. For an active shift, the report shows the **Expected** amount: it is calculated the same way as on the **Close the shift** page, with pay ins and pay outs included, and refunds to the deposit or to points do not reduce it. For a closed shift, the report shows the **Expected** amount saved when the shift was closed, the **Counted** amount the operator entered and the **Difference** between them (Counted minus Expected).

   -  **Products log** -- product movements.

   -  **Transactions Log** -- money transactions.

   -  **Z Log** -- the totals by business day for all registers. The totals of closed shifts are in the **Shifts Log** report.

   -  **Stock** -- warehouse stock.

   -  **Licenses** -- the use of app licenses.

The **Stock** and **Products log** reports are shown only to an operator with the **Stock level** permission. Without it, these reports are also missing from **Favorites** and from the report list in a [delivery rule](./../../../configure/policies/report-schedule/scheduler-card.md), and a direct link to them opens **Overview**.

## Time in report charts

Report charts, for example in **Overview** and **Hosts**, show time in the time zone of the operator's branch. If the branch has no time zone of its own, the time zone from **Settings -> Organization -> General** is used. The daily and monthly charts of **Overview** and **Hosts** start at the start of the working day, those of the other reports -- at midnight by local time. For the time zone and working schedule, see [General](./../../../configure/organization/general.md) and [Branch card](./../../../configure/organization/branches/branch.md).

## Overview

If no report or preset is selected, **Overview** opens with the **Daily** period. At the top you select the period: **Daily**, **Weekly**, **Monthly**, **Yearly**, **Custom** for any range, and **Is Greater Than** / **Is Less Than** for open-ended limits.

Below are the summary blocks.

### Operators

One row per operator for the whole selected period. An operator is listed if they have worked time, sales or revenue in the period.

-  **Name** -- the operator.

-  **Shift hours** -- the time worked: the total length of the operator's shifts within the period (closed shifts only).

-  **Hours sold** -- how much gaming time was sold.

-  **Products sold** -- the number of products sold.

-  **Time offers sold** -- the number of time products sold.

-  **Bundles sold** -- the number of bundles sold.

-  **Voids** -- the number of invoices voided by the operator.

-  **Pay Ins-Outs** -- cash movements in the register not related to sales: pay ins minus pay outs.

-  **Total** -- paid sales (new and past) plus deposits minus refunds and withdrawals, plus the operator's pay ins and minus pay outs.

### Utilization (%)

-  **AVG utilization** -- the average utilization of gaming stations over the period: the total time the hosts were in use divided by the available time. Extra seats of endpoints are counted as stations. If the business day start and end are set, only the business hours are counted as available time.

-  **Unique members logins** -- the number of registered users who logged in.

-  **AVG daily member visit** -- the average session length of registered users, in hours and minutes.

-  **Unique guests logins** -- the number of guest sessions.

-  **AVG daily guest visit** -- the average session length of guests, in hours and minutes.

### Users

-  **Total accounts** -- the number of registered user accounts (without guests) created before the end of the period.

-  **New accounts** -- how many accounts were created during the period.

-  **Banned accounts** -- how many of these accounts are banned now.

### Average revenue

The revenue for the period divided by the number of sessions (logins), in two rows:

-  **Non guests** -- for registered users.

-  **Guests** -- for guests.

### Revenue per group

The money received from customers (purchase payments and deposit top-ups) minus the money returned to them (purchase refunds and deposit withdrawals), by user group. At the bottom of the table:

-  **Total revenue** -- paid sales (new and past) plus deposits minus refunds and withdrawals. Pay ins and pay outs are not included.

-  **Financial total** -- total revenue plus pay ins minus pay outs.
