---
title: Data and backups
description: Protect your local data.
---

Messages in `archive.db` and linked-device credentials in `session.db` are
encrypted. Both depend on the archive's keyring credential. Downloads, saved
stickers and settings are unencrypted; use full-disk encryption for those files
and their backups.

Outside Flatpak, the credential lives in a desktop Secret Service such as
GNOME Keyring or KWallet. Inside Flatpak it normally lives in
`~/.var/app/org.luminusos.ZapTide/data/keyrings/default.keyring`, encrypted with
a per-app secret stored in the desktop keyring by the Secret portal. Back up
both the file and the desktop keyring. Without a Secret portal backend,
Flatpak uses the desktop Secret Service directly.

Unlock a locked keyring or restore a missing credential. Do not replace the
key or delete the archive to work around an error. If the credential is
permanently lost, removing and relinking the account deletes the unreadable
files; only history sent by the phone during linking can return. Older builds
cannot read encrypted `session.db`, so downgrading requires relinking.

ZapTide keeps its data and credentials separate from ZapFast, FastsApp and
FastWhatsApp. Link it separately. Native and Flatpak runs also use separate
data directories and may need separate linking.

## Privacy settings for each account

Select your avatar above the chat list, then the gear next to the account.
Scroll to **Privacy** in your profile. These switches take effect immediately.

![The Privacy section of the profile, with switches for read receipts, typing status, and link previews.](../../../assets/zaptide-privacy-guide.webp)

1. **Send read receipts** lets contacts know when you read their messages.
2. **Send typing status** lets contacts see when you're typing.
3. **Link previews** lets ZapTide contact websites directly while you write.
   Turn it off for this account or remove the preview from a single message.
   ZapTide blocks private and reserved destinations and uses no proxies or
   redirects.

If phone settings cannot be read, stored chats remain available with a notice.
Chats locked on the phone stay hidden, including their calls and starred
messages. Manage locks on your phone; ZapTide has no lock code or bypass.
