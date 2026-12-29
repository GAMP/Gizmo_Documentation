---
title: Login screen
order: 0.1
---

**IMAGE: Gizmo Manager login screen with the Username and Password fields**

The main authorization screen. Enter the operator's **Username** and **Password** and click <cmd text="Sign in"/>. Credentials from the client website will not work -- only the credentials issued to the operator give access.

If you cannot sign in, click the **Can't sign in?** link. It shows a hint: check that the data is entered without dashes and spaces, the input language and the Caps Lock key.

> [!TIP]
> 
> Do not use simple or default passwords. When you create an [operator account](./../../configure/operators-and-permissions/operators/_index.md), set a strong password for yourself and your staff.

Only an administrator can create an operator account: **Settings -> Operators and permissions -> Operators**, the <cmd text="Create operator"/> button.

## Selecting a branch

After you sign in, the **Select a branch** screen opens. Select the branch in the **Select a branch from your profile** field: its name and address appear below. Click <cmd text="Continue"/>.

If the operator has access to only one branch, this step is skipped automatically.

## Selecting a register

Next, the **Select a cash register** screen opens. The top block shows the name and address of the branch, and below it is the **Select a cash register from your profile** field with the list of registers. Select the register you will work at and click <cmd text="Continue"/>. All the operator's sales in this session will belong to the selected register.

If only one register is available, this step is also skipped automatically. To go back to selecting the branch, click **Back**.

**IMAGE: Select a cash register screen with the branch name and address and the register list**

## Starting a shift

What happens after you select a register depends on the shift mode set for the operator. The administrator sets it in the [operator card](./../../configure/operators-and-permissions/operators/operators-card.md), in the **Shift (required)** block: **Disabled**, **Optional** or **Mandatory**.

-  **Disabled** -- the club map opens right away.

-  **Optional** -- the **What would you like to do?** screen opens with two options: **Start a shift** goes to entering the start-of-shift data, **Skip** opens Manager without a shift.

-  **Mandatory** -- the **Enter the data at the beginning of the shift** screen opens right away.

On the **Enter the data at the beginning of the shift** screen, enter in the **Amount of cash** field how much cash is in the cash drawer at the start of the shift, and click the button below the field -- the shift opens and you see the club map.

**IMAGE: Enter the data at the beginning of the shift screen with the Amount of cash field**

The shift screens have a **Back** link to return to the previous step, or a **Log out** link if there is no previous step.

## Signing in with an open shift

If the operator signed out of Gizmo Manager without closing the shift, the **What would you like to do?** screen appears at the next sign-in with two options:

- **Use Active Shift** -- go back to work in the same shift;
- **End Active Shift** -- go to closing the shift and reconciling the amounts.

**IMAGE: "What would you like to do?" screen with the Use Active Shift and End Active Shift options**

If the open shift belongs to another register, or shifts are disabled for the operator, Manager goes straight to the **Close the shift** screen without offering a choice.

If **Log out of the manager after closing the shift** is on in [Manager settings](./../../configure/others/manager.md), Gizmo Manager returns the operator to the sign-in screen right after the shift is closed.

How to open and close a shift is described in [How to manage shifts in the Manager](./../../tutorials/operations/shifts.md).
