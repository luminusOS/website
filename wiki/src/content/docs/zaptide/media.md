---
title: Media and downloads
description: Open and manage media.
---

Photos and playable videos open in the main panel. Back or Escape returns to
the chat. Photos support zoom and album navigation; videos have playback,
volume and fullscreen controls. **View Caption** opens a long caption without
shrinking the media. **Open With Another App** remains available. Right-click
a downloaded photo and choose **Copy Image** to copy it to the clipboard.

GIFs play silently while visible. Hiding them releases playback resources;
showing them again restarts playback. Lottie stickers play only when they use
the supported animation subset, including positions animated on separate axes.
Unsupported animations show a placeholder.

In the sticker picker, **Unstar** removes matching message stars from unlocked
chats without deleting saved files. **Remove** deletes matching copies from the
account's stickers folder without changing message stars.

Audio, PDF, EPUB, RTF, office documents, plain text, Markdown, CSV and common
archives open in their default app. Other documents, or files whose contents
do not match their names, ask for confirmation. These include scripts,
launchers, installers, packages, web pages, SVG, PostScript and playlists.
Flatpak then lets you choose the app. Very long filenames are shortened in
the download folder.

**Preferences → Storage → Delete old downloads** removes cached attachments
after the period you choose, from 30 days to one year. It runs after startup
and every few hours. Messages, saved stickers and files outside the media
cache stay. Viewing or playing a file protects it from cleanup. Removed media
can only download again while WhatsApp still has it.

Voice-note playback at 1.5x or 2x needs GStreamer's `scaletempo` plugin from
gst-plugins-good. Without it, playback works at 1x and other speeds show an error.
