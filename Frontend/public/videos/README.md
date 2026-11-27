# StageLink Cinematic Background Video Assets

This directory hosts optimized background video assets for the StageLink web platform's cinematic 3D animated background (`CinematicBackground.jsx`).

## Recommended Video Specifications

* **Primary Format**: `cinematic-bg.webm` (VP9 / AV1 codec with alpha or dark backdrop)
* **Fallback Format**: `cinematic-bg.mp4` (H.264 / AVC codec, Main/High profile)
* **Resolution**: 1920 × 1080 (Full HD) or 1280 × 720 (HD)
* **Frame Rate**: 24 fps to 30 fps (cinematic film standard)
* **Duration**: 8 to 20 seconds seamless loop
* **Audio**: Muted / No audio track (saves bandwidth and prevents browser autoplay blocks)
* **Target Bitrate**: 1.2 Mbps – 2.5 Mbps (keeps file under 4 MB for instant streaming)
* **Companion Poster Image**: `/images/cinematic-poster.jpg` (used during initial load, offline, or when prefers-reduced-motion is enabled)

## Fallback Behavior

If no video file is present in this directory, `CinematicBackground.jsx` automatically and gracefully falls back to:
1. High-definition studio lighting poster (`/images/cinematic-poster.jpg`)
2. Hardware-accelerated CSS 3D volumetric light beams
3. Interactive HTML5 Canvas floating depth particles & bokeh field
