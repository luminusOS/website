---
title: Notification preferences
description: Control desktop notifications, sound, and when ZapTide shows you as offline.
sidebar:
  label: Notifications
---

Open **Preferences → Notifications** to control alerts and your online status.

![The Notifications page of the preferences, with each setting highlighted and numbered.](../../../../assets/preferences-notifications.png)

## Notifications

1. **Desktop notifications**: notify you when messages arrive while you are away.
2. **Show previews**: include the sender and the message text in the
   notification. Turn it off to keep message content out of
   notifications.
3. **Notification sound**: play a short sound with notifications, where the
   desktop supports it.
4. **Pause between sounds**: messages that arrive sooner than this stay silent.
   The choices are **No pause**, **10 seconds**, **30 seconds** (the default),
   **1 minute** and **2 minutes**. The pause is shared across chats and accounts.

The desktop controls playback, including Do Not Disturb and its own sound
settings. Flatpak uses version 2 of the notification portal for sound. Other
builds use the desktop notification service when it supports sound. If neither
supports it, or the app's sound is off, notifications still arrive and the
desktop may play its own sound. See the
[sound attribution](https://github.com/luminusOS/zaptide/blob/main/assets/sounds/README.md).

## Online status

While ZapTide shows you as online, your phone does not receive notifications.
ZapTide goes offline soon after you leave it or stop using it, so WhatsApp can
notify your phone.

5. **Go offline when I leave ZapTide**: how long to wait after you switch to
   another app or lock the screen. Choose **After 10 seconds**, **After 1 minute**,
   **After 5 minutes** or **Never**.
6. **Go offline when inactive**: how long to wait with no typing, clicks or
   pointer movement in ZapTide. Choose **After 1 minute**, **After 5 minutes**,
   **After 15 minutes** or **Never**.
