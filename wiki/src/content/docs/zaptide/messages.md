---
title: Messages and privacy
description: Send and manage messages.
---

## Messages

### Write and open chats

In a wide window, the emoji and sticker buttons sit next to the paperclip.

![The account menu and the five buttons beside the message field in a wide window.](../../../assets/zaptide-chat-guide.webp)

1. The avatar opens your account menu.
2. The paperclip attaches photos, videos and files.
3. The emoji button opens the emoji picker.
4. The sticker button opens the sticker picker.
5. Select the microphone to record a voice message. It appears when the
   message field is empty.
6. The paper plane sends your message.

Enter sends and Shift+Enter adds a line; this is configurable. Escape dismisses
selection, edits or replies before closing the chat. **Close Chat** returns
home, keeps drafts and marks nothing as read. Choosing an emoji returns focus
to the composer.

While you record, the buttons to send or discard the recording replace the
message field. In a read-only chat, a notice appears there instead.

To reply, move the pointer over a message and select the curved arrow on
the opposite side of the row.

To manage a conversation without opening it, right-click its row in the
sidebar, or focus the row and press Shift+F10. To enlarge a contact's profile
picture, open **Contact Info** and select the picture. Press Escape or click
outside the preview to close it.

Names take priority over numbers: saved contact name, then WhatsApp name, then
phone number. This applies to messages, sidebar previews and notifications.
Mentions use bold text and the theme's accent color.

To start a conversation by phone number, open **New Chat → New Contact**.
Select the country and enter the number with its area code. For Brazil, you
can enter a fixed line or mobile number with its DDD. If the number starts
with `+` or `00`, ZapTide uses the country code you entered instead of the
selected country. Check the international preview before choosing
**Add contact**. ZapTide checks the number on WhatsApp only after you confirm.

### Return to the latest message

Scroll up to read older messages. A down arrow appears in the lower right
of the chat. The number above it counts messages you receive while you read.
Loading older messages doesn't add to the count.

Select the arrow to jump to the latest message. The count clears when you
reach the bottom or switch chats.

### Emoji and stickers on a phone

In a narrow window, such as on a phone held upright, open the paperclip
menu to find emoji and stickers.

![The paperclip menu on a phone, with Emoji and Sticker in the top row and the message field below.](../../../assets/zaptide-phone-guide.webp)

1. Tap the paperclip to open the menu.
2. **Emoji** adds an emoji to your message.
3. **Sticker** opens your sticker collection.
4. Tap the message field to bring up the keyboard. Opening a chat leaves it
   closed so you can read the conversation.

To open a message's menu, press and hold the message. You can reply or
copy text, and edit your own messages.

### Format messages

The composer and bubbles support WhatsApp formatting:

````text
*bold* _italic_ ~strikethrough~
`inline code`
```monospace```
- bulleted item
1. numbered item
> quoted text
````

The composer keeps delimiters visible and sends the original text. List items
keep their indentation when wrapped, and links remain selectable and clickable.
Bubbles fit their text, but sender names, quotes and attachments can make
them wider. The time, delivery marks and labels such as **Forwarded** appear
below the text.

Formatting has not met the required work and whole-process memory bounds for
large, densely formatted messages and is not release-ready. The private GTK
and Pango builds used to investigate this are not supported dependencies.

### Delete messages

**Delete for Me**, **Clear Chat** and **Delete Chat** remove messages here and
ask your phone and other linked devices to do the same. The request waits in
the encrypted archive until ZapTide is connected and history sync has
finished, so a delay does not lose it. After repeated failures, or after 14
days, ZapTide gives up and your other devices keep the messages. A chat-level
request covers only messages up to the newest one saved on this computer, so
newer messages elsewhere stay. A chat with no saved messages is removed here
only. Deletions made on your phone are applied here. Missing archive data, a
reset archive or an unfinished sync never delete anything on your phone.

## View once, pins and disappearing messages

Photos, videos and voice messages sent as view once are shown like ordinary
media and carry a **View once** note. If WhatsApp does not deliver the body to
this device, the chat shows a placeholder instead. ZapTide does not send view
once messages and does not delete the media after you view it.

**Pin** in the message menu pins a message for everyone for 24 hours, 7 days or
30 days; **Unpin** removes it. The newest pin shows in a bar above the
conversation, and a click goes to the message. A line in the chat tells who
pinned a message.

Chat details show **Disappearing messages**. In a direct chat, or in a group
where you are an admin, choose Off, 24 hours, 7 days or 90 days. ZapTide sends
messages with the chat's timer. Messages with a known deadline no longer
appear in new transcript pages or previews after that deadline. A periodic
cleanup removes them from the local archive and closes any open viewer that
contains them. ZapTide leaves on disk files that other messages still use,
files outside its cache, and files it cannot verify as its own. Messages
ZapTide knows were kept are exempt from cleanup. Removal is local and never
asks other devices to delete anything. A line in the chat reports a timer
change.

Choose **Keep** in the menu of an eligible disappearing message to keep it in
the conversation. Kept messages show a **Kept** marker. Choose **Unkeep** to
restore the message's original deadline. If that deadline has passed, the
message can disappear immediately.

## Archived chats

![An open chat's three-dot menu with Archive Chat and Archived Chats highlighted.](../../../assets/zaptide-archive-guide.webp)

1. Open the three-dot menu at the top of the conversation.
2. Choose **Archive Chat** and confirm to move this chat out of the main list.
3. Choose **Archived Chats** to see the archive. To move a chat back, open
   its menu and choose **Unarchive Chat**. This takes effect immediately.

You can also open **Archived** at the top of the chat list. The row
appears when the active account has at least one
unlocked archived chat. If you do not see it, clear the search and filters and
leave any custom list. The counter shows how many archived chats have unread
messages.

The archive has its own search and filters, and your open chat stays open. The
back arrow restores the main list's search, filters and scroll position.
Opening a chat from a notification can reset them if the chat would otherwise
stay hidden.

ZapTide saves a change locally first. If it cannot send the change, it warns
you and does not retry after reconnecting. Changes made on two devices at
nearly the same time can also leave them out of sync. If a chat says **archive
status uncertain**, check it on your phone. Right-click the chat in the list and
choose **Review Archive Status…**; **Acknowledge** dismisses the warning
without syncing the chat.

The screenshots show fictional conversations.
