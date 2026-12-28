---
title: Media and downloads
description: Open and manage media.
---

## Open a photo or play a voice message

![A group chat with a photo, the play button on a voice message, and its playback speed.](../../../assets/zaptide-media.webp)

1. Select the photo to zoom in or browse the album. Press Escape or choose
   **Back** to return to the chat.
2. Select the triangle to play the voice message.
3. Select the speed, shown here as **1×**, to change it.

Videos open in the same panel, with volume and fullscreen controls.
**View Caption** opens a long caption without shrinking the photo or video.
You can also choose **Open With Another App**. To copy a downloaded photo
to the clipboard, right-click it and choose **Copy Image**.

## Send photos, videos and audio

![A photo ready to send, with the paperclip, preview, HD option, and send button highlighted.](../../../assets/zaptide-attachments-guide.webp)

1. Open the paperclip menu. Choose **Gallery** for photos or videos, or
   **Files** to send the original file as a document.
2. Check the preview. Select **×** to remove a file before sending.
3. For a higher resolution, turn on **HD** above the preview. This setting
   applies only to this send.
4. Select the paper plane to send the attachment.

With **HD**, photos can be up to 2560 pixels on the long side and videos
up to 720p. The standard limits are 1600 pixels and 480p. ZapTide sends one
copy and shows a progress circle over the dimmed attachment during upload.

### File formats and metadata

When you send a photo, ZapTide turns it upright, resizes it to fit the chosen
resolution, and saves it as a JPEG. This removes metadata, including any
location. This applies to JPEG, PNG, WebP, BMP, and TIFF. Other image formats, such
as HEIC, AVIF or SVG, are not sent as photos because their metadata could not
be removed. Send them as a document to share the original file.

Videos sent in chats are converted to MP4 when needed and have their metadata
blanked. Videos posted to your status, and audio files sent in chats, have
their metadata blanked before upload without re-encoding. Audio covers M4A,
MP3, AAC, WAV, FLAC and Ogg Opus or Vorbis. Other audio formats are not sent,
and neither is a status video in a format that cannot be blanked. Send a file
as a document to share it unchanged. Documents, forwarded messages and stickers
keep what they carry.

ZapTide converts a video to H.264 if it exceeds the chosen size or if other
clients might have trouble playing it.

### Receive HD photos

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
