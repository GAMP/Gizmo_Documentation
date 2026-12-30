---
title: How to check out equipment to a guest
order: 1.6
searchPhrases:
  - Assets
  - Check out assets
  - Check in assets
  - Gamepads
  - Headsets
  - Assets Log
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
    <h2 class="gx-title">How to check out equipment to a guest and take it back</h2>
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

A club hands out gamepads, headsets, steering wheels and other equipment to guests -- and needs to know who has what and get everything back before the guest leaves. In Gizmo, this is done with **assets**: every unit is registered in the inventory, checked out to a specific user and checked back in when it is returned. Gizmo does not control the equipment itself, it only keeps track of who holds it.

We will register the equipment, check it out to a guest, take it back, and see how unreturned equipment affects closing the balance and releasing the guest.

## Step 1. Register the equipment

Equipment is grouped by **asset type** -- for example, "Gamepad" or "Headset". Each type holds individual units that you check out to guests.

1. Open **Hosts -> Assets** in the left panel and click <cmd text="Create asset type"/>.
2. Enter a **Name** -- operators will see it in lists -- and, if needed, a **Description**.
3. Click <cmd text="Add"/> once for each physical unit. Each unit gets a row:
   - **Branch** -- the branch the unit belongs to;
   - **Number** -- the unit number, filled in automatically with the next free number;
   - **Tag** -- a label to tell units apart, for example a sticker number;
   - **Serial number** -- the manufacturer's serial number;
   - **RFID** -- the ID of an RFID tag, if units are tagged; it can be read with a card reader.
4. Save the changes.

The **Quantity** column in the asset type list shows how many units of each type are registered. For the tab description, see [Assets](./../../usage/gizmo-manager/stations/tipy-oborudovaniya.md).

> [!TIP]
>
> Fill in **Tag** -- the check out dialog shows a unit as "type, number, tag", and it is easier for the operator to find the right gamepad by the number on its sticker.

## Step 2. Check equipment out to a guest

Equipment is checked out to a user account, not to a station. The guest must be logged in on a station, or you can find them in the user list.

**From the map**

1. In the <cmd text="Map"/> section, select **one** station where the guest is logged in.
2. In the command menu, open the **Assets** group and choose **Check out**. If several users are logged in on the station, choose the one you are checking out to.
3. The **Check out assets** dialog opens. It lists only the units that are not checked out to anyone right now, grouped by type. Use the search field to filter by name.
4. Select the units -- one by one or the whole type with the group checkbox. The counter at the top shows how many units are selected.
5. Click <cmd text="Check out"/>.

**From the user list or profile**

-  In **Users**, select one user and choose **Assets -> Check out** in the command menu.
-  In the user profile, open the **Assets** tab and click <cmd text="Check out asset"/>.

A unit can be checked out to only one user at a time. If another operator has already checked it out, Gizmo returns an error -- reopen the dialog to see the current list.

**IMAGE: Check out assets dialog with units grouped by type**

## Step 3. See who holds equipment

-  On the map, a station whose user holds equipment gets an assets icon, and a reserved guest shows **Assets out: N**.
-  In the user profile, the **Assets** tab shows the number of checked out units on the tab label. The **Checked out** filter lists what the user holds now, **Checked in** -- what they have returned. The table shows the type, number and tag of the unit, who checked it out and in, and when.

## Step 4. Take the equipment back

1. On the map, select the guest's station and choose **Assets -> Check in**. Or, in **Users**, select the user and choose **Assets -> Check in**. Either way, the user profile opens on the **Assets** tab.
2. Make sure the **Checked out** filter is selected.
3. Select the returned units and click <cmd text="Check in"/>.

The unit moves to **Checked in** and becomes available for checkout again. The operator who checked it in is recorded.

## Step 5. Closing the balance with equipment still out

If a user still holds equipment when you close their balance with the **Close balance** command on the map or in the user list, Gizmo first shows a warning: "Specified user has checked out assets and will be checked in." If the user is still logged in, the same warning says they will be logged out.

-  Click <cmd text="Yes"/> -- Gizmo checks in **all** units the user holds, logs them out and opens the **Close balance** dialog.
-  Click <cmd text="Cancel"/> -- nothing changes.

> [!WARNING]
>
> Closing the balance checks the equipment in automatically, whether it is physically back or not. Collect the equipment from the guest before you confirm.

Closing the balance from **POS -> Unpaid Invoices** only shows invoices: it does not check equipment in and does not log the user out. For the dialog, see [Unpaid invoices](./../../usage/gizmo-manager/tochka-prodazh/unpaid-invoices.md).

## Step 6. Releasing a guest

A guest account holding equipment is not released:

-  when a guest's session ends and Gizmo invoices it automatically, the guest account is released only if the guest owes nothing, is not in the queue and holds no equipment;
-  otherwise the guest stays reserved on the station until an operator settles everything.

To release such a guest, choose **Close balance** on the map (step 5) and leave the **Release guest** checkbox on. The equipment is checked in automatically. Checking the equipment in (step 4) is not enough for this.

If a session ended while equipment was still out, the [Action Center](./action-center.md) shows the entry **Session ended with assets out** (or **Session ended with debt and assets out**) with the <cmd text="Return assets"/> button. It asks "Check N asset(s) back in for this customer?" and checks in everything the user holds. The entry closes on its own once the user owes nothing and has returned everything, or when they log in again.

## Step 7. Check the Assets Log

The history of checkouts is in **Reports -> All reports -> Assets Log**. Each row is one checkout: the asset type, number and name, the customer, the checkout time and operator, the check-in time and operator, and **Lease Duration** -- how long the unit was out. A unit that has not been returned has an empty check-in time.

Filters: **Asset Type**, **Asset**, **Check Out Operator**, **Check In Operator** and **User**. For example, filter by **Asset** to find who had a broken headset last. For guest accounts, the log shows just "Guest".

For more about reports, see [Reports](./../../usage/gizmo-manager/otchety/_index.md).

## Result

- Equipment is registered as units of asset types.
- Operators check equipment out to a guest and check it in from the map, the user list or the user profile.
- Equipment still out is checked in by the **Close balance** command, and a guest holding equipment is not released automatically.
- The Assets Log shows who had each unit and for how long.

## Common problems

**The Check out or Check in command is unavailable on the map.** Select exactly one station, and make sure a user is logged in on it. Without a logged in user, open the user in **Users** instead.

**The unit is not in the check out dialog.** It is checked out to another user. Find who holds it in the Assets Log with the **Asset** filter and check it in. Choose the period when it was checked out. If the log says **Guest**, look for the station with the assets icon on the map. The log requires the **Reports -> Access** permission, which is not part of the **Cashier** set.

**The guest stays reserved on the station after the session.** Check the **Assets** tab of the guest's profile: while at least one unit is checked out, the guest is not released. Also check that the guest owes nothing and is not in the queue. If everything is returned and paid, choose **Close balance** on the map and leave the **Release guest** checkbox on.
