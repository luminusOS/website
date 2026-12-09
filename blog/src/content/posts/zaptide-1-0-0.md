---
title: 'ZapTide 1.0.0: custom lists, more languages and a new Flatpak ID'
description: ZapTide 1.0.0 adds WhatsApp custom list management, Spanish and Turkish translations, a language selector, quick replies, disappearing and pinned messages, and attachment download controls. The Flatpak now uses the app ID org.luminusos.ZapTide.
date: 2026-12-08
tag: ZapTide
image: /img/zaptide/zaptide-v1.0.0-lists.png
---

[ZapTide 1.0.0](https://github.com/luminusOS/zaptide/releases/tag/v1.0.0)
lets you manage your WhatsApp custom lists from the desktop. The release also
brings Spanish and Turkish translations with a language selector, and you can now
reply with a quick action or a touch swipe. ZapTide is an unofficial WhatsApp
client built with Rust, GTK4 and libadwaita.

The screenshots below come from a demo build with fictional conversations. The
demo does not connect to WhatsApp.

## Before you update the Flatpak

The Flatpak is now `org.luminusos.ZapTide`. It was `dev.luminusos.ZapTide`.

If you have the old one, open version 0.9.0 or 0.9.1 at least once so it can hand
your archive keys over. Then run `flatpak update` and accept the replacement
offered by 0.9.1. Do not install the new ID next to the old one by hand: it
starts with an empty profile and does not bring your chats. If you installed from
a bundle, [move to the Luminus repository](https://github.com/luminusOS/zaptide/releases/tag/v0.9.0#install-from-the-luminus-flatpak-repository)
first.

For a new installation:

```sh
flatpak install --user --from https://flatpak.luminusos.org/stable/org.luminusos.ZapTide.flatpakref
```

## Custom lists

You can create, rename and delete lists, pick their colors and choose which chats
belong to each one. Lists also work as filters in the sidebar, so a chat can show
the lists it is in.

<figure>
  <img src="../../img/zaptide/zaptide-v1.0.0-lists.png" alt="The ZapTide chat list filtered by fictional Friends and Work lists." width="960" height="663" loading="lazy" style="height: auto" />
  <figcaption>Custom lists with fictional chats.</figcaption>
</figure>

## Conversation controls

You can use disappearing and pinned messages, manage a conversation from the
sidebar without opening it, and view a contact's information. Reply with the
quick action or a touch swipe, and open supported shared WhatsApp links in
ZapTide.

<figure>
  <img src="../../img/zaptide/zaptide-v1.0.0-chat-menu.png" alt="The conversation context menu with contact information, archive and list actions." width="960" height="663" loading="lazy" style="height: auto" />
  <figcaption>The conversation menu.</figcaption>
</figure>

## Languages

Preferences has a language selector. Spanish and Turkish are new, and the Brazilian
Portuguese translation has been improved. Quit and reopen ZapTide to apply a
change.

<figure>
  <img src="../../img/zaptide/zaptide-v1.0.0-language.png" alt="Preferences showing the interface language selector and the available languages." width="960" height="663" loading="lazy" style="height: auto" />
  <figcaption>The language selector.</figcaption>
</figure>

## Attachments and the tray

You can set which kinds of attachments download automatically, and supported
stickers now play with sound. The tray menu has a Show Window item that brings
ZapTide back.

## Fixes

Chat deletion is now explicit and bounded, and ZapTide no longer waits for an
unanswered list recovery when it quits. Clicking the empty background closes the
media viewer, and linked HD images no longer show up twice.

Boxed lists stay on cards with custom palettes, and the new-contact dialog fits
smaller windows. The link page and account switcher are translated, and phone
numbers are parsed and validated more reliably.

## Known limitation

The move to the new Flatpak ID was checked on x86_64 with an empty synthetic
account in an isolated profile. It was not tested with a linked WhatsApp account
or on aarch64. Rolling back to 0.9.x after moving is not supported.

Download ZapTide from the
[Luminus Flatpak repository](https://flatpak.luminusos.org/stable/org.luminusos.ZapTide.flatpakref),
or get the Flatpak, AppImage and Linux archives from the
[release page](https://github.com/luminusOS/zaptide/releases/tag/v1.0.0). The
[user guide](https://wiki.luminusos.org/zaptide/guide/) covers setup and
settings, and the
[full changelog](https://github.com/luminusOS/zaptide/compare/v0.9.0...v1.0.0)
lists every change.

Thanks to @andresfrei, @f4646, @yanhenrique-dev, @shlok2721-web and @JesusChapman
for their contributions, to @hyprlab for the quick-reply and media viewer
requests, and to everyone who tested the release candidate.
