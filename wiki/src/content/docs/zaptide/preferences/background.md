---
title: Background preferences
description: Choose whether ZapTide keeps running after you close its window.
sidebar:
  label: Background
---

Open **Preferences → Background** to choose what closing the window does.

![The Background page of the preferences, with the setting highlighted.](../../../../assets/preferences-background.png)

1. **Keep running in background**: keep ZapTide available after you close its
   window, so notifications keep arriving.

When it is off, closing the window quits ZapTide. When it is on, the window
hides if the desktop can bring ZapTide back, through a tray icon or the
Background Apps list in a Flatpak. If the desktop shows no tray icon, ZapTide
asks before quitting, because nothing could bring the window back.

After updating ZapTide, quit with Ctrl+Q or the menu and reopen it. Closing the
window can leave the old version running.
