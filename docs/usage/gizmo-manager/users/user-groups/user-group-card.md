---
title: User group card
order: 1
---

The card holds all the rules of one user group: what its members are allowed to do, how they can pay for time, which hosts they can access and which discount applies to them.

The card opens when you double-click a row in the [group list](./_index.md), and the <cmd text="Create group" /> button opens an empty form. The screen has two columns.

In the top right corner of an existing group is the <cmd text="Set as default group" /> button: new accounts will go to this group. The button is not shown for the current default group and for groups used for **Guests only**, and requires the **User group -> Edit** permission. At the bottom of the card is the <cmd text="Delete" /> button; it is not shown for the default group.

## Name

The first block of the left column. It has a single **Name** field -- the group name shown in lists and in user cards.

## Overrides

Three separate checkboxes in the left column. Each lets the group override a host group setting or a general club setting. When a checkbox is on, a field for the value appears under it.

- **App group override** -- the group members get their own [app group](./../../stations/gruppy-prilozheniy/_index.md) instead of the one set for the host group. The group is selected in the **App group** field.
- **Security profile override** -- the members get their own [security profile](./../../stations/profili-bezopasnosti/_index.md), selected in the **Security profile** field.
- **Age rating override** -- for the group members, the age check at app launch is turned on or off in the **Age rating** field regardless of the general **Age restrictions for applications** option (see [Age restrictions](./../../../../configure/policies/age-restrictions.md)). It does not affect login or product sales.

## Required user information

A block of the left column. It sets which details must be filled in the card of a group member. The pencil icon opens the **Manage required user information** window.

The window lists ten card fields, each with its own checkbox: **First name**, **Last name**, **Birth date**, **Email**, **Address**, **Phone**, **Mobile**, **Postal code**, **Country**, **Sex**. The checked fields become required for the group members.

The **Select All** link checks all fields at once, and to its right is a counter such as "0 of 10 selected". At the bottom of the window are the <cmd text="Cancel" /> and <cmd text="Save" /> buttons.

## Settings

A block of the left column. A table with two columns, **Function** and **Enable**; each row is a separate switch.

- **Personal storage** -- the group members get a personal folder on the host whose files are kept between sessions.
- **Login from manager** -- the operator can log the member in on a host from Gizmo Manager.
- **Login from host** -- the member can log in by themselves from the client machine.
- **Logout button from host** -- the client shell shows the member a logout button.

For groups used for **Guests only**, the **Personal storage** and **Login from host** rows are not shown.

## Availability

The bottom block of the left column: "Choose the necessary products, time offers and bundles". It lists the club's products grouped by product group, with a search field and the **Collapse all** / **Expand all** link. The checked items are available to the group members. In a new group nothing is checked: check the products, time products and bundles, otherwise nothing can be sold to its members.

## User category

The first block of the right column. The **Used for** field sets who the group is for and takes one of three values:

- **Members only** -- the group is for customers with an account;
- **Members & Guests** -- for both;
- **Guests only** -- for customers without their own account.

Which guest group a new guest gets when the operator logs them in from Gizmo Manager is set by the **Default Guests Group** field of the [host group card](./../../stations/station-groups/station-group-card.md). If the host group has no default guest group, the guest group with the lowest ID is used.

## Discount group

The second block of the right column. The **Discount assignment** field links a discount group from the [Marketing](./../../marketing/_index.md) section to the group. The cross icon next to the field removes the link.

## Billing

The third block of the right column. The **Allowed time sources** table with the **Enable** column sets how the group members can pay for time at a host.

- **Time offer** -- time can be deducted from purchased time products.
- **Deposits** -- money can be deducted from the deposit.

If both switches are off, the group members have no way to pay for time.

## Credit

The fourth block of the right column. It shows the current credit rule; with no credit, it shows "No credit". The pencil icon opens the **Credit** window.

The window has two independent groups of radio buttons, each with the same three values.

- **Allow sales credit** -- credit for purchases. It does not limit sales made with the **Pay later** method: these are allowed or forbidden by the operator's **Pay later** permission (the **Sales** category). If **Limited** is selected, unpaid purchases reduce the time available to the guest: their amount is deducted from the deposit and the credit.
- **Allow time credit** -- whether a group member can play on credit, that is use time at a host and pay for it later.

Values for time credit: **No credit** -- the member cannot play on credit; **Unlimited** -- no limit; **Limited** -- the member can play on credit up to a set amount. What **Limited** does for sales credit is described above.

-  **Limited credit total** -- the credit limit. The field appears when **Limited** is selected in either group.
-  **Time credit active by default** -- the switch appears when time credit is allowed (**Unlimited** or **Limited**): time credit is on by default for the group members.

At the bottom of the window are the <cmd text="Cancel" /> and <cmd text="Save" /> buttons.

## Loyalty

The fifth block of the right column. It shows the linked loyalty program; with none, it shows "No loyalty". The pencil icon opens the **Loyalty** window with three options:

- **No loyalty** -- group members do not earn points for time by tariff;
- **Money** -- points are earned for the amount spent on time by tariff;
- **Time** -- points are earned for the time played by tariff, per minute.

The points for products and time products are set in their cards.

For **Money** and **Time**, set **Points** -- how many points are awarded -- and **For every** -- for what amount of money. For **Time** the **For every** field is fixed at 1 hour.

At the bottom of the window are the <cmd text="Cancel" /> and <cmd text="Save" /> buttons.

## Access

The bottom block of the right column. The **Host group** table with the **Enable** column lists all the club's [host groups](./../../stations/station-groups/_index.md); the switch next to each one opens or closes access to its hosts for the group members.
