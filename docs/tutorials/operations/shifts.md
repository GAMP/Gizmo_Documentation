---
title: How to manage shifts in the Manager
order: 1.5
---

<html>

<style>
  html, body { margin: 0; padding: 0; background: #1a1e33; font-family: 'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif; }
  @media (prefers-color-scheme: light) { html, body { background: #ffffff; } }
  * { box-sizing: border-box; }
  .gx-card { position: relative; width: 100%; border-radius: 18px; overflow: hidden; background: #232a4a; background-image: linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%); border: none; box-shadow: 0 1px 0 0 rgba(255, 255, 255, 0.04) inset; padding: 26px 32px 28px; font-family: 'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif; }
  .gx-card .gx-glow { position: absolute; inset: -30px -44px auto -60px; height: 200px; background: radial-gradient(45% 100% at 8% 0%, rgba(82, 110, 211, 0.28) 0%, rgba(82, 110, 211, 0) 72%); filter: blur(2px); pointer-events: none; }
  .gx-card .gx-card-content { position: relative; }
  .gx-card .gx-kicker { display: flex; align-items: center; gap: 8px; margin: 0 0 14px 0; color: #7c93e8; font-size: 12px; line-height: 1.3; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; }
  .gx-card .gx-kicker svg { flex: none; width: 15px; height: 15px; }
  .gx-card .gx-title { max-width: 560px; margin: 0 0 18px 0; color: #ffffff; font-size: clamp(22px, 3vw, 27px); line-height: 1.34; font-weight: 700; letter-spacing: -0.015em; }
  .gx-card .gx-meta { display: flex; align-items: center; color: rgba(255, 255, 255, 0.5); font-size: 11.5px; line-height: 1; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; }
  .gx-card .gx-meta-sep { margin: 0 12px; opacity: 0.4; }
  .gx-card .gx-meta-level { color: #86efac; }
  .gx-card .gx-meta-level.medium { color: #fde68a; }
  .gx-card .gx-meta-level.high { color: #fca5a5; }
</style>

<div class="gx-card">
  <div class="gx-glow"></div>
  <div class="gx-card-content">
    <p class="gx-kicker">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      In this guide you will learn
    </p>
    <h2 class="gx-title">How to set up operator shifts and check their totals</h2>
    <div class="gx-meta">
      <span>10 minutes</span>
      <span class="gx-meta-sep">/</span>
      <span class="gx-meta-level">Low difficulty</span>
    </div>
  </div>
</div>

<script>
(function () {
  var LIGHT_BG = '#ffffff'; var DARK_BG = '#1a1e33';
  function applyBg() {
    var theme = document.documentElement.dataset.theme;
    if (theme !== 'light' && theme !== 'dark') { theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
    var bg = theme === 'light' ? LIGHT_BG : DARK_BG;
    document.documentElement.style.backgroundColor = bg; document.body.style.backgroundColor = bg;
  }
  applyBg();
  new MutationObserver(applyBg).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyBg);
})();
</script>

</html>

&nbsp;

Operators take turns at the front desk, and at the end of the day the owner needs to know who sold how much and whether the register balances. For this, Gizmo has **shifts**: an operator works on a register within their shift, and after it is closed, the totals -- sales, voids, cash pay ins and pay outs -- are shown in reports separately for each shift.

First, we will set whether a shift is required for each operator and prepare the register and permissions. Then we will look at where to check shift totals.

## Step 1. Choose the shift mode for an operator

1. Open **Settings -> Operators and permissions -> Operators** and choose an operator.
2. In the **Shift (required)** block, choose a mode:
   - **Disabled** -- shifts are not used for this operator, and they work without opening a shift. Pay ins and pay outs, **Open cash drawer** and X reports are not available to them;
   - **Optional** -- the operator can open and close a shift, and sales are available without it. Pay ins and pay outs, **Open cash drawer** and X reports work only while the operator's own shift is open;
   - **Mandatory** -- the operator must open a shift before starting work and cannot sell anything until they open it.
3. Save the operator card.

If you want every cashier to work strictly within their own shift, choose **Mandatory**.

For all card fields, see [Operator card](./../../configure/operators-and-permissions/operators/operators-card.md).

## Step 2. Prepare the register

A cashier's work is tied to a register: when signing in to Gizmo Manager, the operator chooses a register, and all their sales belong to it.

1. Open **Settings -> Financial -> Registers** and choose a register.
2. Check that the register belongs to the right **Branch** -- an operator can choose only the registers of the branch they signed in to.
3. Save the register card.

The **Default operator** field of the register is not related to shifts: it sets who is shown as the cashier in receipts for operations without an operator, for example online payments.

For all fields, see [Register card](./../../configure/finance/registers/register-card.md).

## Step 3. Check the operator's permissions

If an operator lacks permissions, some register operations are not available to them. Open **Settings -> Operators and permissions -> Permissions**, choose the operator's permission set and check:

- the **Shift** category -- the **View expected** permission, that is, viewing the expected shift figures when closing a shift;
- the **Register** category -- **View transactions**, **View past day transactions**, **Make pay-ins** and **Make pay-outs**;
- the **Sales** category -- permissions for sales, for example **Open cash drawer**. The **Void closed shift invoices** permission allows voiding invoices created in a shift that is already closed -- give it only to senior staff. If the refund period set in [Invoices](./../../configure/finance/invoices.md) (720 minutes after the last payment by default) has expired, the **Refund after the period has expired** permission is also needed.

The "Search" field helps you find the permission you need. If a permission is grayed out, first turn on the parent permission it depends on.

For all permissions, see [Permission card](./../../configure/operators-and-permissions/permissions/permission-card.md). For ready-made permission sets, including the **Cashier** set for a regular operator, see [Choosing a permission preset](./../staff/permission-presets.md).

## Step 4. Open a shift

1. The operator signs in to Gizmo Manager with their **Username** and **Password**.
2. On the **Select a cash register** page, they choose a register in the **Select a cash register from your profile** list and click **Continue**.
3. If the shift is set to **Mandatory** in the operator card, the **Enter the data at the beginning of the shift** screen opens. In the **Amount of cash** field, the operator enters how much cash is in the cash drawer and clicks **Continue**.
   With **Optional**, the **What would you like to do?** screen opens first: **Start a shift** leads to the cash amount screen, **Skip** lets the operator work without a shift.
4. The shift is open -- the operator lands on the club map.

If the operator already has an open shift on another register, Gizmo Manager immediately opens the **Close the shift** page for it, without a choice. The same happens if the operator has an open shift but their mode is now **Disabled**.

> [!IMPORTANT]
>
> An operator with the **Mandatory** mode cannot make transactions on a register where another operator's shift is open. Operators with **Disabled** or **Optional** mode working on a register with an open shift have their operations recorded in that shift, even if it was opened by someone else.
>
> Neither an operator nor a register can have a second open shift: if the operator already has a shift open on another register, or this register has an open shift of another operator, close that shift first.

You can check that the shift is open in **POS -> Actions -> Manager Shifts**: the **Active shifts** page shows the shift number, branch, register, operator and start time.

> [!TIP]
>
> If the operator signed out of Gizmo Manager without closing the shift, the next time they sign in they see the **What would you like to do?** screen with a choice: **Use Active Shift** or **End Active Shift**.

For how to sign in to Gizmo Manager, see [Login screen](./../../usage/gizmo-manager/login-screen.md).

## Step 5. Work in the shift

During a shift, the following service actions are available from the sales screen in the **POS** section:

- **X Report** -- an interim cash report that does not close the shift;
- **X Report Terminal** -- an interim report on card payments;
- **Open cash drawer** -- opens the drawer without making a sale.

These buttons are active only while your own shift is open.

An X-report does not close the shift, and you can take it as many times as you want -- for example, to reconcile cash in the middle of the day.

**Pay in and pay out**

Pay ins and pay outs record money that comes into the register or leaves it other than through sales. For example, an operator takes money from the register to buy milk for the bar -- that is a pay out; when they return the change, that is a pay in.

1. Open **POS -> Sales** and click the **Actions** button.
2. Choose **Pay In-Out**, set the operation type and the amount. The item is active only while your own shift is open.

Pay ins and pay outs are cash only. They are included in the shift totals, in **Financial total** of the summary report and as a separate line in the [financial report](./../../usage/gizmo-manager/otchety/finansovyy.md). The operations require the **Make pay-ins** and **Make pay-outs** permissions in the operator's permission set.

For details, see [POS](./../../usage/gizmo-manager/tochka-prodazh/_index.md).

## Step 6. Close the shift

1. Count the cash in the cash drawer and check the shift's operations in **Reports -> All reports -> Shifts Log**: it shows the shift, the starting cash and the expected amount for each payment method. Keep in mind that a shift lasts from opening to closing and may not match the calendar day.
2. If needed, take an **X Report** -- it does not close the shift.
3. Open **POS -> Actions -> Close Shift**. You can also do it from **POS -> Actions -> Manager Shifts**: on the **Active shifts** page, find your shift and click **End**.
4. The **Close the shift** page opens. In the **Financial summary** block, each payment method shows the **Expected** amount -- enter what is actually in the register in the **Actual value** field. Check the **Final Total** and click **Continue**.

> [!WARNING]
>
> If the expected and actual amounts do not match, find the cause first. Do not enter the expected amount instead of the actual one -- otherwise the shortage or surplus will not get into the reports.

You can also close a shift when signing in to Gizmo Manager: on the **What would you like to do?** screen, choose **End Active Shift**.

What happens after closing depends on the settings. If **Log out of the manager after closing the shift** is turned on in [Gizmo Manager settings](./../../configure/others/manager.md), the operator is signed out. Otherwise, an operator with the **Mandatory** mode sees a screen with **Log out** and **Open new shift**, and an operator with the **Optional** mode is offered to start a new shift.

Closing a shift does not require a separate permission. Without the **View expected** permission, the operator does not see the expected amounts on the **Close the shift** page and enters the actual amounts without a hint -- give this permission to operators who should reconcile the register themselves.

If the **Open Shift** and **Close Shift** items are missing from the **Actions** menu, check the mode in the operator card (**Settings -> Operators and permissions -> Operators**, **Shift (required)** block): with **Disabled**, shifts are not used for the operator. If they need to open and close shifts, choose **Optional** or **Mandatory**.

## Step 7. Check shift totals

Shift totals are collected in the **Reports** section on the left panel:

- **Overview**, the **Operators** block -- one row per operator for the whole selected period: the operator's **Name**, **Shift hours** -- the total length of their shifts in the period (closed shifts only), hours, products, time products and bundles sold, **Voids**, **Pay Ins-Outs** and the **Total**;
- **Shifts Log** -- opening and closing of shifts. For a closed shift, it shows the **Expected** amount saved at closing, the **Counted** amount the operator entered and the **Difference** between them -- this is where a shortage or surplus shows up;
- **Z Log** -- totals by business day across all registers;
- **Financial** in the **All reports** list -- cash turnover with the **Operator** and **Register** filters, to analyze a specific shift or register.

Also, in the order log -- **POS -> Orders** -- each order shows the **Shift Number** it belongs to. For details, see [Orders](./../../usage/gizmo-manager/tochka-prodazh/zakazy/_index.md).

For details, see [Reports](./../../usage/gizmo-manager/otchety/_index.md) and [Financial report](./../../usage/gizmo-manager/otchety/finansovyy.md). For how to read reports and get them by email, see [Reports](./reports-guide.md).

## Result

- For each operator, it is set whether a shift is required.
- Operators have the permissions they need to work with the register.
- The totals of each shift are visible in reports: who worked, how much they sold and what was voided.
