---
title: Ladder settings
order: 1
---

**IMAGE: Ladder tab with the general settings, level badges and the achievements block**

This page describes the ladder settings on the **Ladder** tab: the general parameters, the levels and the achievements that earn points.

## General settings

- **Ladder system** (**Active**/**Inactive**) -- the switch that turns the ladder on and off. If the system is inactive, users' ladder levels are not calculated: achievement progress and point balances are kept, and users keep their current levels. Turning the system on or off asks for confirmation.
- **Scoring mode** (**Points**/**Requirements**) -- the modes are described on the main [Ladder](./_index.md) page. The current mode is marked **Active**. If you select the other mode, you configure it without affecting the current one, and a button to activate it appears: <cmd text="Activate points mode" /> or <cmd text="Activate requirements mode" />. The button is available only when the configuration of the mode has no issues; otherwise the list of issues to resolve is shown. Activation asks for confirmation. The new rules apply immediately, but a user's level goes up at their next activity and can go down only at the end of the season. If **Promote on season end only** is on, the promotion also happens at the end of the season.

  Typical issues that block activation:
  - fewer than two levels;
  - the same target user group is used by several levels;
  - several levels have the same points threshold (Points mode);
  - a level other than the entry level has no achievement requirements (Requirements mode);
  - the range of an achievement is longer than the qualification period.
- **Qualification period** -- the period over which the user's achievements are counted. The available values:
  - **Week**.
  - **Month**.
  - **Quarter**.
  - **Year**.
- **Promote on season end only** (on/off) -- off by default: the user's ladder level goes up as soon as the user qualifies, and demotion still waits for the end of the season. If you turn this parameter on, all level changes happen at the end of the season: the benefits in the current period depend on the achievements of the previous period.

  > [!IMPORTANT]
  >
  > **Example 1.**
  >
  > Qualification period -- year.\
  > Promote on season end only -- **off**.
  >
  > The user got an achievement in 2025, and their level went up right away, in 2025. The results of 2025 also determine the level the user starts 2026 with. Promotions within 2026 are based only on the achievements of 2026.
  >
  > \
  > **Example 2.**
  >
  > Qualification period -- year.\
  > Promote on season end only -- **on**.
  >
  > The user got an achievement in 2025. In 2025 this achievement is not counted in the user's ladder level calculation, but it is counted in the user's ladder level for 2026.

## Levels

To create a level, click <cmd text="Add level" />. The [Level card](./level-card/_index.md) opens.

Created levels are shown on the page as badges. A badge shows the level number, the level name and the level's user group -- the group users move to when they reach this level. The buttons to edit and delete the level are in the **"…"** menu on the right side of the badge.

The set of extra level elements depends on the selected counting mode.

### Points mode

- **Points threshold** -- the number of points the user needs to reach this ladder level.

### Requirements mode

- **Requirements to earn this level** -- the list of achievements the user needs to reach this ladder level.

In this mode you change the order of levels by dragging a level by the handle to the left of its number (**Drag to reorder**). In Points mode the order of levels is set by their thresholds.

## Achievements

The **Achievements in this ladder** block is shown only in Points mode.

The block has:

- The **Show active only** filter.
- The **Add achievements** field to find achievements and add them to the list.
- The list of added achievements. A list row shows the achievement name, signal, range and status (hidden, inactive), and the number of points awarded for each completion of this achievement -- you can edit it. The **"…"** menu on the right side of the row has the <cmd text="View achievement" /> and <cmd text="Delete from ladder" /> items.
