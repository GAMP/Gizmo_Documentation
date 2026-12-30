---
title: Rewards
order: 5
searchPhrases:
  - Rewards
  - Challenge rewards
  - Claim reward
---

The tab collects the rewards guests have won for completing [challenges](./../marketing/challenges/_index.md). Points are usually credited automatically, while products, time and rewards marked for manual handover wait here until the operator hands them over or declines them.

The tab opens from <cmd text="Users" /> in the left menu, the **Rewards** tab.

**IMAGE: the Users -> Rewards tab with the list of rewards and the counters**

## Reward statuses

-  **Pending** -- the reward is waiting for delivery. Only points are delivered automatically; if their status stays the same, delivery failed and will be retried. Time stays in this status until the operator clicks <cmd text="Claim"/>.

-  **Awaiting claim** -- the reward must be handed over by the operator. Product rewards always get this status; points and time -- only if **Claim at counter** is checked in the challenge card.

-  **Delivered** -- the system delivered the reward automatically.

-  **Claimed** -- the reward has been handed over.

-  **Declined** -- the reward was declined, nothing was delivered.

## Counters

On the right of the bar above the list:

-  **Rewards** -- the total number of rewards.

-  **Pending** -- how many rewards are not delivered yet (**Pending** and **Awaiting claim**).

-  The **i** icon opens **Rewards summary** -- the number of rewards in each status.

## Filters and search

The buttons above the table filter the list by status: **All**, **Pending** (both **Pending** and **Awaiting claim**), **Delivered**, **Claimed**, **Declined**.

The icon on the right opens the search bar. The search field looks for rewards by challenge name or product name. Next to it is the **Status** filter with the same options. The <cmd text="Clear all" /> link resets the conditions, the <cmd text="Cancel" /> button closes the bar.

## Columns

-  **Username** -- the guest who won the reward.

-  **Reward** -- the type icon and the value: the number of points, the amount of time or the product name.

-  **Challenge** -- the challenge the reward was won for.

-  **Issued at** -- when the reward was won.

-  **Processed at** -- when the reward was delivered, handed over or declined.

-  **Operator** -- who handed over or declined the reward. Empty if the reward was processed without an operator.

-  **Status** -- the reward status.

-  **Actions** -- the buttons for the operator.

The newest rewards come first. The list is split into pages; use the arrows at the bottom to move between them.

## Actions

-  <cmd text="Claim" /> -- for **Pending** and **Awaiting claim** rewards. Hand the reward to the guest and confirm with <cmd text="Confirm claim" /> in the window. The reward goes to **Claimed**:

   -  points are credited to the guest's account;

   -  time is added to the guest's account at no charge;

   -  a product is issued as a zero-price sale: the stock decreases, no receipt is printed.

-  <cmd text="Decline" /> -- for **Pending** and **Awaiting claim** rewards, for example when the product is out of stock. Confirm with <cmd text="Decline reward" /> in the window. Nothing is delivered, the status changes to **Declined**.

-  <cmd text="Re-offer" /> -- for **Declined** rewards. After <cmd text="Confirm re-offer" /> the reward returns to **Awaiting claim** and can be handed over again.

The confirmation window shows the user, the challenge, the reward type and the quantity. These actions cannot be undone by clicking again.

How to set up rewards for challenges is described in the [Challenge card](./../marketing/challenges/challange-card.md) and [How to set up challenges](./../../../tutorials/loyalty/challenges.md).
