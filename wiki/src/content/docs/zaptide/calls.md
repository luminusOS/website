---
title: Calls
description: Make and receive experimental calls.
---

:::caution
No voice or video call against a phone has been verified. Audio quality and
video interoperability remain untested, as do desktop ring playback and
notification-button interaction. Treat calls as experimental.
:::

Use the phone or camera button in a direct chat. Incoming calls appear in the
main window and offer Answer and Decline in a desktop notification, including
for inactive accounts. The call screen has mute and camera controls. You can
browse chats while a call runs and choose **Return to call** in the sidebar.

![The Calls tab of the sidebar, listing missed, outgoing and incoming calls.](../../../assets/zaptide-calls-guide.webp)

1. The Calls tab lists your call history, including calls synced from your
   phone. A badge counts missed calls you have not seen.
2. Each entry shows the person, the kind of call, the time and the duration.
   Select one to see its details.

Chat events also record calls.

Only one call can be active. A second call offers **Decline** or **End and
answer**, and ignoring it leaves a missed call. There is no hold or busy reply.
Only one waiting call is announced; a third just rings. Group calls do not
ring, and quitting ends the call.

Choose your microphone, speaker, and camera in
[Preferences → Messaging](../preferences/messaging/).

Calls use WhatsApp relay servers over UDP. Video needs a camera, an H.264
encoder (`openh264` or `x264`) and a
decoder (`libav` or `openh264`). Without a camera the call can continue without
your picture. Outside a sandbox, ZapTide tries direct camera access, then the
camera portal if it finds none.

Flatpak uses the camera portal without direct device access. Refusing access
or leaving the prompt unanswered for one minute stops a video call you place;
an answered call continues without your picture. The portal route was tested
outside a sandbox, not inside a built Flatpak. The GNOME runtime's
`codecs-extra` extension supplies x264 when the remote offers it; the missing
extension case has not been tested. AppImage includes a decoder, but its
encoder and camera plugins have not been checked; voice calls are its
supported call path, subject to the testing warning above.

Ringing uses the desktop sound theme or a generated fallback tone. Incoming
ringing respects the app's notification setting and desktop Do Not Disturb.
The sandbox may not be able to read Do Not Disturb and will ring in that case.
The outgoing tone is unaffected. Answering or declining stops the incoming ring.
