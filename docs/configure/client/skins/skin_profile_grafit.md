---
title: Grafit skin
order: 2
aliases:
  - { path: configure/client/skins/tema-oformleniya-grafit, moved: "2026-11-05T08:36:04Z" }
---

# The Grafit shell

Grafit is a new client shell for Gizmo V3. We have always believed a shell should be more than a window you pass through on the way to a game — it should be part of the **club's atmosphere**. So we **rebuilt the shell from the ground up** around what esports arenas actually need.

The article has two parts:

**Shell overview** — what your guests will see and how each section works.

**Look and feel** — how to make the shell truly yours by changing the accent colour and more.

---

## Part 1. Shell overview

### 1.1 Sign-in

![Sign-in screen](./01-sign-in.jpg)

Guests sign in whichever way suits them: with a username, a phone number or a QR code. The password comes as a second step — the shell greets the guest by name, and if someone else has sat down at the PC, it is easy to switch.

### 1.2 Sign-up

![Sign-up](./02-sign-up.jpg)

New guests can sign up on their own, right at the PC, so your staff don't have to step away. They accept the club rules, verify their account in the way you have chosen, and pick a nickname and a password.
As they fill in the fields, their player card comes together beside the form. A small touch, but sign-up stops feeling like a boring form.

### 1.3 Home

![Home](./03-home.jpg)

Home is the club's shop window. Popular games are shown large on the left; everything to do with sales is on the right, including the balance, points and time packages that guests can buy right here. Along the bottom are the most-played apps and the guest's progress in the loyalty program.

### 1.4 Bar

![The bar on Home](./04-bar.jpg)

The bar lives right on Home, in a tab next to the time packages. Guests see drinks and food with photos and prices and add them to the cart with a single tap — the order is literally two taps away.

### 1.5 Library

![Library](./05-library.jpg)

All of the club's games and apps in one place, with large covers. Category filters help guests find what they want quickly.

### 1.6 Checkout

![Checkout](./06-checkout.jpg)

Guests pay the way that suits them: from their balance, with points, or at the front desk. If the balance falls short, the rest can be paid another way, and the shell shows right away how much is needed.

### 1.7 Notifications

![Notifications](./07-notifications.jpg)

### 1.8 Profile and progress

![Profile](./08-profile.jpg)

In their profile, guests have everything about themselves at hand: balance, points, time left and purchase history.

![Progress](./09-progress.jpg)

On the Progress tab, guests see their level, challenges and achievements. It is a good reason to come back to your club again and again.

---

## Part 2. Look and feel

The look of the shell is set up in Gizmo Manager, in a skin profile.

### 2.1 Skin profile

A profile is a set of appearance settings for a host group. You can make different profiles for different groups — for example, one colour for the VIP room and another for the main hall.

1. Open **Settings → Client → Skins → Default skin** and choose Grafit.
2. Create a skin profile — or open an existing one.
3. Set what you need (see section 2.2). In a new profile, **User login**, **Home page** and **Shop page** are off — turn them on, otherwise guests will not see the login form, the home page and the shop. Save the profile.
4. Open **Hosts → Host Groups**, choose a group and set this profile in the **Skin profile** field. Also make sure **Skin** is set to Grafit.
5. Save the changes and restart Gizmo Client on the PCs.

Every field of the profile is described in the article [Skin profile card](./skin-profile.md).

### 2.2 Colour

![8 colours](./10-colours.jpg)

Grafit comes with 8 ready-made colours; blue is the default. Changing the colour repaints the whole shell at once, including buttons, accents and the background — so everything stays in harmony.

In the profile card, find the **Other** block and paste this line into the **Custom CSS** field:

```css
:root { --giz-palette: purple; }
```

Instead of `purple`, you can use any of these:

<table header="row">
<colgroup><col width="286"/><col width="500"/></colgroup>
<tr>
<td>

Value

</td>
<td>

Colour

</td>
</tr>
<tr>
<td>

`blue`

</td>
<td>

blue (default)

</td>
</tr>
<tr>
<td>

`purple`

</td>
<td>

purple

</td>
</tr>
<tr>
<td>

`red`

</td>
<td>

red

</td>
</tr>
<tr>
<td>

`orange`

</td>
<td>

orange

</td>
</tr>
<tr>
<td>

`amber`

</td>
<td>

amber

</td>
</tr>
<tr>
<td>

`green`

</td>
<td>

green

</td>
</tr>
<tr>
<td>

`teal`

</td>
<td>

teal

</td>
</tr>
<tr>
<td>

`pink`

</td>
<td>

pink

</td>
</tr>
</table>

Want the exact colour of your club's logo? Enter its code — the shell will work out all the shades it needs on its own:

```css
:root { --giz-palette: #e11d48; }
```

Save the profile and restart Gizmo Client on the PCs.

### 2.3 Other settings

The **Custom CSS** field accepts other Grafit variables too. You can put several of them in one line:

```css
:root { --giz-palette: #e11d48; --giz-motion: on; }
```

- `--giz-motion` -- `off` (default) or `on`. A slow moving gradient behind the sign-in screen and the shell. It is shown only if the profile has no background of its own.
- `--giz-login-wallpaper` -- `idle` (default) or `always`. With `idle`, the sign-in screen background is shown while the PC is free; with `always`, it also stays behind the sign-in form, under a light shade.
- `--giz-login-surface` -- `glass` (default) or `solid`. With `solid`, the fields and buttons of the sign-in screen are opaque, so text or a logo on your background does not show through them.
- `--giz-season: newyear` -- the New Year mode (snow, frost, a garland). See [Grafit Winter Theme](../../../tutorials/client-shell/grafit-winter-theme.md).
- `--giz-points-display: none` -- hides points from the whole interface, for clubs that do not use them.
- `--giz-host-number-top`, `--giz-host-number-right`, `--giz-host-number-bottom`, `--giz-host-number-left` -- the position of the host number on the sign-in screen (a length or `auto`). Defaults: top `2.4rem`, right `3.2rem`.
- `--giz-host-number-transform` -- a CSS transform for the host number, for example `translateX(-50%)` together with `--giz-host-number-left: 50%` to centre it.
- `--giz-host-number-align` -- text alignment of the host number: `left`, `center` or `right`.
- `--giz-host-number-shift` -- extra space to the right of the number when it is anchored on the right.

Example: the host number at the top centre of the sign-in screen.

```css
:root {
    --giz-host-number-left: 50%;
    --giz-host-number-right: auto;
    --giz-host-number-transform: translateX(-50%);
    --giz-host-number-align: center;
}
```

Done — the shell now fits the style of your arena even better!
