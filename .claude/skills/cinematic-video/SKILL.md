---
name: cinematic-video
description: "Start here for any finished video in this project: a rendered 3D shot, a title or motion graphic, an edit of existing footage, a vertical version, captions or sound. Picks the tool, plans the shot, sets the look, and lists the checks to pass before delivery."
---

# Cinematic video

## Pick the tool

| Part of the job | Tool |
|---|---|
| 3D shot, camera move, realistic scene | Blender (`3d-tool-picker` has the run rules) |
| Titles, kinetic type, charts, overlays, transitions | HyperFrames: read `motion-doctrine`, then `hyperframes` |
| Cut, join, resize, music, loudness, captions, export for a platform | `ffmpeg-skill` |
| Equations and maths diagrams | `manim` |
| Voice, music, sound effects | ElevenLabs. It uses the user's credits, so say so first |

A full piece usually goes in this order: Blender shots, `scripts/grade.sh`, HyperFrames titles, `ffmpeg-skill` for sound and export.

## Plan first

Write these down in a few lines before building:

- One sentence on what the viewer should feel or learn.
- Each shot: length, subject, camera move, light direction, and what changes between its first and last frame.
- Where any title goes. Leave that part of the frame empty in the shot itself.
- The final shape. Decide 16:9 or 9:16 before rendering (see Vertical).

Build only what was asked. Offer sound, extra shots or other shapes; do not add them unasked.

## Make a 3D shot look real

`/home/sumin-maharjan/workspace/claude_video_old_projects/jet_flight/build_jet_scene_cinematic.py` is the working example of all of this.

- **Light:** low sun for long shadows and warm highlights, plus a weak blue fill from the camera side so shadows are not black.
- **Depth:** haze that thickens with distance and thins with height. Keep it cool; brown haze looks dirty.
- **Surfaces:** vary roughness as well as colour. Panel lines, rivets, grime and edge wear on machines; snow, rock and darker creases by slope and height on terrain.
- **Terrain:** broad noise first, then small detail. Too much sharp noise makes needles. Put more grid detail near the camera.
- **Motion:** ease every move, bank into turns, use motion blur, and let the camera lag slightly behind the subject.
- **Lens:** if the subject gets cropped, widen the lens or move back before changing its path.

## Work in this order

1. Low-sample stills at the start, middle and end. Fix composition here, where it is cheap.
2. Measure instead of guessing: project the subject's bounds for every frame and confirm they stay inside 0-1, and check its clearance from the terrain.
3. Contact sheet of about 6 frames across the shot. Look at it.
4. Full render to a PNG sequence, so a failed run can resume and the grade can be redone without rendering again.
5. Grade: `scripts/grade.sh 'frames/f_%04d.png' 24 out.mp4 1`. It expects 1920x1080 and will not overwrite. Vignette comes before bloom; the other order made the sun dull.
6. Run the delivery checks.

Render time on this computer (integrated graphics) grows with the sample count: about 0.5 s per sample per 1080p frame for the cinematic jet scene. Pause any animation playing in an open Blender window first, because it shares the GPU. If the power profile is `power-saver`, tell the user; do not change it. When the total is too long, render on a remote GPU with the `colab-render` skill.

## Titles with HyperFrames

- Commands need Node on the path: `export PATH="$HOME/.nvm/versions/node/v26.15.1/bin:$PATH"`.
- Usage reporting is turned off in `.claude/settings.json`. Do not send the "usage note" its skills mention unless the user agrees.
- Start with `hyperframes init <dir> --skip-skills --skill=hyperframes`, put footage in `assets/`, and run `hyperframes check --json`.
- Render at the footage's own frame rate, for example `--fps 24 --quality high --workers 4`. The default is 30.
- `check` can warn `video_frame_unread` even when the render is correct. Compare the rendered file with the source to be sure.
- Titles stay still once they land. Hold for about 0.5 s plus 0.3 s a word. Check the title's **last** visible frame as well as its first: the subject may have moved into it.

## Vertical

- `ffmpeg-skill edit in.mp4 --frame 9:16` keeps only about a third of the width. It reports success even when the subject is cut off, so look at the frames.
- If the subject is wider than that, use `--fit blur`, which shows the whole picture between blurred bands. It is a fallback.
- For a proper vertical video, render the 3D scene again with a vertical camera.

## Delivery checks

- Frame count, size, frame rate and length are what was planned.
- No empty or black frames, and no sudden brightness jumps between neighbouring frames.
- Contact sheet viewed, including the first and last frames.
- Text is readable, inside the frame and clear of the subject.
- If there is sound: it is present, not clipped, and about -14 LUFS for online use.
- Saved as a new file. Never overwrite the user's earlier versions.

Tell the user what was checked and what was not. Frames can be inspected, but a video cannot be watched at full speed here, so ask them to judge the motion.
