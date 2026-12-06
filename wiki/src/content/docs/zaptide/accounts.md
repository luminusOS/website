---
title: Accounts and updates
description: Accounts and updates.
---

Link from WhatsApp's **Linked devices**, using a QR code or your phone number.
The avatar adds or switches accounts. **Remove Account…** unlinks that account
and deletes its local data; other accounts are unaffected.

Flatpak installs from the Luminus repository update with `flatpak update`, or
from GNOME Software or Discover. To update a Flatpak bundle instead, download
the new version and replace the filename, or move it to the repository as the
[installation instructions](https://github.com/luminusOS/zaptide#install) show:

```sh
flatpak install --user --reinstall ./zaptide-vX.Y.Z-x86_64.flatpak
```

Use `--system` instead of `--user` for a system installation. AppImages support
[AppImageUpdate](https://github.com/AppImageCommunity/AppImageUpdate), which
downloads changed blocks. Replace pre-0.7.2 AppImages manually once because
they lack update information.

After updating, quit with Ctrl+Q or the menu and reopen. Closing the window
with Ctrl+W can leave the old version running. ZapTide has no built-in updater.
