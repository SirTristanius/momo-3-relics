# Momo & the Three Relics — notes for Claude

A single-file voxel action-adventure game: `index.html` (~630 KB, no build step, no dependencies).
Open it in a browser to play. Everything — models, levels, renderer, audio, UI — lives in that file.

## House rules (from the owner — always follow)

1. **Always update the models.** Whenever something new is added (enemy, boss, weapon, armour, door, prop…),
   also add or update it in the **Models** view and the **Lineup** view.
2. **Every level map must be unique.** Never copy or reuse the layout of another level.
3. **Leave Petal Meadow (level 1) alone** unless explicitly asked to change it.

## Layout of index.html

- Two `<script>` blocks. Block 0 is the game; block 1 is the no-scroll layout / pixel scrollbars / panel fitting.
- After every edit, syntax-check both blocks:
  ```bash
  python3 -c "import re;s=open('index.html').read();[open(f'/tmp/b{i}.js','w').write(m) for i,m in enumerate(re.findall(r'<script>(.*?)</script>',s,re.S))]"
  for f in /tmp/b0.js /tmp/b1.js; do node -e "new Function(require('fs').readFileSync('$f','utf8'))" && echo ok; done
  ```
- Functions are global; `let`/`const` are not reachable from page.evaluate — use the `window.__vox` hooks
  (`G`, `SAVE()`, `pick(id,anim)`, `cam`, `dims()`, `gget`, `AR()`, `MX()`, `setMode`, `setLight`…).

### Models
- Build voxels with `V(x0,y0,z0,x1,y1,z1)`, `put(v,x,y,z,col,glow)`, `box()`, then
  `part(name,vox,pivot,parent,{noise})` and `model(name,kind,height,parts,{cat,info,anims,lights})`, registered with `reg(id,…)`.
- Part voxels are in model coordinates; the pivot is only the rotation centre (build geometry where it should sit).
- Lights: `[x,y,z,colour,radius,partIdx]`. Poses dispatch on `m.kind`; `S(part,rot,trans,scale)`.
- Weapons: `buildWeapon(id)`, bounds `V(-6,-6,-11,6,6,14)`, blade along +z, hammer heads along y.

### Levels
- `loadLevel` sets `LL`/`LW` per level; routes are lists of `[x,z,h,r,kind]`, branches in `BRANCHES[lvl]`.
- Level Features system `LF` (`LF.defs[lvl]`): doors, levers, plates, mazes, platforms, crumbling floors, pads,
  lock-ins, rooms, cracks, chests/blueprints, cages, NPCs, quests, hearts, bramble ring.
  `LF.build` after `buildLevel`, `LF.spawn` at end of `newGame`, `LF.pre/post` in `gameStep`.
- Doors clear their doorway cells and carve a forecourt (`court`, `courtW` per door). After changing doors run
  `tools/door_bypass_check.py` so no forecourt opens a way around a locked door.

### Rendering & settings
- WebGL renderer with a software fallback (`SOFT`). Particles are drawn in one batch (`ptBatch`).
- Graphics quality `GQ` = high/med/low via `GQS` (resolution, lights, halos, shadows, view distance, particles,
  fireflies, single-colour water). Settings object `SET` (music, volumes, shake, panels) saved in localStorage
  (`momo3d-set`, `momo3d-gfx`). Esc opens the pause/settings box.

### Run save (progress inside a world)
- `RUN` (also `window.RUN`) keeps one snapshot per world in localStorage `momo3d-run`: position, hearts, gems, keys,
  checkpoint, killed enemies and boss health, picked-up gems, opened chests, doors, levers, mazes, solved plate
  sequences, cracks, items, thorn hearts, cages, quests, carts, loot on the ground, portal/vault.
- Saved every 1.5 s while playing (only when standing on solid ground, not riding/flying/swimming/on a moving
  platform), and on pagehide. Entities are matched by spawn order (`G.n0` = counts at the end of `newGame`), so keep
  `newGame`/`LF.spawn` spawn order deterministic. Ambush enemies are tagged `e.wv` so they can be respawned.
- `RUN.enter(lvl)` runs at the end of `newGame`. `RUN.wantPos` (set by Continue) also restores the position;
  travelling by the orb restores the world but starts you at the village. Bosses keep their health but wait in
  their arena. Restart and winning a world clear its save.
- Doors, mazes and cracks set `LF.dirty`; `newGame` then reloads the level so replays start from clean terrain.
- When adding new per-level state, add it to `RUN.snap` and `RUN.apply`, then run `tools/run_save.py` (`LVL=1..5`).

### Bosses (selection)
- Mossjaw the Bog Wyrm (Thornwood): 60 HP, hittable whenever his head is up (`wyUp`, `tgtXZ`), double damage while stuck after a lunge.

## Testing

Playwright + Chromium (headless). Scripts live in `tools/`; screenshots go to `shots/` (git-ignored).
Set `CHROME=/path/to/chrome` to use a specific browser, otherwise Playwright's bundled Chromium is used.

- `tools/regression.py` – loads every world with several weapons, reports page errors.
- `tools/doors_open.py`, `tools/keydoors_walk.py` – every door opens and can be walked through.
- `tools/door_bypass_check.py` – reachability with all doors closed (set `BASE=path/to/old.html` to compare).
- `tools/run_save.py` – save mid-world, reload, Continue: position, boss health, doors, chests… come back.
- `tools/mossjaw_fight.py`, `tools/settings_box.py`, `tools/loadout_stability.py`, `tools/water_load.py`,
  `tools/gates_shots.py`, `tools/door_models.py`, `tools/lineup_shot.py`, `tools/weapon_still.py`.

Tips: call `ov(null)` after `newGame`; set `G.state='paused'` before screenshots; `window.__camHook=c=>{…}` overrides
the play camera; `gameStep(1/60)` advances the game deterministically.
