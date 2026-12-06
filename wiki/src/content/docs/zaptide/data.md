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
`~/.var/app/dev.luminusos.ZapTide/data/keyrings/default.keyring`, encrypted with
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

Link previews contact websites directly while composing, without proxies or
redirects. Private and reserved destinations are blocked. Disable previews
per account or remove an individual preview.

If phone settings cannot be read, stored chats remain available with a notice.
Chats locked on the phone stay hidden, including their calls and starred
messages. Manage locks on your phone; ZapTide has no lock code or bypass.
