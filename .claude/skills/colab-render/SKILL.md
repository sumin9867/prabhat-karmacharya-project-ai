---
name: colab-render
description: "Renders a Blender project on a remote NVIDIA GPU through Google Colab and brings back the frames and an MP4. Use when a Blender shot is too heavy for this computer (Cycles, many samples, long shots), or when asked about Colab, remote rendering or GPU availability."
---

# Render Blender on Colab

This computer has no NVIDIA GPU. `colab_render/colab_render.py` packs a `.blend`, renders it on Colab, downloads every frame as it finishes and checks it. `colab_render/README.md` has the details and troubleshooting.

## Steps

1. Save the project to a `.blend` file, with a camera and the right frame range.
2. `colab_render/colab_render.py render SHOT.blend --dry-run` checks the project and the settings without using Colab.
3. `colab_render/colab_render.py render SHOT.blend --quality preview`. Run it in the background; it prints progress.
4. Look at frames from the preview, then show the user the MP4 and ask whether to go on. A subagent cannot ask, so it returns the path and stops here.
5. Only after the user says yes: `colab_render/colab_render.py approve WORK_FOLDER`, then the same render command with `--quality final`.
6. After the last shot: `colab_render/colab_render.py stop`. An idle GPU uses up the free allowance.

Defaults suit Shorts: 1080x1920, 30 fps, PNG frames, H.264. For anything else pass `--size scene` and `--fps scene`, or values. The tool stops with a message when the scene differs from the defaults.

## Rules

- Exit code 75 means that Colab ended the machine. Finished frames are safe; run the same command once more. If Colab then refuses a GPU, stop and tell the user. Do not loop, switch accounts or work around the limit.
- Never pass `--allow-paid` or `--skip-preview` unless the user said so for this render.
- Pass `--autoexec` only for `.blend` files made in this project.
- Report the GPU and times that the tool printed. Never say that a render worked without the finished file.
- If the tool says "Not signed in", ask the user to run `colab sessions` in a terminal. Never ask for the code or the login.
- Do not use `colab ssh`: the free tier forbids it. The `colab-mcp` server is for a notebook open in the user's browser, not for rendering.
- Leave alone any Colab session whose name does not start with `blender-render-`; it is the user's own.
