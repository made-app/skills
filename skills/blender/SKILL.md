---
name: blender
description: Block out a shot in the person's own Blender with Made, stage and animate the camera, and film it with Seedance. Use when someone wants previs, a blockout turned into a finished film, or a camera move they design in Blender. Needs the Made for Blender add-on connected (blender action status).
---

# Filming a Blender blockout with Made

Made for Blender lets you work in the person's own Blender. You build a blockout: simple shapes standing in for the real things, a camera and its move, a frame range. Made renders that as a flat-shaded previs and Seedance films it: the finished shot follows the previs's camera move, framing and timing, and every stand-in becomes what you said it is. Everything in Blender is free; only filming spends, in credits from the person's Made balance.

## Workflow

1. **Check the connection.** Call `blender` action `status`. If Blender isn't connected, relay the setup steps and wait. If it is, read the scene: frame range, fps, film length, shape, camera, objects.
2. **Plan the shot.** One idea per shot: what happens, where, the camera move, the length (4 to 15 s) and the shape (16:9, 9:16, 1:1, 4:3, 3:4).
3. **Block out** with `blender` action `edit`: the ground, the set, the subjects, each at its real size, with `film_as` and a distinct, muted color. Send many ops in one call.
4. **Place and animate the camera** (`set_camera`, then `keyframe` with `object: "camera"` at the first and last frame), and animate anything that moves.
5. **Set the length** with `set_timeline`.
6. **Look.** `blender` action `look` at the first frame, the last frame and anywhere the move turns. Fix the framing before you spend anything.
7. **Quote, ask, film.** `blender` action `film` with `get_cost: true`, tell the person the price, and film once they agree (below).
8. **Follow up.** `job_status` with the job id. The finished film lands in Blender by itself, in the 'Made Films' scene's Video Sequencer; tell the person where to find it.

## Blockout craft

- **Real-world sizes, in meters.** Blender is Z-up and -Y faces the default front view. `dimensions` are X (left to right), Y (depth) and Z (height), and `on_ground: true` rests a shape on the ground at `location` z.

  | thing | dimensions [X, Y, Z] |
  | --- | --- |
  | adult standing | [0.5, 0.3, 1.75] |
  | child | [0.35, 0.25, 1.2] |
  | car, driving left to right | [4.5, 1.8, 1.4] (toward the camera: [1.8, 4.5, 1.4]) |
  | bus | [12, 2.5, 3.2] |
  | bicycle | [1.8, 0.6, 1.1] |
  | medium dog | [0.9, 0.3, 0.6] |
  | door | [0.9, 0.05, 2.1] |
  | table / chair | [1.6, 0.9, 0.75] / [0.45, 0.5, 0.9] |
  | one-storey house | [10, 8, 5] |
  | street lane | 3.5 wide |
  | bottle / phone / mug | [0.07, 0.07, 0.25] / [0.075, 0.008, 0.15] / [0.08, 0.08, 0.1] |

  Wrong scale shows: a 3 m person makes a toy car, and the film follows.
- **Every shape is a stand-in, so say what it becomes.** `film_as` is concrete and visual: "a woman in a camel trench coat", "a red 1960s sports car", "a wet cobblestone street", not "person" or "car". Give the ground and big set pieces a `film_as` too. `blender` action `status` lists the shapes that don't have one yet.
- **Distinct, muted colors.** The film request names each stand-in by its color ("the red cube 'Car' is…"), so give every stand-in its own color family, muted but clearly colored: red `#a8453b`, orange `#b5673a`, yellow `#b89a3e`, green `#6f9a5b`, teal `#3f8a86`, blue `#4d6fa8`, purple `#7a5a9e`, pink `#a35a78`. Keep the ground neutral (`#6b6b6b`) and different from every subject. Colors too grey to name (like `#7f9a74`) read as "grey".
- **Simple, readable shapes.** Shapes read by silhouette and color in the flat-shaded previs: a cube for a car or a building, a cylinder or a cube for a person, a cone on a cylinder for a tree, a big plane for the ground. Leave space between subjects so they don't merge. Lighting in the blockout doesn't carry into the film; put the light in the prompt (time of day, where it comes from, the mood).
- Name objects for what they are ("Car", "Hero", "Street") so later ops and keyframes can find them.

## Camera language

- **Lens (mm):** 24 wide (establishing, big spaces), 35 natural (walk-and-talk), 50 normal, 85 tight (faces, products), 135 compressed (long lens, background stacked up).
- **Height:** eye level is about 1.6 m. Low (0.3 to 0.6 m) makes a subject heroic or a car fast; high looks down on the scene.
- **One clear move per shot**, keyed at the first and the last frame (and any turn in between):
  - push-in: same `look_at`, the position moves toward the subject;
  - pull-out: the reverse, to reveal the place;
  - orbit: 3 to 5 keys on a circle around the subject, `look_at` on the subject, `interpolation: "LINEAR"` for a steady speed;
  - tracking: move alongside the subject at its speed;
  - crane: raise the camera while it keeps aiming at the subject;
  - locked-off: one key, and let the subjects move.
- `LINEAR` keeps a constant speed; the default `BEZIER` eases in and out. Speeds should be real: a car at 50 km/h covers about 14 m a second, a person walks about 1.4 m a second.
- Keep the subject in frame on the first and last frame, and check both with `blender` action `look`.

## Length and shape

- The film is (end − start + 1) / fps seconds, rounded to whole seconds, 4 to 15. 24 fps is simplest: 96 frames make 4 s, 120 make 5 s, 240 make 10 s, 360 make 15 s. `set_timeline` with `fps: 24, seconds: 5` does the math.
- The shape follows the render size: 1920×1080 films 16:9, 1080×1920 films 9:16, 1080×1080 films 1:1. Other sizes snap to the nearest shape (`blender` action `status` warns). `blender` action `edit` doesn't change the render size; ask the person, or with their permission use `blender` action `python` (`bpy.context.scene.render.resolution_x, bpy.context.scene.render.resolution_y = 1080, 1920`).
- Longer shots and higher resolutions cost more; `seedance_2_0_mini` costs about a third of `seedance_2_5` and suits drafts (480p/720p).

## Quote, ask, film

1. `blender` action `film` with `get_cost: true` (and the `engine` and `resolution` you plan to use). It's free and returns `cost`, the price in credits, and `cost_cents`, the same price in cents (ten to a credit).
2. Tell the person the price in credits ("8.4 credits", never `cost_cents` as credits) and what it buys: engine, resolution, length, shape. Wait for a clear yes.
3. `blender` action `film` with the `prompt` and `max_cost_cents` set to that `cost_cents`. Quote again after changing the length, engine or resolution.
4. If Blender refuses (spending switched off, or the price is over the person's per-call limit), nothing was spent: relay what to switch on or raise, and call again once they have.
5. Film once per approval. If a film call ran out of time, look for the new video job with `list_assets` before filming again.

**The prompt** describes the finished shot in words: who and what everything is (matching the `film_as` lines), the place, the light, the action, the mood. The previs carries the camera move and the timing, and the add-on already tells Seedance which stand-in is which, so don't describe shapes or blockout colors. `look` sets the finish: `film` (photoreal cinematic, the default), `documentary`, `commercial`, `anime`, `animation`, `clay`, `vintage`, `noir`.

## References and media

- Up to 9 reference images (`references`, in order `@Image1` to `@Image9`) keep a character, product or place consistent. Make one with `generate` (a character sheet, a product shot, a style frame), bring it in with `blender` action `import`, and pass its Blender image name as `image`. Seedance refuses photos of real people as references; stylized characters, products, places and art styles are fine.
- `blender` action `import` brings generated or uploaded media into Blender: an image on a stand-in (`apply_to`, a billboard or a screen) or as a reference plane (`as_plane`), a video into the 'Made Films' edit, or music and voice from `generate` as a sound strip at a `frame`.
- `blender` action `python` runs Python in Blender for what `blender` action `edit` can't do (lights, materials, modifiers, render settings). The person has to allow it and usually approves each run, so prefer `blender` action `edit`.
