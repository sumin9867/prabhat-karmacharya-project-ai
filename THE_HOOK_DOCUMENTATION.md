# THE HOOK: session documentation

**Project:** EP01, *Why Does Time Feel Faster as We Get Older?*, section 01 "The hook"
**Session date:** 30 December 2026 (times below are Nepal time)
**Made with:** Claude Code, Three.js, Node.js and ffmpeg

This file covers one working session: what was asked, what was read and studied, what was built, what went wrong, and what is left to do.

## Contents

1. [Result](#1-result)
2. [What was asked](#2-what-was-asked)
3. [What was read](#3-what-was-read)
4. [Reference images](#4-reference-images)
5. [Main character: Lead 01](#5-main-character-lead-01)
6. [Handbook rules that shaped the work](#6-handbook-rules-that-shaped-the-work)
7. [Narration timing](#7-narration-timing)
8. [The finished animation, shot by shot](#8-the-finished-animation-shot-by-shot)
9. [How it was made](#9-how-it-was-made)
10. [Sound](#10-sound)
11. [Problems found and fixed](#11-problems-found-and-fixed)
12. [Checks](#12-checks)
13. [Colab](#13-colab)
14. [GitHub](#14-github)
15. [Files](#15-files)
16. [How to run it again](#16-how-to-run-it-again)
17. [Still open](#17-still-open)
18. [Timeline](#18-timeline)

---

## 1. Result

| Item | Value |
|---|---|
| Video | [EP01_S01_The_Hook_preview_local.mp4](EP01_Time_Perception/10_Exports/EP01_S01_The_Hook_preview_local.mp4) (on the PC only, too large for GitHub) |
| Length | 27.4 seconds, 658 frames |
| Picture | 1920 × 1080, 24 fps, H.264, Rec.709 |
| Sound | Narration plus original sound effects, 48 kHz stereo, no music |
| Captions | [EP01_S01_The_Hook.srt](EP01_Time_Perception/10_Exports/EP01_S01_The_Hook.srt), 10 captions |
| Rendered on | The local PC. The Colab render was started but not finished (see [section 13](#13-colab)) |

The handbook's target is 3840 × 2160, with 1080p acceptable. This version is 1080p.

---

## 2. What was asked

The requests, in order and in the original words:

1. "Save images into the folder" (three images attached)
2. "these too" (two more images)
3. The main request:
   > this is the complete pipeline for animated video. This animation should take little reference from dock_handshake.jpg, street_red_character.jpg, supermarket_aisle.jpg, vault_net_worth.jpg. The animation should be fast paced, smooth, asrtisty, ease in and out. the characters should look like hand drawn 2D animation. The background can be 2.5D using three.js. Use the_hook.mp3 for the first part of the animation audio. The animation should contain bouncy animation with microanimation all around making the animation feel interactive. Give me your best output for THE HOOK. read the pdf throughly for our main character.
4. "continue / render in three js in colab"
5. A pasted terminal error: GitHub had refused a push
6. "add gitingore and add node stuff into gitingore and push"
7. "dont waight for colab JUst remove the ndoe modules froma n dpush / this is final part"
8. "yes" (stop the Colab session)
9. A request for this document, "only for this session"

---

## 3. What was read

**No web research was done.** Everything came from the project's own files. The six studies in the table below are listed in the handbook, and their links were not opened or checked in this session.

| Source | What it was used for |
|---|---|
| [EP01 - Time Perception Production Handbook.pdf](EP01%20-%20Time%20Perception%20Production%20Handbook.pdf), all 25 pages | Script, storyboard, character, colours, motion rules, delivery format |
| Artwork inside the PDF, extracted at full size | Tracing the character |
| Four reference images | Style (see [section 4](#4-reference-images)) |
| `the_hook.mp3` | Narration and timing |
| `experiecnce_of_time.mp3`, `proportational_theory.mp3` | Length only (27.7 s and 30.1 s); they belong to later sections |
| Project skills `cinematic-video` and `colab-render`, and the project's agent notes | Working method and Colab rules |
| Render scripts and Colab notes from an earlier Three.js project on the same PC | How to render frame by frame, and how to use Colab |

### Studies listed in the handbook (page 18)

| No. | Study | What the handbook says it found |
|---|---|---|
| R01 | [Wittmann & Lehnhoff (2005)](https://pubmed.ncbi.nlm.nih.gov/16512313/) | 499 people aged 14–94; age explained at most 10% of the variation |
| R02 | [Friedman & Janssen (2010)](https://pubmed.ncbi.nlm.nih.gov/20163781/) | 1,865 people aged 16–80; small age differences, except for the previous ten years |
| R03 | [Avni-Babad & Ritov (2003)](https://pubmed.ncbi.nlm.nih.gov/14640847/) | Routine tended to shorten remembered time |
| R04 | [Janssen et al. (2013)](https://researchnow.flinders.edu.au/en/publications/why-does-life-appear-to-speed-up-as-people-get-older/) | Time pressure is associated with time feeling faster |
| R05 | [Wearden (2015)](https://pubmed.ncbi.nlm.nih.gov/26115594/) | Feeling time pass is different from judging how long something lasted |
| R06 | [Droit-Volet & Wearden (2015)](https://pubmed.ncbi.nlm.nih.gov/25701720/) | Young and older adults had similar everyday experiences of time |

The hook makes no scientific claim. These studies matter for the later sections.

---

## 4. Reference images

Five images were attached. Two were the same file, so four were saved. All are 1280 × 720. The request was to take only "little reference", so they guided the style and nothing was copied from them.

### dock_handshake.jpg
![Red character shaking hands on a dock](dock_handshake.jpg)

A red character shakes hands with a man in a bowler hat on a dock, with ships and a bridge behind.
**Useful for:** a strongly coloured hero against quieter surroundings, and flat layers that give depth.

### street_red_character.jpg
![Red character pointing to his head on a street](street_red_character.jpg)

The red character points to his head on an old city street that fades into the distance.
**Useful for:** a clear close-up silhouette, a loose light edge around the figure, and a soft background.

### supermarket_aisle.jpg
![Shopping cart in a long aisle](supermarket_aisle.jpg)

A first-person view down a long aisle with a checkered floor and sunburst ceiling.
**Useful for:** deep perspective, the checkered floor, light rays and a frame full of small props.

### vault_net_worth.jpg
![Banker in a vault](vault_net_worth.jpg)

A banker in a top hat stands in a round vault under a "Net Worth $0" plaque.
**Useful for:** a character framed by a large circle, and a hanging number plaque.

---

## 5. Main character: Lead 01

The handbook says the supplied model sheet overrides every other character reference. It takes up pages 19–25, and all seven pages were studied.

### Handbook cover
![Handbook cover](docs/the_hook_images/handbook_p01_cover.jpg)

The cover set the overall look: loose pencil outlines over flat, grainy screen-print shapes.

### Model sheet (page 19)
![Model sheet and colours](docs/the_hook_images/handbook_p19_model_sheet.jpg)

### Turnaround (page 20)
![Turnaround](docs/the_hook_images/handbook_p20_turnaround.jpg)

Measured from the curl down to the soles: eyes at about 14%, chin 27%, shoulders 35%, sweater hem 58%.

### Facial acting (page 21)
![Eight expressions](docs/the_hook_images/handbook_p21_facial_acting.jpg)

Calm, curious, skeptical, shocked, grinning, laughing, worried, angry. The pupil moves first, then the brow, then the chin.

### Body language (page 22)
![Body poses](docs/the_hook_images/handbook_p22_body_language.jpg)

Stride, explain, inspect, recoil. Set the feet first, and let the long neck carry the gaze.

### Hands and props (page 23)
![Hands](docs/the_hook_images/handbook_p23_hands_props.jpg)

Always three fingers and a thumb.

### Dialogue (page 24)
![Mouth shapes](docs/the_hook_images/handbook_p24_dialogue.jpg)

Not needed here: the hook is told by a narrator, so there is no lip sync.

### Drawing and motion (page 25)
![Drawing style](docs/the_hook_images/handbook_p25_drawing_motion.jpg)

Black pencil over vintage screen print, hatching in red and indigo, and paper grain that stays still.

### Must-keep features

- Curl of hair at the front
- Wedge nose and wedge brow
- Moustache tucked under the nose (adult only)
- Long, narrow neck
- Three brown bands on a yellow sweater
- Plain, rolled sleeves
- Three fingers and a thumb

### Colours

| Skin | Sweater | Bands | Pencil | Trousers | Paper | Teal |
|---|---|---|---|---|---|---|
| `#FB5429` | `#FFAE13` | `#81401F` | `#1B171C` | `#202033` | `#FFE7BC` | `#06465B` |

### Tracing the character
![Head and body crops with a measuring grid](docs/the_hook_images/tracing_crops.jpg)

The head and body were enlarged under a grid so the proportions could be measured. The character was then redrawn in code; the handbook artwork itself is not used in the video.

### Character tests

First test:
![First character test](docs/the_hook_images/rig_test_1.jpg)

Second test:
![Second character test](docs/the_hook_images/rig_test_2.jpg)

The handbook does not supply a child version, so it was designed here from the same features. One setting moves the character smoothly from child to adult. The handbook asks for age versions to be approved, and **that approval has not been given yet**.

---

## 6. Handbook rules that shaped the work

| Rule | How it was applied |
|---|---|
| 24 fps, 16:9, Rec.709 | Used as written |
| Ease in and out, anticipation, squash and stretch | Used on poses, props and cuts |
| Wrist follows the elbow; curl settles last | Built into the character's movement |
| Paper grain must not flicker | Grain is fixed to the screen |
| Wide setup, close reaction, wider payoff | Used to plan the camera |
| Avoid heavy motion blur | Only on fast moves |
| Original or licensed sound only | All effects were generated for this project |
| Captions include important sounds | Added, for example "[clock ticks]" |
| Folder structure and shot names | Followed for the folders used so far |

### Handbook storyboard for the hook (page 7)

| Shot | Handbook plan | In the finished video |
|---|---|---|
| 01 | Child at an oversized calendar | Bedroom with a giant May calendar |
| 02 | Snow piles up around the waiting child | The bedroom turns into an ice age |
| 03 | Match cut to classroom; the clock crawls | Summer at sea, then the classroom, where the maths attacks |
| 04 | Child becomes adult; calendar pages fly | Growing-up silhouette, January to December, Monday to Friday |
| 05 | Paper stream, fast-forward icon, question | Alarm clock, paper storm, title |
| Ending | Fast-forward symbol becomes two clocks | Done as written |

**Differences from the handbook**

- The handbook allows 35 seconds for the hook. The recorded narration is 24.2 seconds, so the video runs 27.4 seconds.
- The summer sea scene and the falling weekday blocks were added. They are not in the storyboard.
- The handbook suggests Illustrator, After Effects and Premiere. This was made in Three.js, as requested.

---

## 7. Narration timing

The timings came from finding the pauses in `the_hook.mp3`. No transcription service was used.

| Time (s) | Narration |
|---|---|
| 0.00–1.80 | Remember being eight years old? |
| 2.32–5.57 | Waiting for your birthday felt like waiting for the next ice age. |
| 6.16–8.12 | Summer holidays lasted forever. |
| 8.65–11.38 | And mathematics class felt like a personal attack. |
| 12.30–13.12 | And then you grew up. |
| 13.79–16.15 | Suddenly, January became December. |
| 16.57–18.04 | Monday became Friday. |
| 18.64–19.84 | The clocks haven't changed. |
| 20.54–23.96 | So why does life feel like someone keeps pressing fast-forward? |
| 24.00–27.40 | No narration: title and two clocks |

---

## 8. The finished animation, shot by shot

### 1. Bedroom (0.0 s)
![Bedroom](docs/the_hook_images/final_01_01.20s.jpg)

The boy points at his birthday, circled on a giant calendar. Small movements around him include bunting, the cat's tail and a toy train.

### 2. Ice age (about 2.3–5.9 s)
![Ice age](docs/the_hook_images/final_02_04.60s.jpg)

Snow fills the same room while he waits and shivers.

### 3. Summer (5.95–8.45 s)
![Summer](docs/the_hook_images/final_03_07.40s.jpg)

He floats at sea with an ice lolly under a huge sun.

### 4. Classroom (8.45–12.05 s)
![Classroom, bored](docs/the_hook_images/final_04_09.90s.jpg)

The clock crawls and he slumps on his desk.

![Classroom, attack](docs/the_hook_images/final_05_11.40s.jpg)

The numbers come alive and attack. He defends himself with his maths book.

### 5. Growing up (12.05–13.75 s)
![Growing up](docs/the_hook_images/final_06_12.90s.jpg)

His silhouette stretches from child to adult beside a height chart.

### 6. January to December (13.75–16.35 s)
![Calendar pages](docs/the_hook_images/final_07_15.20s.jpg)

Calendar pages tear away while the seasons change behind him.

### 7. Monday to Friday (16.35–18.35 s)
![Weekday blocks](docs/the_hook_images/final_08_17.40s.jpg)

He runs from giant weekday blocks that fall like dominoes.

### 8. The clock (18.35–20.35 s)
![Alarm clock](docs/the_hook_images/final_09_19.40s.jpg)

Everything calms down. He inspects an ordinary alarm clock, with the cat on top.

### 9. Fast-forward (20.35–24.0 s)
![Paper storm](docs/the_hook_images/final_10_21.80s.jpg)

A storm of calendar pages surrounds him beside a big fast-forward button.

### 10. Title (24.0–27.4 s)
![Fast-forward icon](docs/the_hook_images/final_11_24.90s.jpg)

![Two clocks](docs/the_hook_images/final_12_27.20s.jpg)

A hard stop. The fast-forward symbol becomes two matching clocks under the question.

---

## 9. How it was made

- **Drawing:** every character and prop is drawn in code with a pencil kit that adds uneven outlines, a second loose line, hatching and grain.
- **Hand-drawn feel:** the outlines wobble slightly, as if each drawing had been redone by hand.
- **2.5D:** the flat drawings stand at different depths in a Three.js scene, so camera moves create real parallax.
- **Finish:** one last pass adds paper grain, a soft vignette, colour changes and blur on fast moves.
- **Rendering:** each frame is calculated from its frame number, so a render is repeatable and can be resumed.

The Three.js version is 0.188. The fonts are Londrina Solid and Playfair Display.

---

## 10. Sound

- Effects were generated in code: ticks, thuds, pops, bounces, whooshes, wind, paper and more. Nothing was downloaded.
- The narration was raised by 5.5 dB, and the effects drop automatically while the voice is speaking.
- Final loudness is −14.0 LUFS with a −1.6 dBFS peak.
- After the hard stop at the end, the sound falls almost silent and two clocks tick together.

---

## 11. Problems found and fixed

| Problem | Fix |
|---|---|
| Some props appeared in the wrong place | Corrected how their position was set |
| The attacking numbers were small and hard to read | Bigger digits, smaller eyes, closer framing |
| The maths book hid the boy's face | Moved the book outward |
| A blink made him look as if he had no eyes | Added a closed eyelid line |
| His arms tangled while running | Corrected the elbow direction |
| He seemed to shrink while growing up | Reduced the crouching |
| Day and night flickered about 3.6 times a second | Slowed to 2 a second, to be safer for light-sensitive viewers |
| A stray hand showed in the title | Hidden after the hard stop |
| Sound effects were too quiet | Strengthened and rebalanced |
| Blackboard numbers overlapped the sums | Rewrote the sums so every number fits |
| The last frame was cut off | The sound is now extended to match the picture |

### Blackboard before and after

Before (see the top-right frame):
![Before](docs/the_hook_images/blackboard_before_sheet.jpg)

After:
![After](docs/the_hook_images/blackboard_after.jpg)

---

## 12. Checks

| Check | Result |
|---|---|
| Still frames from every shot | Viewed and corrected |
| Fastest moments, frame by frame | 107 frames viewed |
| Black frames | None found |
| Sudden brightness changes | All fall on intended cuts, flashes or hits |
| Final file | 658 frames, 1920 × 1080, 27.4 s, with sound |

The black-frame and brightness checks were made just before the blackboard fix. The updated frames were not scanned again.

**Not checked:** nobody had confirmed watching the video at full speed or listening to the mix by the end of the session. Please check the pacing, and how loud the effects are against the voice.

---

## 13. Colab

1. A free T4 GPU was requested, but Colab had none available (error 503).
2. A separate CPU machine was used instead. A 4K test took about 30 seconds a frame, or roughly 5½ hours for the whole video.
3. A full 1080p render was started there. It had not finished when the request came not to wait for it.
4. The session was stopped, and its unfinished frames were discarded.

A 4K test frame from Colab:
![Colab test frame](docs/the_hook_images/colab_4k_test_frame.jpg)

The test shows that the project does run on Colab. The scripts are in the `colab` folder for another attempt.

---

## 14. GitHub

- **Push refused (error 403):** the PC was signed in to a different GitHub account from the one that owns the repository. The repository address was switched to SSH, whose key belongs to the owner.
- **Files too large:** an unpushed commit contained `node_modules` and a 113.6 MB video. GitHub's limit is 100 MB per file.
- **Fix:** a `.gitignore` was added, and the unpushed commits were combined into one clean commit, `a36f452`, which was pushed.
- **Backup:** the original commits are in the local branch `backup-before-gitignore`. Do not push that branch, because it still contains the large video.

---

## 15. Files

```
prabhat_animations/
├── THE_HOOK_DOCUMENTATION.md          this file
├── docs/the_hook_images/              images used in this file
├── EP01 - Time Perception Production Handbook.pdf
├── the_hook.mp3                       narration
├── dock_handshake.jpg, street_red_character.jpg,
│   supermarket_aisle.jpg, vault_net_worth.jpg
└── EP01_Time_Perception/
    ├── 02_Sequences/S01_The_Hook/     animation source
    ├── 08_Audio/                      effects and final mix
    └── 10_Exports/                    video and captions
```

Inside `S01_The_Hook`:

| File | Purpose |
|---|---|
| `src/pencil.js` | Pencil drawing kit, easing and colours |
| `src/lead.js` | Lead 01, from child to adult |
| `src/stage.js` | Three.js scene, camera and final effects |
| `src/props.js` | Calendar, clock, plaque, cat, mammoth and more |
| `src/shots_a.js` | Bedroom, ice age |
| `src/shots_b.js` | Summer, classroom |
| `src/shots_c.js` | Growing up, months, weekdays |
| `src/shots_d.js` | Clock, fast-forward, title |
| `src/main.js` | Joins the shots |
| `render.mjs` | Saves the frames |
| `sfx.mjs`, `mix.sh` | Make the effects and the final mix |
| `colab/` | Scripts for rendering on Colab |

---

## 16. How to run it again

Node.js, ffmpeg and Google Chrome are needed.

```bash
cd EP01_Time_Perception/02_Sequences/S01_The_Hook
npm install

# Sound effects and final mix
bash mix.sh

# All 658 frames at 1080p (use s=2 for 4K)
node render.mjs 0 657 s=1 out=frames

# Join the frames and the sound
ffmpeg -framerate 24 -i frames/f_%04d.png -i ../../08_Audio/EP01_S01_mix_v001.wav \
  -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -color_primaries bt709 -color_trc bt709 -colorspace bt709 \
  -c:v libx264 -crf 16 -c:a aac -b:a 320k -af apad=whole_dur=27.4167 the_hook.mp4
```

Frames that already exist are skipped. Add `force` to the render command to redo them.

---

## 17. Still open

- [ ] Watch the video at full speed and listen to the mix
- [ ] Approve the child version of Lead 01
- [ ] Decide whether to keep the summer scene and the weekday blocks
- [ ] Decide whether to add music
- [ ] Make a 4K version if needed
- [ ] Back up the video, which exists only on the PC
- [ ] Make the high-quality intermediate file the handbook asks for
- [ ] Animate the remaining sections, 02 to 07

---

## 18. Timeline

| Time | What happened |
|---|---|
| 11:27 | Reference images saved |
| 11:33 | Main request; handbook, artwork and narration read |
| 11:39 | Lead 01 built and tested |
| 11:43 | First shots built, then paused |
| 15:43 | Work continued, with Colab requested for the render |
| 15:45–15:56 | All shots, sound, captions and fixes |
| 15:54–15:58 | Colab tests |
| 15:59 | Full Colab render started; local version made |
| 16:01 | Blackboard and last frame fixed; video ready |
| 16:10 | GitHub sign-in problem solved |
| 16:21 | Project pushed without `node_modules` |
| 16:22 | Colab session stopped |
| 17:23 | This document requested |
