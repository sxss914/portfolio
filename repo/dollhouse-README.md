# Dollhouse Clue: a cosy co-op mystery

A small 2-4 player co-op deduction game set inside one realistic, inspectable
six-room dollhouse. The miniature scenery is the point: assets authored in
Blender through Blender MCP, PBR materials, custom fabric/dust/glass shaders,
warm baked lighting with a few real-time accents, tilt-shift depth of field, and
rendering in Three.js from glTF/GLB assets.

## Scope

**Public scope.** Six rooms - parlour, hallway, kitchen, dining room, study and
bedroom - each with a stable id. Players orbit the cutaway house, focus a room,
open hinged facade panels, and rotate/zoom clue objects in inspection mode.
Clue discoveries, short notes and exclusions are shared on a common board;
players make suggestions and confirm accusations unanimously against three
shared attempts. One authored mystery, 5-6 suspects, data-driven JSON cases and
a single solution supported by the available clues. Co-op runs peer to peer over
WebRTC with a small hosted signalling relay, room codes and 2-4 players. CC0
textures only, with credits and provenance.

**Out of scope.** Native mobile or console builds, matchmaking servers or
accounts, live-service features, procedural case generation, voice chat,
monetisation, more than one house, photogrammetry capture rigs and VR.

**Definition of done.** A friend opens the play URL, joins a room code with a
second player, explores the dollhouse, inspects clue objects close up, shares
notes, and solves the authored case together in under 30 minutes, at a stable
frame rate on a recorded mid-range laptop. Real people perform the art reviews
and the two-device co-op playtests; their sign-offs are never fabricated.

## Layout

| Path | What belongs there |
| --- | --- |
| `blender/` | Blender scenes and the MCP-driven build scripts that author the house and props. |
| `assets/` | Exported glTF/GLB files, CC0 textures, and the export conventions and per-prop budgets. |
| `runtime/` | The browser runtime: Three.js scene assembly, materials and shaders, camera and depth of field, co-op networking. |
| `cases/` | The authored mystery as data: suspects, rooms, items, clues and the solution. |
| `docs/` | The brief, PRD, interfaces, verification rules, task contracts and art direction. |
| `.plan/` | Checks and the normalised task list. Nothing here is game content. |

Each directory carries a short README stating what belongs in it and what does
not. This scaffold intentionally contains no game features: the directories are
declared and explained, not filled in.

## Status

Planning scaffold only. Tasks are proposed as public bounties and are not funded
by this repository's contents; implementation arrives task by task.

## Running the checks

```sh
npm test          # node --test .plan/checks
```
