---
title: Level card
order: 2
aliases:
  - path: usage/gizmo-manager/marketing/level-card
    moved: "2026-10-19T13:11:51Z"
---

The card holds the parameters of one ladder level. The card opens when you create a level with the <cmd text="Add level"/> button or edit an existing level. Its title is **Add level** or **Edit level**.

-  **Level badge** -- the level image shown in Gizmo Client. Upload your own image with <cmd text="Upload custom image"/> or paste it with <cmd text="Paste from clipboard"/> (or hover over the paste area and press Ctrl+V). An uploaded image can be replaced or removed.

-  **Level name** -- read only. The level name follows its target user group.

-  **Target user group** -- users who reach this level are automatically moved to this group. Required.

-  **Description (customer-facing)** -- the description of the level perks, available to users in Gizmo Client. Up to 500 characters.

The set of extra level parameters depends on the selected scoring mode.

## Points mode

-  **Points threshold** -- the number of points the user needs to reach this ladder level, 0 or more. Set 0 for the entry level.

## Requirements mode

-  **Required achievements** -- the list of achievements the user needs to reach this ladder level. To add a requirement, choose an achievement in the **Add achievement requirement** field, set the **Count** (how many times the achievement must be completed, at least 1) and click <cmd text="Add"/>. All requirements must be met within the qualification period.

   > [!NOTE]
   >
   > For the entry level in Requirements mode, no requirements are set.
