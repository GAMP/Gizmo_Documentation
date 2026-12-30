---
title: Time packages
order: 2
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
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5"/><line x1="12" y1="13" x2="12" y2="21"/></svg>
      In this guide you will learn
    </p>
    <h2 class="gx-title">How to create a time product</h2>
    <div class="gx-meta">
      <span>15–20 minutes</span>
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

Time products bring the club more than ordinary hourly billing -- the guest sees a good deal and buys it, even if they originally planned to stay for less time. The time product card has many fields, but below is only what you really need to get started.

## Step 1. Fill in the time product details

1. Go to <cmd text="Settings"/> -> <cmd text="Financial" /> -> <cmd text="Time offers"/> -> <cmd text="Create time offer"/>.
2. In the **Time offer details** block, specify:

   - **Name** -- choose one format for all time products, for example "\[zone\] + duration": Standard 3 hours, VIP 5 hours.
   - **Product group** -- the category the time product belongs to (set up in <cmd text="Shop"/> -> <cmd text="Product Groups"/>).
   - **Quantity** and **Format** -- the amount of time the time product gives and its unit (for example, 3 and hours). If needed, add a description.

## Step 2. Set up the availability of the time product

A new time product is available everywhere at once: **Available for reservation** is on, all host groups are added with the **Order** switch on, all user groups are added and **Non-customer** is on. Remove what you don't need.

In the **Availability** block:

- **Available for reservation** -- whether a PC reservation can be paid with this time product. For a reservation, Gizmo picks the cheapest set of such time products for its whole length: for example, one 4-hour time product instead of sixteen 15-minute ones if it costs less. Time products that require points are not offered for reservations.
- **Show in client Shell** -- whether the time product appears in the shop on the client PCs.
- In the **By host group** table, keep only the branches and host groups where the time product should actually be sold and used, and delete the other rows -- for example, do not leave the Standard 3 hours time product in the VIP zone, or guests will buy it cheaper and use it in the more expensive zone. The **Order** switch next to a host group lets guests buy the time product right in the client shell of that group.
- In the **By user group** block, **Non-customer** allows selling the time product to one-time (guest) accounts, and the table lists the user groups that can buy it. These settings restrict the purchase, not the use of a time product already bought. Usually it is easier to keep all groups, unless you have a reason to restrict sales.

> [!NOTE]
> 
> A user group is a category of customers with its own prices, discounts and access. For example, you can create "Registered" for regular customers, "Guests" for one-time accounts, "VIP" for premium customers with a 10% discount and "Staff" for employees with a 100% discount and no system restrictions.

**IMAGE: the Availability block of the time product card with the host group table, the Order switches, the Non-customer option and the user group table**

## Step 3. Check the branches

The **Availability by branch** block is a similar setting, but at the level of a whole branch: the time product is sold only in the branches where it is turned on. In a new time product all branches are turned on -- turn off the branches where it should not be sold.

## Step 4. Restrict the time product by date and time if needed

Two blocks restrict the time product by date and time:

- **Use range** -- when a purchased time product can be used.
- **Purchase range** -- when the time product can be bought.

Each block has two fields:

- **Date range** -- specific dates (start date -- end date). Useful for promotional time products with a limited period.
- **Time range** -- periods within the week: for each period you set the start day and time and the end day and time. If it is off, there are no restrictions.

## Step 5. Set the lifetime of the time product

In the **Package lifetime** block, you set the conditions under which the time product expires. This motivates the guest to use up the time product instead of putting it off. The block has three independent switches, and you can turn on several of them at once:

- **Expire after** -- the time product expires after the set period.
- **Expire at day time** -- the time product expires the next time the set time of day comes.
- **Expire at logout** -- a time product that has been started expires after the guest logs out: right away or after the time set in **After minutes** in [Invoices](./../../../configure/finance/invoices.md#auto-invoicing). A time product that was bought but not used yet does not expire at logout.

In **Expires as of**, choose when the countdown for **Expire after** and **Expire at day time** starts:

- **From purchase** -- the countdown starts right after payment.
- **From use** -- the countdown starts when the guest starts using the time product.

The most common option is for the time product to expire after its own number of hours from the start of use. For example, for a 5-hour time product: **Expire after** -- 5, format -- hours, **Expires as of** -- **From use**.

**IMAGE: the Package lifetime block with Expire after set to 5 hours and Expires as of set to From use**

## Step 6. Set the price of the time product

In the **Pricing** block, enter the price of the time product in money and, if needed, in points. If guests can pay either with money or with points, switch **Option** from **And** to **Or**.

> [!IMPORTANT]
> 
> Points are part of the loyalty program: you award customers points for purchases, and they spend them on products and time products at the price you set.

## Step 7. Set up loyalty points rewards

If you already have a loyalty program, remember to set up the points reward in the **Award** block for every new time product -- otherwise some time products will earn points and others will not, and guests will quickly notice. For more details, see [Loyalty points for customers](./../../loyalty/loyalty-program.md).

## Result

- The time product is sold only in the selected branches, host groups and user groups, and, when the settings are on, in the client shell shop as well.
- The guest pays for the time product with money and/or points, and the time product expires according to the lifetime conditions you set.
- If the club runs a loyalty program, buying the time product earns points -- the same way as the other time products.
