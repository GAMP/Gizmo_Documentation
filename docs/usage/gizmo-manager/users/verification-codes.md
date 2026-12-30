---
title: Verification codes
order: 4
searchPhrases:
  - Verification codes
  - Confirmation code
  - SMS code
---

The tab shows the latest verification codes the club sent to guests: when registering an account, confirming a phone number or email, and recovering a password. If the message did not reach the guest, the operator can find the code here and give it to the guest. Give the code only after checking the guest's identity.

The tab opens from <cmd text="Users" /> in the left menu, the **Verification codes** tab.

> [!NOTE]
>
> The tab is visible only to operators with the **User -> Access verification codes tab** permission. In the standard presets, it is on for the cashier, manager, technician, marketer and owner. See [Permission card](./../../../configure/operators-and-permissions/permissions/permission-card.md).

**IMAGE: the Users -> Verification codes tab with the list of codes**

The tab shows the last 30 codes sent, the newest first -- the note "Showing the last 30 dispatched codes" on the right of the bar above the list reminds of this. To see new codes, open the tab again.

## Search

The icon on the right above the table opens the search field. It looks for codes by phone number, email or the code itself, among the 30 codes shown. The <cmd text="Cancel" /> button closes the search.

## Columns

-  **Phone / Email** -- where the code was sent.

-  **Time** -- when the code was sent.

-  **Code** -- the code itself. The icon next to it copies the code to the clipboard.

-  **Status** -- the code status:

   -  **Pending** -- the code is still valid and has not been used;

   -  **Used** -- the guest has entered the code;

   -  **Revoked** -- the code was canceled and can no longer be used;

   -  **Expired** -- the code expired without being used.

Which methods are used to send codes is set in [Verification methods](./../../../configure/client/verification-methods/_index.md), and the code length and characters are set in Shell, the [Confirmation code length and characters](./../../../configure/client/shell.md#confirmation-code-length-and-characters) block.
