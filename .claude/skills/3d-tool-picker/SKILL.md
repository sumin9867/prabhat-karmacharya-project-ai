---
name: 3d-tool-picker
description: "Decides whether a 3D task should be done in Three.js or Blender, then does it with that tool. Use at the start of any 3D request that does not name a tool: making a scene, model, prop, vehicle, terrain, effect, animation, render, video or game feature."
---

# Three.js or Blender

Choose the tool yourself. Do not ask the user which one to use unless the last section says to.

## Decide

Take the first rule that fits.

1. **The user names a tool.** Use it.
2. **The result runs in a browser or reacts to input** (game, website, interactive viewer, HUD, controls): Three.js.
3. **The result is a finished image or video file** (still render, cinematic, animated clip), or a `.blend` file: Blender.
4. **The result is part of the jet game:** Three.js, written procedurally. This covers terrain, ocean, sky, clouds, particles, lighting, shaders, sound and simple shapes.
5. **It is one game prop that code cannot make well:** Blender, exported as `.glb`, then loaded in Three.js. All of these must be true:
   - it is seen up close or is central to the scene
   - it needs sculpted or organic shapes, detailed hard-surface modelling, hand-made UVs, baked textures or a rig
   - a procedural version would look clearly worse
6. **Anything else:** Three.js.

| Request | Tool |
|---|---|
| "Add an ocean with waves" | Three.js |
| "Make the jet fly with the keyboard" | Three.js |
| "Add trees and rocks to the terrain" | Three.js, instanced |
| "Make a detailed cockpit" | Blender to `.glb`, then Three.js |
| "Render a mountain scene as a video" | Blender |

Say the choice and the reason in one sentence, then start. Example: "I'll use Three.js, because this has to run live in the game."

## If it is Three.js

- Follow the project's `CLAUDE.md` and use the matching `threejs-*` skill.
- Check the `threejsresources` MCP before using an unfamiliar API.

## If it is Blender

- **Repeatable prop or export:** run a Python script without opening the window. This works even when the Blender MCP is turned off.
  `/snap/bin/blender --factory-startup -b --python-exit-code 1 --python script.py`
- **Work the user wants to watch or adjust:** use the Blender MCP. It needs Blender open and `blender` turned on in `/mcp`. If its tools are missing, use the script route or tell the user what to turn on.
- Before changing an open scene, check what is in it. Do not delete or overwrite the user's work. Save to a new file.
- Do not use paid generators or paid cloud rendering unless the user agrees to the cost. Heavy renders can go to a free Colab GPU: see the `colab-render` skill.

For a game prop:

1. Build it at real scale in metres, with rotation and scale applied.
2. Keep the polygon count as low as the viewing distance allows.
3. Export to `public/models/<name>.glb` with `bpy.ops.export_scene.gltf(filepath=..., export_format='GLB', export_apply=True)`. The exporter converts Blender's Z-up to the Y-up that Three.js uses.
4. Keep the script or `.blend` file so the prop can be rebuilt.
5. Load it with `GLTFLoader`, and dispose of its geometry, materials and textures when it is removed.

## When to ask

Ask one short question only when the choice changes what the user receives and the request does not settle it, such as "make a 3D jet" with no sign of whether they want a game object or a rendered picture.

This skill chooses a tool. It is not a reason to start building when the user is only setting up or asking a question.
