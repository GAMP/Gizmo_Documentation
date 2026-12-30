---
title: How to enable postpay
order: 2.5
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
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
      In this guide you will learn
    </p>
    <h2 class="gx-title">How to let guests play on credit and settle their debt</h2>
    <div class="gx-meta">
      <span>10–15 minutes</span>
      <span class="gx-meta-sep">/</span>
      <span class="gx-meta-level medium">Medium difficulty</span>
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

A regular guest comes for the whole evening and wants to pay once -- at the end, instead of topping up the deposit before every match. For such guests, the club can open credit for playing and allow operators to sell on credit, and the guest settles the debt later.

In Gizmo, credit is set up for a user group, in the **Credit** block of its card: members of the group can be allowed to play on credit -- without a limit or up to a set amount. Sales on credit do not depend on the group's credit: they are allowed by the operator's **Pay later** permission (step 4). The debt is shown in the customer's **Balance**: a negative value means a debt. In the overview of loyalty tools, this feature is called a "credit line" -- it is opened for privileged users.

Credit for playing is **allowed** at the group level: without it, a guest cannot play on credit. Time credit is then **turned on** for a specific guest either automatically (the **Time credit active by default** switch in the group's **Credit** window) or by the operator with the **Allow time credit** command -- see step 4.

## Step 1. Set aside a group for postpay guests

Credit is allowed not for an individual guest but for a whole user group. So create a separate group -- for example, "Postpay" or "VIP" -- and move into it the guests the club is ready to let play on credit. The other groups stay without credit.

How to create a group and move a customer into it is described in [User groups](./user-groups.md) and [Customer accounts](./user-accounts-guide.md).

## Step 2. Turn on credit in the group

1. Open **Users -> User Groups** and open the group card by double-clicking its row.
2. Find the **Credit** block in the right column -- without credit, it says "No credit". Click the pencil icon -- the **Credit** window opens.
3. Set two independent switches:
   - **Allow sales credit** -- credit for purchases. It does not limit sales made with the **Pay later** method, see step 4;
   - **Allow time credit** -- whether a member can use a host on credit, that is, play now and pay for the time later.
4. Choose a value for each. For time credit: **No credit** -- the member cannot play on credit; **Unlimited** -- no limit; **Limited** -- the member can play on credit up to a set amount. For sales credit, **Limited** means that unpaid purchases reduce the time available to the guest.
5. If at least one switch is set to **Limited**, enter the amount in the **Limited credit total** field. It is one amount for both kinds of credit.
6. If time credit is allowed (**Unlimited** or **Limited**), the **Time credit active by default** switch appears. Turn it on so that time credit is active for group members right away; otherwise the operator turns it on for each guest separately (see step 4).
7. Click **Save**.

## Step 3. Check the time payment sources

In the same group card, in the **Billing** block, the **Allowed Time Sources** table sets how group members pay for time at a host:

- **Time offer** -- time is taken from purchased time offers;
- **Deposits** -- money is taken from the deposit.

Time credit requires the **Deposits** source to be on. If it is off, time is not paid from the deposit and the guest cannot play on credit: when the purchased time offers run out, the session ends even if credit is allowed. If both sources are off, group members have nothing to pay for time with.

All card fields are described in the [User group card](./../../usage/gizmo-manager/users/user-groups/user-group-card.md) article.

## Step 4. Give operators the credit permissions

1. Open **Settings -> Operators and permissions -> Permissions** and open the permission set assigned to the operators.
2. In the **Sales** category, check the permissions:
   - **Allow time credit** -- the **Allow time credit** / **Disallow time credit** commands for a user;
   - **Pay later** -- access to the **Pay later** payment method (deferred payment). With this permission, the operator can sell on credit to any guest, without a limit on the amount. Decide whether operators should keep it: this depends on how the club works.
3. Save the permission set.

For more details, see the [Permission card](./../../configure/operators-and-permissions/permissions/permission-card.md) article.

**A sale with deferred payment**

You can sell a product or a time product to a guest without taking the money right away:

1. Open **POS -> Sales**, select the guest and add the items to the cart.
2. Click **Payment** and choose the **Pay later** method.
3. Click **Pay**.

The **Pay later** method does not take any money: the invoice stays unpaid, and the "Payment was successful" message only confirms that the operation was recorded. Unpaid amounts are shown in **POS -> Payment log**, in the **Pay later** summary, the list of debtors is on the **POS -> Unpaid Invoices** tab (see [Unpaid Invoices](./../../usage/gizmo-manager/tochka-prodazh/unpaid-invoices.md)), and the invoices are in **Reports -> All reports -> Invoices Log**.

**Time credit for a specific guest**

If time credit is allowed in the guest's group, the operator can turn it on or off for that guest with the **Allow time credit** / **Disallow time credit** commands. A command is valid until the guest logs out, then the group setting applies again. To make credit work all the time, turn on **Time credit active by default** in the group (step 2). The commands are available:

- in **Users** -> the guest's row -> **Other actions**;
- in the user profile, in the **Actions** menu;
- on the **Map** -> the guest's host -> **POS** -> **Other actions**. If several guests are logged in on one host and credit is not on for all of them, **Toggle time credit** appears there too.

The commands require the **Allow time credit** permission and are shown only if the guest's group allows time credit. To give postpay to a guest from a group without credit, move them to a group with credit -- see step 1.

## Step 5. Set up invoicing

Open **Settings -> Financial -> Invoices**.

- **Withhold deposits for unpaid session time** -- when on, the part of the deposit that equals the cost of the unpaid time of the current session is blocked: it cannot be spent at the register or withdrawn from the deposit. This way the money to pay for the time is sure to stay on the guest's deposit. This option is on by default.
- In the **Auto Invoicing** table, set up the **Members** row (or **Guests**, if you work with guest accounts). The table has only these two rows and is not tied to user groups: the settings apply to all members or all guests.
  - **Auto invoice** -- the invoice is issued automatically when the session ends;
  - **After minutes** -- how many minutes after the session ends the invoice is issued;
  - **Auto pay from deposits** -- the issued invoice is paid automatically from the deposit.

  In a new database **Auto invoice** and **Auto pay from deposits** are on for both rows.

All parameters are described in the [Invoices](./../../configure/finance/invoices.md) article.

## Step 6. Close the guest's debt

- The debt is shown in the **Balance** column on the **Users** tab: a negative value means a debt. The amount on the deposit is shown separately, in the **Deposits** column.
- The list of all debtors is on the **POS -> Unpaid Invoices** tab. From there you can pay the debt of one user or several users at once.
- When the guest leaves, select their gaming station on the **Map** and click **POS -> Other actions -> Close balance** (in the **Users** list, the same command is under **Other actions**, `CTRL+B`). If the guest is still signed in or has checked-out assets, a warning appears first: click **Yes** to sign the guest out and check the assets in.
- The **Close balance** window issues the invoice for the current session and shows the guest's unpaid and partially paid invoices. Select the invoices to pay and click **Payment** -- the standard payment window opens, where the method is chosen: cash, card, deposit and so on. For a guest account, the window also has the **Release guest** checkbox.
- If **Auto invoice** and **Auto pay from deposits** are on for the customer type (Step 5), the session invoice is paid from the deposit as soon as the balance is closed: in full if the deposit covers it, otherwise partially, and only the rest is left to pay. A session paid in full is listed without a checkbox, and if nothing is left to pay, **Accept** closes the window (and releases the guest, if **Release guest** is ticked).

## Result

- Members of a group with credit can play on credit -- without a limit or up to a set amount.
- Operators with the **Pay later** permission can sell on credit.
- The debt is shown as a negative **Balance** of the customer.
- When the balance is closed, the guest's invoices are shown for payment, and with the options turned on in **Settings -> Financial -> Invoices**, unpaid time can be taken from the deposit automatically.

If a customer's session ends unexpectedly with a debt, check the same settings: the credit in the group, the options in the **Invoices** section and the time payment sources in the **Billing** block. An overview of loyalty tools, including the credit line, is in the [Loyalty program](./../loyalty/_index.md) section.

How a deposit differs from a balance and what **Close balance** does is described in the [Time, deposit and balance -- FAQ](./../../articles/billing-faq.md) article.
