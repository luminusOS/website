---
title: Lists and limitations
description: Manage custom lists and review limitations.
---

Custom lists made on your phone label chats and filter the chat list.
Communities and group administration are not supported.

![The chat list with list labels under each chat and the filter button highlighted.](../../../assets/zaptide-lists-guide.webp)

1. The filter button picks a list to show. The active list's name stays visible
   above the chat list.
2. Each chat shows the lists it belongs to as colored labels.

In a chat's context menu, **Add to List** adds the chat to a list or, on a list
that already has it (marked with a check), removes it. ZapTide reports the
change as done only after its synced copy of the lists shows it. When lists are
updating, unavailable or the connection is offline, the menu keeps **Add to
list** visible and explains why it cannot be used. Channels and broadcasts
cannot be added to a list.

## Create a list

Open your profile, then **Manage lists** to see, create, rename and delete editable
custom lists. **New list** asks for a name of up to 25 characters that no
other list uses, ignoring case and surrounding spaces. If the connection or
the lists are temporarily unavailable, the dialog keeps the name you typed.
In a chat's context menu, **Add to List**, then **New List…** opens the
creation dialog with that chat selected.
The dialog also offers eight colours. The one selected at the start is the
colour ZapTide would give the list anyway, and you can pick another with the
mouse or the arrow keys. ZapTide places the list last and shows it only
after its synced copy of the lists includes it. The list can take a
moment to appear. If the synced list for the chosen identifier does not match
the requested list, ZapTide reports a conflict and does not try again. Check
your lists before trying again. If a name is already in use, choose a different
one.

## Select chats

Under **Chats**, select **Add chats and groups** to search and select
available chats and groups. The count includes selected chats that are not
shown in the picker. Choose **Done** to keep your selection in the list
dialog, or **Cancel** to discard changes made in the picker. The selection
is not saved until you choose **Create** or **Save** in the list dialog.
For a new list, ZapTide tries to add the selected chats after creation.

## Edit a list

Choose the pencil beside a list to change its name, colour or chats. The
current name is selected for replacement, and the current colour is already
chosen if it is one of the eight. With a valid name and the list available,
**Save** turns on when the name, colour or selected chats change. The old name
and colour stay visible while the change syncs. If that
list is the active filter, the filter keeps the same chats and shows the new
name once it syncs. If the list changed before ZapTide could send the rename,
close the editor and reopen it to review the current name. Simultaneous
edits on another device can still conflict; ZapTide does not resend an
unconfirmed rename.

## Review results

List creation and edits can have partial results: some chat changes can
succeed while others fail, are not attempted or remain unconfirmed. If a name
or colour change is not confirmed, ZapTide does not attempt the accompanying
chat changes. Check the list after it syncs before making further changes.
After a retryable edit involving chat changes, review the reconciled chat
selection before saving again: previous chat choices can be discarded.
For chat changes that need attention, choose **View Results** in the result
dialog to see the full details. Use **Previous Page** and **Next Page** to
move through the results, or **Close** to leave them available for later.

In **Manage lists**, **View Last Results** reopens the most recent retained
batch that needs attention. Results are kept temporarily in memory for the
active account and are discarded when you switch accounts or quit. To remove
a batch sooner, open it and choose **Discard Results**. If an earlier batch
is still retained, **View Last Results** then opens the next most recent one.
These controls do not retry the changes. See the
[results controls](https://github.com/luminusOS/zaptide/blob/main/src/application/list_manager.rs) and
[account-scoped retention](https://github.com/luminusOS/zaptide/blob/main/src/model/batch_chat_results.rs).

## Delete a list

Deleting a list removes it from your devices, not the chats or
groups in it. The list stays visible while ZapTide waits for the deletion
to sync. If it was the selected filter, the sidebar returns to **Any list**
when the deletion appears in the synced copy. If the list name changed
before the request could be sent, review the new name and confirm again.

## Sync and availability

ZapTide cannot reorder lists. It shows them in the order provided by its synced
catalogue. Check the order on your phone if an exact match matters. The colours
are an approximation of the ZapTide design, not a verified WhatsApp palette;
unknown colours appear neutral. The filter appears only once
ZapTide holds a complete copy of the lists, and the active list's name stays
visible above the chat list. A list created or emptied on the phone can take
up to about 30 seconds to show up. If ZapTide detects that an already linked
account never received a complete copy, it can request one from WhatsApp
automatically. Recovery has a limit of three attempts before a verified
baseline; an interrupted connection can consume an attempt even if no request
was sent. Normal sync can still establish a verified baseline and reset the
limit. See the [recovery contract](https://github.com/luminusOS/zaptide/blob/main/docs/architecture-contracts.md).
The filter popover and the Lists dialog show **Updating lists…**
while recovery is under way. If the dialog shows **Lists unavailable**,
**Try again** checks only the local copy. It never requests another download,
so it cannot get past the automatic limit.
The dialog distinguishes lists that are still unavailable from a check that
could not be completed.

After the third automatic attempt, or if WhatsApp refused the request,
ZapTide stops asking and shows **Lists unavailable** instead of **Updating
lists…**. There is no manual way to ask again. The count is kept across
restarts, so closing and reopening ZapTide does not restore the attempts.
The lists on your phone are not changed. They appear on their own when a
normal sync gives ZapTide a complete copy. That also ends the limit, unless
WhatsApp refused the request. Unlinking this device and linking it again
starts with an empty record, but it also erases the local conversations on
this device, so use it only as a last resort.

If ZapTide is closed or you are signed out while a request to WhatsApp is
still unanswered, ZapTide waits up to 10 seconds for it and then continues.
The request is not cancelled. The attempt stays counted.
Channels accept only text and polls from ZapTide. Keyboard shortcuts and screen-reader
labels are available, but accessibility is incomplete. The account-wide
disappearing-messages default is not supported.
