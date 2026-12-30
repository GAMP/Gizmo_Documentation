---
title: How to handle guest requests in the Action Center
order: 1.4
searchPhrases:
  - Action Center
  - Assistance request
  - Call an operator
  - Notifications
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
    <h2 class="gx-title">How to handle assistance requests and club events in the Action Center</h2>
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

During a shift, an operator has to react to many things at once: a guest calls for help, an order arrives from a gaming station, a PC drops off the network, a guest leaves without paying or returning a gamepad. In Gizmo Manager, all of this is collected in the **Action Center** -- a list of what is happening in the club and what is still waiting for an operator.

We will see how a guest calls an operator from Gizmo Client, which entries appear in the Action Center, how to handle them, and how to set up sounds so you do not miss anything.

## Step 1. Prepare assistance request types

A guest calls an operator by choosing a reason -- an **assistance request type**. The list of reasons is set up in **Settings -> Client -> Assistance Request Types**. On a new installation, it already has one type -- "I need assistance, please."

1. Open **Settings -> Client -> Assistance Request Types**.
2. Click <cmd text="Create assistance request type"/>, enter a **Title** -- for example, "Game won't start" or "Headset not working" -- and save.
3. Drag the types to set the order in which guests see them.

For details, see [Assistance request types](./../../configure/client/assistamce-request-types.md).

## Step 2. How a guest calls an operator

1. In Gizmo Client, the guest clicks the assistance icon in the top panel, next to the user menu.
2. In the **Select the reason for contact** list, they choose a reason -- this field is required.
3. If needed, they describe the problem in the **What can we help you with?** field -- up to 200 characters.
4. They click **Send**. The client shows "The request has been sent." and the **Cancel request** button.

A guest can have only one pending request: until the operator answers or the guest cancels the request, a new one cannot be sent. When the operator answers, the guest gets a notification in Gizmo Client: the request was accepted and the operator will come soon, or it was declined.

**IMAGE: the assistance request form in Gizmo Client with a reason and a note**

## Step 3. Open the Action Center

The Action Center opens with the icon in the top bar of Gizmo Manager, to the left of the notification bell. Pop-up notifications only report the server connection, the license and failed actions; the Action Center shows what is happening in the club and what is waiting for the operator.

-  The badge on the icon shows how many entries are waiting for an operator.
-  The icon pulses when there are entries you have not seen yet.

The panel has three tabs:

-  **Needs action** -- entries that wait for an operator: they stay in the list until someone deals with them or the situation resolves itself;
-  **Info** -- notices that need no action: they disappear on their own after 5 minutes;
-  **All** -- all entries, including the ones you have hidden.

Each row shows the station, the user, the details and how long ago it happened. Click a user's name to open their profile; click an order to open it among the active orders.

Buttons in the panel header:

-  **Mark everything as read** -- stops the icon from pulsing;
-  **Hide everything showing from my list** -- hides all entries of the current tab from your list. For a few seconds, **Undo** is offered;
-  **Detach** -- turns the panel into a separate window that you can move around the screen and keep open; **Dock** returns it to the top bar.

A single entry can be hidden with **Hide from my list**. Hiding affects only your list -- other operators still see the entry. Hidden entries are on the **All** tab, where they can be returned.

> [!NOTE]
>
> An operator sees entries of the branch they are signed in to. Entries for stations that do not belong to any branch are shown to all operators.

**IMAGE: the Action Center panel with Needs action, Info and All tabs**

## Step 4. Handle entries

| Entry | When it appears | Tab | What to do | When it closes |
| --- | --- | --- | --- | --- |
| **Assistance requested** | A guest sent a request from Gizmo Client | Needs action | <cmd text="Accept"/> or <cmd text="Decline"/>. The row shows the reason and the guest's note | When the operator answers, or when the guest cancels the request |
| **Order received** | A guest placed an order from Gizmo Client or the web. Orders created by an operator at the POS do not appear | Needs action | <cmd text="Accept"/> or <cmd text="Cancel"/>, or open the order | When the order is no longer on hold: accepted, cancelled or completed |
| **Host disconnected** | A station lost connection while a user session was running on it | Needs action | Wait for the station to come back, or click <cmd text="Logout"/> to end the session | When the station reconnects or the session ends |
| **Session ended** | A user's session ended, and they owe nothing and hold no equipment | Info | Nothing, the row shows how long the session lasted | After 5 minutes |
| **Session ended with debt**, **Session ended with assets out**, **Session ended with debt and assets out** | A user left with unpaid invoices or with equipment still out | Needs action | <cmd text="Close balance"/> -- opens the close balance dialog; <cmd text="Return assets"/> -- checks in everything the user holds | When the user has paid and returned everything, or when they log in again |
| **Host security off** | Security was turned off on a station while a user session was running | Info | <cmd text="Security enable"/> turns security back on | When security is on again, or after 5 minutes |
| **Customer logged in** | A user session started | Info | Nothing. If another operator logged the user in, the row shows who | After 5 minutes |

Some details:

-  Assistance requests are answered only in the Action Center: Gizmo Manager does not have a separate list of pending requests.
-  An operator does not see entries about their own actions: when you log a user in or turn off security on a station yourself, the entry is shown only to your colleagues.
-  If **Auto invoice** and **Auto pay from deposits** are on for the user type in [Invoices](./../../configure/finance/invoices.md), the debt is judged at logout with the deposit taken into account: when the deposit covers the session, the entry is a plain **Session ended**, and the debt sound is not played. If the deposit is not enough, or the user has older unpaid invoices or equipment still out, the debt entry appears right away. Without automatic payment from the deposit, the deposit is not taken into account.
-  <cmd text="Close balance"/> works the same way as on the map: if the user still holds equipment, Gizmo warns that it will be checked in. For more about equipment, see [How to check out equipment to a guest](./assets.md).

> [!NOTE]
>
> The Action Center list is kept by the server in memory. After a server restart, it starts empty, and entries appear again as new events happen.

## Step 5. Set up sounds

So that operators do not miss a request while away from the screen, set up sounds in **Settings -> Other -> Action Center**. Each event has its own sound, and all sounds are on by default:

-  **Logout** -- a session ended and the user owes nothing;
-  **Logout with outstanding balance** -- a session ended with a debt or with equipment still out;
-  **Console session ended** -- a session ended on an [endpoint](./../../usage/gizmo-manager/stations/terminals/_index.md), such as a console;
-  **Order received**, **Assistance requested**, **Host security disabled**, **Host disconnected**, **User logged in**.

For each event, you can turn the sound off, upload your own file -- WAV, MP3 or OGG up to 2 MB -- play it with **Test**, or return the default sound with **Clear**. For details, see [Action Center](./../../configure/others/action-center.md).

## Result

- Guests call an operator from Gizmo Client by choosing a reason and, if needed, describing the problem.
- Requests, orders, dropped stations, debts and unreturned equipment are collected in the Action Center and wait there until someone deals with them.
- Operators accept or decline requests, accept orders, close balances and take equipment back right from the Action Center, and the sounds tell them when something new arrives.

## Common problems

**The guest does not see the assistance icon in Gizmo Client.** The guest must be logged in -- the icon appears after login.

**The guest cannot send a request.** The reason is required. Check that at least one type exists in **Settings -> Client -> Assistance Request Types**. If the guest already has a pending request, they must wait for an answer or cancel it.

**The operator does not see an entry that a colleague sees.** Check which branch the operator is signed in to: entries are shown to operators of the station's branch. Also check the **All** tab -- the entry may have been hidden.

**An entry about my own action does not appear.** This is expected: entries about logins and turning off security that you did yourself are shown only to other operators.

For more about the bell notifications, see [Notifications](./../../usage/gizmo-manager/interface/notifications.md).
