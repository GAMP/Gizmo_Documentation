---
title: Challenge card
order: 1
---

> [!WARNING]
>
> A challenge is a contract (an offer) made to the user. If the user completed a challenge before you started editing it, it stays completed for the user after the edit, whatever the new conditions are.

The card opens on the **Challenges** tab: for a new challenge, with the <cmd text="Add challenge"/> button; for an existing one, double-click the challenge row or select <cmd text="Edit"/> in the **"…"** menu of the challenge row.

-  **Enabled** -- the challenge status (enabled/disabled).

-  **Challenge name** -- required, up to 45 characters.

-  **Hide from customers** -- whether the challenge is visible to customers.

-  **Window type** -- the time range in which the challenge is valid:

   -  **Evergreen** -- the challenge has no end date and stays available until it is disabled.

   -  **Windowed** -- you set the fields:

      -  **Start** -- the date the challenge starts.

      -  **End** -- the date the challenge ends.

-  **Requirements** -- the list of achievements and how many of each are needed to complete the challenge. At least one achievement is required. To add required achievements, select available [achievements](./../achievements/_index.md) in the **Required achievements** list, set the **Required count** and click <cmd text="Add"/>. To remove an added achievement, click the cross icon on its badge.

-  **Completions & limits** -- the block of limits:

   -  **Max completions per customer** -- the maximum number of times each customer can complete this challenge. The default is 1.

   -  **Maximum total completions** -- the maximum number of times all customers together can complete this challenge. Leave it empty for no limit.

-  **Rewards** -- the rewards the customer gets for each completion of the challenge. At least one reward is required. Points can be granted automatically; time and products are handed over by the operator. You can add several reward types at once and any number of rewards.

   To add a reward, select its type, set the extra parameters and click <cmd text="Add"/>.

   To remove a reward, click the cross icon on the badge with the name of the added reward.

   -  **Reward type** -- the type of reward. The available values:

      -  **Points** -- the user gets points for completing the challenge. You set the number of points.

      -  **Product** -- the user gets the selected product for completing the challenge. You set the quantity.

      -  **Time** -- the user gets time for completing the challenge. You set the amount of time in seconds.

   -  **Claim at counter** -- if checked, the reward is not granted automatically: the customer claims it at the counter. Such rewards are marked **At counter**. Only points are granted automatically. Time and products are handed over by the operator on the [Rewards](./../../users/rewards.md) tab of the **Users** section.

-  **Media** -- the challenge image. Shown in Gizmo Client. The formats and ways to add an image are the same as for the [achievement card](./../achievements/achivement-card.md): JPG/JPEG, PNG, GIF, WEBP, BMP, SVG, uploading a file or pasting from the clipboard.
