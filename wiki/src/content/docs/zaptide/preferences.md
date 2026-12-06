---
title: Preferences
description: Change the interface and application settings.
---

## Interface language

ZapTide follows the desktop language by default. To choose a language for
ZapTide, open **Preferences → Appearance → Language**. Choose **English**,
**Español** or **Português (Brasil)**, then quit with Ctrl+Q and reopen the
application. Choose **System default** to follow the desktop again. Standard
GTK controls and system dialogs follow the desktop language.

## Preferences

Open the main ZapTide menu and select **Preferences**.

The screenshots show fictional conversations.

### Appearance

Choose a light, dark, or system theme, a custom palette, and zoom. You can also
change Enter-to-send, sender pictures, shortcut hints, and the translucent
sidebar. The sidebar effect requires compositor support.

![Appearance preferences showing theme and interface options.](../../../assets/preferences-appearance.png)

### Account

Choose whether address-book names take priority and whether saved contacts are
also saved to your phone.

![Account preferences.](../../../assets/preferences-account.png)

### Notifications

Turn notifications, previews, and sound on or off. Set the pause between sounds
and the delays before going offline.

![Notification preferences.](../../../assets/preferences-notifications.png)

### Storage

Configure automatic downloads by attachment type, the download folder, and
cleanup of old media.

![Storage preferences showing automatic download options.](../../../assets/preferences-storage.png)

### Background

Choose whether ZapTide keeps running after its window closes.

![Background preferences.](../../../assets/preferences-background.png)

### Messaging

Choose the default playback speed for voice messages.

![Messaging preferences.](../../../assets/preferences-messaging.png)

## Notifications

Under **Preferences → Notifications**, choose whether to play a sound and the
minimum interval between sounds. The default is 30 seconds; choices range from
no interval to two minutes, shared across chats and accounts. The desktop
controls playback, including Do Not Disturb and its own sound settings.

Flatpak uses version 2 of the notification portal for sound. Other builds use
the desktop notification service when it supports sound. If neither supports
it, or the app's sound is off, notifications still arrive and the desktop may
play its own sound. [Sound attribution](https://github.com/luminusOS/zaptide/blob/main/assets/sounds/README.md).

ZapTide goes offline soon after you leave it or stop using it, so WhatsApp can
notify your phone. The delay is configurable under Notifications.
