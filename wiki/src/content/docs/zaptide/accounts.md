---
title: Accounts and updates
description: Link, switch and remove accounts, and keep ZapTide up to date.
---

## Link and switch accounts

On your phone, open WhatsApp's **Linked devices** and link ZapTide with a QR
code or your phone number.

![The ZapTide window with the account avatar and the main menu highlighted.](../../../assets/zaptide-accounts-guide.webp)

1. The avatar adds or switches accounts.
2. The main menu holds **Preferences** and the other application commands.

**Remove Account…** unlinks an account and deletes its local data. Other
accounts are not affected.

## Update ZapTide

Flatpak installs from the Luminus repository update with `flatpak update`, or
from GNOME Software or Discover. To update from a Flatpak bundle, download the
new version and reinstall it, or move to the repository as the
[installation instructions](https://github.com/luminusOS/zaptide#install) show:

```sh
flatpak install --user --reinstall ./zaptide-vX.Y.Z-x86_64.flatpak
```

Use `--system` instead of `--user` for a system installation. AppImages support
[AppImageUpdate](https://github.com/AppImageCommunity/AppImageUpdate), which
downloads only the changed blocks. AppImages before 0.7.2 have no update
information, so replace them by hand once.

After updating, quit with Ctrl+Q or the menu and reopen. Closing the window
with Ctrl+W can leave the old version running. ZapTide has no built-in updater.
