# Optional seekable rendering

Use the Frame Inspector only when a motion study must also produce repeatable
frames for export or review. Ordinary UI interactions should keep their existing
controls and motion; do not add a second clock just to make them animated.

## Contract

- A frame is determined by time, palette, target size and loaded assets. Keep the
  drawing function independent of wall time, previous frames and input events.
- Wait for the example's ready promise before rendering. Pause its live preview
  if drawing into the default canvas. A separate canvas avoids preview conflicts.
- The example exposes window.t4cFrameInspector with duration, fps, ready,
  pause() and renderAt(seconds, canvas, palette). Palette is black or white.
- For a six-second 60 fps export, sample frames 0 through 359 at n / 60.
  Do not append a duplicate endpoint. The slider also allows the final pose.
- Draw text and paths at the target resolution. Scale the whole scene uniformly
  and letterbox other aspect ratios. Do not enlarge a low-resolution screenshot.
- Check the same frame after seeking forward and backward. Inspect the first,
  last, transition and reduced-motion states. Test real exported pixels when a
  renderer is used; a browser preview alone is not an encoded-video test.

The included PNG button saves a still frame. It does not encode video or create
a real transfer. The example uses one progress motion, with keyboard-accessible
playback and timeline controls. Reduced-motion users can scrub without playback.