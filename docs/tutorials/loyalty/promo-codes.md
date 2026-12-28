---
title: Promo codes
order: 5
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
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>
      In this guide you will learn
    </p>
    <h2 class="gx-title">How promo codes work and what to prepare before launching a promotion</h2>
    <div class="gx-meta">
      <span>5 minutes</span>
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

A permanent discount suits those who already come to you regularly. But if you want to treat a guest once -- hand out flyers at the opening of a new branch or give a discount to your social media followers -- a promo code is more convenient: the guest enters it once and gets their offer.

In Gizmo, promo codes are created as part of promotions -- promotional campaigns on the **Marketing -> Promotions** tab. A promo code activates a discount or a whole discount group for the user within the promotion limits. The customer can activate a promo code with the admin or on their own -- in Gizmo Client, in the **Discount code** field of the cart, with the **Apply** button.

All fields of the promotion card are described in [Promotions](./../../usage/gizmo-manager/marketing/promotions.md).

## Step 1. Prepare a discount or a discount group

A promo code does not set the size of the discount by itself -- it activates an existing discount or discount group. So first create what the guest will get with the promo code: for example, a 20% discount on time products. How to do this is described in [Discounts and promotions](./discounts-and-promotions.md), steps 1–4.

## Step 2. Create a promotion with a promo code

1. Open <cmd text="Marketing" /> -> **Promotions** and click <cmd text="Create promotion" />.
2. In the **General** block, enter the **Name** and, in the **Discount** field, choose **Specific discount** or **Specific discount group** and select what you prepared in step 1.
3. In the **Promocode** block, choose the **Code type**:
   - **Public** -- one code for everyone (for example, `OPENING`): enter it in the **Promocode** field;
   - **Restricted** -- a batch of unique codes, for example for flyers: set the **Quantity**, **Prefix**, **Length** and **Characters**.
4. In **Availability by branch**, turn on the branches where the code works.
5. If needed, set **Limits** (**Total**, **Per User**, **Daily**, **Weekly**) and the **Activation range** -- dates, days of the week and hours.
6. Save the promotion. For a restricted promotion, download the generated codes with <cmd text="Export promocodes" />.

> [!WARNING]
>
> In a new promotion, all branches are off. Until you turn on at least one branch, the promo code is not accepted.

> [!NOTE]
>
> After saving, the name, discount and code settings can't be changed -- only the branches, limits and activation range.

## Step 3. Apply the promo code at the sale

If the guest gives a promo code at the front desk:

1. Open **POS -> Sales**, select the guest and add the items to the cart.
2. Enter the code in the **Enter a promocode** field under the cart and click **Apply promocode**.
3. Check the **Discount** line in the cart totals and click **Payment**.

## Result

The guest enters the promo code with the admin or in the client shell and gets the discount or discount group linked to the promotion. How many times the code can be used depends on the promotion limits.
