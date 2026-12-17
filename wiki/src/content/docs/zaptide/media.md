---
title: Media and downloads
description: Open and manage media.
---

Photos and playable videos open in the main panel. Back or Escape returns to
the chat. Photos support zoom and album navigation; videos have playback,
volume and fullscreen controls. **View Caption** opens a long caption without
shrinking the media. **Open With Another App** remains available. Right-click
a downloaded photo and choose **Copy Image** to copy it to the clipboard.

## Send photos, videos and audio

A photo sent as a photo is turned upright, reduced to at most 1600 pixels on its
long side and saved again as JPEG, which removes its metadata, including any
location. This covers JPEG, PNG, WebP, BMP and TIFF. Other image formats, such
as HEIC, AVIF or SVG, are not sent as photos because their metadata could not
be removed. Send them as a document to share the original file.

Videos sent in chats are converted to MP4 when needed and have their metadata
blanked. Videos posted to your status, and audio files sent in chats, have
their metadata blanked before upload without re-encoding. Audio covers M4A,
MP3, AAC, WAV, FLAC and Ogg Opus or Vorbis. Other audio formats are not sent,
and neither is a status video in a format that cannot be blanked. Send a file
as a document to share it unchanged. Documents, forwarded messages and stickers
keep what they carry.

Turn on **HD** above the staged files to send photos at up to 2560 pixels and
videos at up to 720p, instead of 1600 pixels and 480p. It applies to that send
only, as a single copy. A video that other clients may not play, or that is
larger than the chosen size, is converted to H.264 before upload. While a file
is being sent, the chat shows it dimmed with a progress circle.

When someone sends a photo in HD, the chat shows the standard copy and an **HD**
button with the size of the larger one. Once downloaded, the HD copy replaces
the standard one on screen. To fetch HD copies of new photos automatically, turn
on **Preferences → Storage → Always download photos in HD**. Videos in HD are
not linked this way yet.

## Stickers and GIFs

GIFs play silently while visible. Hiding them releases playback resources;
showing them again restarts playback. Lottie stickers play only when they use
the supported animation subset, including positions animated on separate axes.
Unsupported animations show a placeholder.

In the sticker picker, **Unstar** removes matching message stars from unlocked
chats without deleting saved files. **Remove** deletes matching copies from the
account's stickers folder without changing message stars.

To get one picker page per sticker pack, copy `.webp` files into subfolders of
the account's stickers folder under `packs/`. Each page takes the name of its
folder.

## Other files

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
