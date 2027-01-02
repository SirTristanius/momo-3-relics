# Momo & the Three Relics — notes for Claude

A voxel action-adventure game in plain HTML/JS (no build step, no dependencies). Open `index.html` to play;
open `models.html` for the model viewer (Diorama, Lineup, Models, with a Sunny/Torchlight switch).

## House rules (from the owner — always follow)

1. **Always update the models.** Whenever something new is added (enemy, boss, weapon, armour, door, prop…),
   also add or update it in the **Models** view and the **Lineup** view.
2. **Every level map must be unique.** Never copy or reuse the layout of another level.
3. **Leave Petal Meadow (level 1) alone** unless explicitly asked to change it (only its village got the old quarter with the ruins).
4. **The owner decides, Claude builds** ("I am the brain, you are the muscle"). Always ask before design decisions: new or changed looks, moves, animations, characters, attacks, level ideas. Bugs are fixed without asking.

5. **`RULES.md` holds the rules for every part of a level (sizes, playtime, map, foes, bosses, arena, movement, effects, weapons, music, sound, menus) and the question formula.** Read it before designing anything; ask with that formula (place + thing, what it is now with a number, one decision, best choice first).
   Size limits (owner): mini boss 6 blocks (Tuskbreaker 7.5, `FR.JS`), boss 9, last form of a final boss 13; a hero is 2. Rules marked (you) were confirmed by him; old worlds: list what breaks a rule, ask, then change.
   Checked on Dec 26, his answers: Matriarch, Prismarch, Sirocco (10–11 blocks), Rimefang (10) and the Frost warlock (5) **stay as they are**; worlds 2–6 now have 4–5 checkpoints: `CPKEEP` lists which places keep their flag, the others are quiet (`G.fps`, no flag, only the return point `G.fp` after a fall into a pit; braziers there stay);
   groups attack together: `packCall` (wolves, goblins): the first one calls all others near the hero, .25 s apart, then a pause of 2.6 s. Emberforge: `CPKEEP[7]`, five flags.

## Index of the models

`INDEX` in `js/momo.js` is the one list that says where every model belongs. The index window in **Models**, the rows in **Lineup** and the weapon picker all come from it
(sections by kind, inside a section by world 1..7 or by weapon stage; Lineup has two columns; owner's choice: enemy variants stand in **Enemies**, right after their original). **Every new model needs its place there** (and its width in `LWID` if it is wider than 22);
otherwise it appears under "Not sorted yet". `tools/index_check.py` must print PASS.
**Sections are kinds of things, never worlds** (owner: "Why are there sections like frostbite peaks???"). The models of the loading flight (`tr_*`) stand in the same sections with "· planned" in the name; when a world gets its real foes and boss, they go into Enemies / Bosses and the planned one leaves.

**Navigation in Models** (owner rejected in turn: a wall of buttons with one endless scroll row, then ◀ ▶ pickers with a pop-up: "now I have to spam the arrows"): the index is **docked** beside the 3D view (`#midx`, functions `ix*`; below it on phones) and stays open.
Eight groups (`IGRP`) on top, all models of the chosen group below, **one tap per model**; a search over everything; heroes get a second tab for their weapon; – hides it, "Index" brings it back. The canvas shrinks beside it (`.stage.dock`, `--dw`/`--dh`, `resize`).
A new section needs its group in `IGRP`, or it lands under "Other".

## Files

- `index.html` – the game page (`<html data-app="game">`): Play only. Lighting is set by each level (`setLight` in `newGame`).
- `models.html` – the model viewer (`<html data-app="viewer">`): Diorama, Lineup, Models and the Sunny/Torchlight switch.
  **Never publish `models.html` to the public artifact** and never link to it from the game: players must not see the
  3D models. Publish only `index.html`, `css/` and `js/`.
- Artifacts: the game is the public artifact "Momo and the Three Relics" (slug 2a20c2a9-8536-4fc7-aa41-8a3dca5af719).
  The model viewer is a separate private artifact "Momo and the Three Relics: 3D models"
  (slug 3dd25969-9603-4854-8cf9-fae8059498d1): publish `models.html` there as `index.html` (without the Play link),
  plus `css/` and `js/`. Update both after model changes.
- `css/momo.css` – all styles. `js/stage.js` – shared page markup (stage, HUD, menus), written in place by both pages.
- `js/momo.js` – the whole game and viewer code (models, levels, renderer, audio, UI). `APP` is `'game'` or `'viewer'`;
  the viewer builds the floor and diorama, the game skips them. Header elements (`#views`, `#lights`, `#gfx`) exist on
  only one page, so guard them.
- `js/sound.js` – all music, ambience and effects (WebAudio synthesis, no files), loaded before momo.js.
- `js/detail.js` – toolbox for detailed objects; `js/props.js` (`window.DRESS`) – details of the old village props (cottages, smithy, well, lamp, torch, tent, huts, lodge, cabin, sled, cauldron, brazier, cart, chests): `model()` calls `DRESS[name]` before meshing; parts `sw* spx/spy* sm* fl* wv*` are moved by `DRESS.pose`. Both on both pages, before depths.js.
- `js/village.js` – the old village (see below), `js/depths.js` – machines of Emberforge; both on both pages.
- `js/layout.js` – no-scroll layout / pixel scrollbars / panel fitting.
- After every edit, syntax-check the scripts:
  ```bash
  for f in js/*.js; do node -e "new Function(require('fs').readFileSync('$f','utf8'))" && echo ok $f; done
  ```
- Functions are global; `let`/`const` are not reachable from page.evaluate — use the `window.__vox` hooks
  (`G`, `SAVE()`, `pick(id,anim)`, `cam`, `dims()`, `gget`, `AR()`, `MX()`, `setMode`, `setLight`…).

### Models
- Build voxels with `V(x0,y0,z0,x1,y1,z1)`, `put(v,x,y,z,col,glow)`, `box()`, then
  `part(name,vox,pivot,parent,{noise})` and `model(name,kind,height,parts,{cat,info,anims,lights})`, registered with `reg(id,…)`.
- Part voxels are in model coordinates; the pivot is only the rotation centre (build geometry where it should sit).
- Lights: `[x,y,z,colour,radius,partIdx]`. Poses dispatch on `m.kind`; `S(part,rot,trans,scale)`.
- Weapons: `buildWeapon(id)`, bounds `V(-6,-6,-11,6,6,14)`, blade along +z, hammer heads along y.

### Heroes
- `HERO` (rules), `HB` (body palettes `MOMO`, `ROOK`, `RUSTY`), `HTXT` (texts). Order on the choose screen, in the start card and in the pause box is the order in `HERO`. **A new hero needs an entry in all three**,
  plus `LF.CLIMB`, a `.sw.<id>` colour, a button in `#choose` (stage.js), a spot in `tutSetup` and the Models/Lineup lists.
- Heroes can be switched any time (`setHero`, start card `#hsw1`, pause box `#hsw2`); progress and gear are shared.
- Momo glides, Rook double jumps, Rusty throws a chain hook (`hookStep`, `hookAim`, `p.hk` = states out → pull/yank): jump again in the air. Best target in the held direction: a foe (small ones are dragged to him and
  stunned, big ones and bosses pull him in for 3 damage and a bounce), else a ledge up to 9 blocks from the take-off point and at most 2 blocks higher, else a short swing. 1.2 s cooldown, but never over a pit or water.
- The hook is a **burning chain** (owner's choice, "heavy and brutal"): `p.hk.st` = wind (swings it over his head, 0.24 s) → out → pull (0.08 s braced against the chain, then he speeds up and lands hard) or yank (the foe flies in an arc and is slammed at his boots).
  Drawn by `hookDraw` from `rhook` + up to 22 `rlink` (kind `chn`, turned with `inst.rx/rz`), poses in `posePlayer`; the viewer anim `Hook` uses the parts `cw` (circling chain) and `cn` (flying chain). `tools/hook_film.py` films it.
- Rusty's look: hollow rusted armour, one burning eye, one whole and one broken horn, huge left shoulder, fire in the chest cage (part `coal`). `after` draws these over the equipped armour (every new hero should keep
  something visible over armour), `more` adds parts; `pose()` makes him broader. The first idea, Dilla the armadillo, was rejected by the owner as too weird: heroes should be dark or classic fantasy, and clearly different from Rook.
- **Rusty and big weapons** (owner): hammers, scythes and spears with ONE hand: `oneHand(I,o)` runs after every pose of his, throws the left hand back as a counterweight and turns the body; the scythe rests on his shoulder. No daggers: `noWep`, `wepFit` (takes his last other weapon, Momo and Rook get their daggers back), button "Too small for Rusty".
- No hero may jump higher than Rook or much further (9.4 blocks). `tools/hero_moves.py` measures height, reach and all pits on the main paths, and tests the hook and the hero switch;
  `HERO=rusty` works for `regression.py`, `ult_fair.py` and `frost_play.py`.

### Levels
- `loadLevel` sets `LL`/`LW` per level; routes are lists of `[x,z,h,r,kind]`, branches in `BRANCHES[lvl]`.
- Level Features system `LF` (`LF.defs[lvl]`): doors, levers, plates, mazes, platforms, crumbling floors, pads,
  lock-ins, rooms, cracks, chests/blueprints, cages, NPCs, quests, hearts, bramble ring.
  `LF.build` after `buildLevel`, `LF.spawn` at end of `newGame`, `LF.pre/post` in `gameStep`.
- Doors clear their doorway cells and carve a forecourt (`court`, `courtW` per door). After changing doors run
  `tools/door_bypass_check.py` so no forecourt opens a way around a locked door.

### Natural terrain (not in Petal Meadow)
- `roughChunk` (in `buildChunk`, visual only): exposed faces of natural block types (`ROCKT`) get clustered pockets and
  lumps (`rnz` noise), top rims get chipped and wall tops get small heaps. Collision stays on the block grid.
- `roughTerrain` (in `loadLevel` after `LF.build`): off-route wall columns get jagged tops, only ever raised; rooms,
  mazes, doors, platforms, pads, the ring, the shaft and trees are left alone (`natKeep`).
- `erodeEdges` (after `roughTerrain`): no sheer straight drops. Rock behind every cliff foot (a walkable cell or water
  with a neighbour 3+ higher; never pits) is lowered by distance from the foot: 1 above the floor at the edge, then
  rough noisy steps up to the old top; ~20% stays as steep crags. Never touches the path corridor (CELL d ≤ r+0.5),
  door flanks, mazes, platform paths (+2), pad targets, the ring, the shaft, cracks or trees (`natKeep(false,true)`).
  Every eroded column is marked in `ERO` and fenced from its surface: the slopes are scenery, never a new path.
- Maze walls are 3–5 blocks high (`LF.mzh`); the outer wall steps down to 2–3 beside entrances and rises to meet higher
  ground outside (`m.hb`). Every maze wall (A, B and #) is fenced from its top, so none can be walked on. Dunes feature walls/floors are sand.
- Nothing should look built unless it is a building: keep new walls, mazes and pits natural.

### Frostbite Peaks (world 6, THEME `frost`)
- Everything specific to the level sits in one block of `js/momo.js` between `===== FROSTBITE PEAKS =====` and `===== end of Frostbite Peaks =====`
  (`ROUTE6`, `BR6`, `frostCell`, and the object `FR`, also `window.FR`). The level is 96×476 and uses `LH`=34 (all other levels 22).
- Journey: Snowhollow → pine ridge → sled run (`sled`, crevasses `FR.GAPS`) → frozen lake (beacon 1 to the west) → frozen falls (zigzag cascades) →
  ice cave (`icecave`, `cavern`; east room `FR.R1` sliding blocks opens gate `g_cave`; west room `FR.R2` light beam opens `g_bea` → beacon 2) →
  Nils behind a melting wall → Howling Den lock-in (door key) → Frosthold (`FR.FORT`, key door `camp`, yard with frost jets, hot spring to the rampart →
  beacon 3, melting wall into the hall, Tuskbreaker, seal `g_jarl`) → avalanche slope (`aval`, shelter rocks `FR.rocks`) → Frost Gate → arena [46,449].
- `FR.stamp` (end of `buildLevel`) builds falls, puzzle rooms, fortress and rocks; `FR.keep` rects keep erosion away from them. The camera is fixed and looks
  towards +x/+z: walls on the −x/−z side must stay low (≤4), walls on the far side may be tall.
- `FR.def` = `LF.defs[6]`; `FR.setup` (props, sled, puzzles, in `newGame`), `FR.late` (collision boxes, after `LF.spawn`), `FR.post(d,struck)` per frame
  (cave light mix, fire on the weapon, sled prompt, puzzles, icicles, jets, avalanche), `FR.ride` sled, `FR.snap/load` puzzle state in the run save (save version 2 for world 6).
- Ice and fire (`FR.fireIce`): only ice with **glowing cracks** (block 56) and **loose ice** melts. Loose ice = pillars in the ice cave and ice spires near the path (`FR.findIce`, `F.loose`, melted ids `F.im` in the run save); it drops gems.
  Old ice (35/51/53/54) only hisses and shows a hint. Glowing walls melt from a hit within 20 units in any direction, or with E. `tools/loose_ice.py` tests it.
- Fire: strike a brazier or press E → `G.fr.fire` `FR.FT` = 18 s, shown as the flame bar `#firew` (in place of the frost meter); Ember Fang and Comet bow always melt. Melting walls are `cracks` with `melt:1` (block 56). `LF.meltGo/meltStep` take the blocks away in five waves. Keep a brazier near every ice wall.
- `L.cracks`: `k.y` = world height, `k.by` = block row. Mixing them up once left every cracked and ice wall standing although the message said it was open: test the blocks (`tools/cracks_open.py`), not the flag.
- Blocks 51 ice brick, 52 slabs, 53 falls ice, 54 deep cave ice, 55/60 cave floor, 56 melting ice, 57 avalanche snow, 58 sled track, 59 frost jet grate (`FR.block`).
- Enemies: `wolf` (`FR.wolf`: circle, one leaps at a time via `G.fr.wolfT`; jointed legs, spine `hip`, `neck`, two-part tail; `I.wp` = gallop phase, `I.bank`, `I.look`; the jaw carries a throat so it never floats),
  `fmage` = the **Frost warlock** (`FR.mage`: armoured, floats, slow heavy pulls `I.mt`; Slam = spikes racing along the ground, three lines below half health; Shards = his six floating shards; Ring; no teleport). Poses in `FR_POSE`, models in `FR.modelsG`.
- Mini boss **Tuskbreaker** (id `jarl` in code and saves; replaced the walrus Jarl Brumtusk, whom the owner rejected): a half-frozen frost giant raider with a ship's anchor. Owner's choice: heavy first, wild below half health.
  AI `FR.jarl` (idle, sweep, throw, slide → dizzy, flop = leap and slam, rip = anchor in the floor → `slab` hazards, `burst` = the change at 50 %: armour parts `a0..a5` vanish (`I.bare`), `f_plate` pieces fly, glowing cracks (`alt` meshes),
  `FR.hallBreak` topples the four pillars and cracks the floor, icicles fall, **five** wolves). In fury he gallops on all fours (`Run`) dragging the anchor. `FR.hallFix` undoes it all for a retry. The ultimate waits until `e.raged`.
  Poses `FR.tbPose` from key poses in `TB.F` (`TB.R0` heavy base, `TB.W0` wild base, `TB.kf` blends); the chain is `FR.tbChain`. `tools/tusk_film.py` films every attack (`RAGE=1`, `ST=rip`).
- Blocks: 33 snow over rock, 34 frost rock, 35 glacier ice (slippery), 36 packed-snow trail, 37 thin lake ice (cracks), 38 snow step (`frostBlock`).
  Trees -40 snowy pine, -41 frost boulder, -42 ice spire, -43 frozen dead tree, -44 snowdrift (`frostTree`).
- Mechanics (`frostStep`, `G.frost`): frost meter (`coldAdd`, warmth from `G.warm` braziers, lit beacons and the village; at full cold you lose
  a heart every ~3 s), blizzards (calm → warn → bliz; wind pushes you unless a block is upwind = shelter), thin ice 37 cracks after ~1.25 s
  standing still and refreezes after 10 s, icy water chills fast. Ice (35/37) makes `p.ice` → low acceleration. Full Rimeguard set (`rime`) = no cold.
- Frost Gate (door kind `frost`, model `frostgate`) melts when all three `beacons` (LF `S.beacons`, strike or E) are lit; saved in `RUN`.
- Enemies: `yeti` (`stepYeti`: snowball orbs `m:'snowball'`, ground slam), ice bat = `spawnEnemy('ibat')` → bat with `e.ice` (drops icicle haz `ice`).
  Yeti model: hunched ape (hump with ice crystals, knuckled fists, tusked `jaw` part child of head); pose kind `yeti` knuckle-walks, chest-beats in Idle.
  Ice bat model `icebat` has its own kind `ibat` (not the shared `bat` pose): jointed wings `wl`/`wl2`, `wr`/`wr2` (outer folds on the upstroke), feet `ft`.
- Boss Rimefang (own design, not a wyrm; rebuilt because the owner found him a weakling): enemy `rime`, model `rimefang` (kind `rime`): a huge hunting dragon in **glacier armour**, twelve pieces `pl0..pl11` that crack (alt mesh) and break off
  one by one (`inst.plates`, 12 = whole; the helmet goes last). Jointed: neck > neck2 > head > jaw, `leg??` > `sh??`, wing arm > hand, tail1..4. Pose fields `low` (prowl), `snap` (−1 coiled … 1 strike), `wsl` (−1 wings up … 1 slammed).
  Extra attacks `snap` (2/3/4 bites in a chain) and `wslam` (both wings crash down, frost waves). `tools/rime_film.py` films him (`ST=snap`, `HP=.5`). AI `stepRime`: ground (stalk, charge → smashes pillars → dazed, breath sweep
  that freezes the floor via `rimeFreeze`/`G.rimeDirty`, stomp spike lines, tail spin, wing gust + blizzard `G.rimeBliz` + icicle rain) and air
  (takeoff, fly, strafe, swoop, land; 12 hits in the air `airHits` = crash).
  Attacks: Glacier Rush (marked line, spike trail `rimeSpike`, chains 1/2/3 charges per phase `e.ck`), Frost Breath (inhale `I.inh`, cone fx `fbreath`,
  phase 2+ the swept line `e.bl` erupts), Glacier Quake (jumpable frost waves `rimeWave` → `G.rings` model `fwave`, one per phase, + spike lines),
  Tail Mace (reach ring, `farc` sweep, mace slam), Blizzard Wings (pulsed push + `snowball` shard fans), Avalanche Roar (phases 2–3: icicle spiral arms + wave),
  air: frost bombs (haz `fbomb`, arcs from the mouth), strafe with marked line + spike line, swoop dive with impact spikes; landing impact `I.impT`. Ice cracks use `fcrack`. Phases at 66%/33%. Arena r22 at [46,449] with interior
  ice pillars `A.ip` (cover from breath, `rimeBlocked`; destroyed by `rimeSmash`). Blueprint set: Rimeguard armour + Rimefang Blade (freezes foes).

- **All ice looks like clear glacier ice** (owner's choice, like Rimefang's armour): build the shape from the placeholder colour `ICEV` (`shardV` = pointed crystal), then call `glaze(v,{cell,snow,cut,tone,dark})`: big cut facets, dark blue depth,
  bright edges, snow on top; `dark(x,y,z)` paints something frozen deep inside. Palette `ICET`. All ice props and ice attacks are in `iceModelsG` (runs last in `frostModelsG`); never go back to blue noise.

### Special enemies of a world (`js/variants.js`)
- Owner's idea: the universal enemies (slime, bat, spiky burr, spark beetle, later shardling and frost warlock) get a special version in a world they suit. **Do one world at a time and ask first.** Petal Meadow keeps the originals.
- **Rules he set after three rejected tries** (new species; repainted originals; one template per species with other decoration = "they are just copies"): start every creature **from absolute scratch** ("that is why ice bat is so good"),
  "different shape but still the same feeling", a bat is still a bat. Never share a body, a face or a pose between two of them. In the game they behave like the original.
- **Left and right must match and nothing may float** (owner's complaint about the first scarab). Build one half and mirror it (`sides`, `twin`), then run `node tools/loose_parts.js`: 0 loose pieces. Speared slime and Splithusk burr are uneven on purpose (approved).
- **Crystal Hollows** (his answers): living flesh overgrown by crystals, sharp and spiky, dark stone with one bright colour, bursts into shards when beaten (looks only).
  `slime_crystal` Speared slime (green, merged balls `flesh`, one swollen eye), `bat_crystal` Bladewing bat (bright violet, both wings are fans of crystal blades), `burr_crystal` Splithusk burr (orange, five spike legs; `Walk` from afar, `Move` = rolls when the hero is near),
  `beetle_crystal` Geode scarab (gold, two antler jaws, `Fuse` uses `inst.charge`). `xt` = crystal with clean faces; each has its own branch in `VAR_POSE`.
- In the game they **replace** the normal ones in world 4: `CRYS` (size, colour) and `spawnEnemy` (`e.cry`). Slimes come only in its ambush, the burr was added to the spawn pattern. `kill` leaves the light model `shat_<id>` flying apart (anim `Shatter`; in the viewer the shards are parts `x0..x13`).
  A new world needs its own table like `CRYS`. `tools/crystal_foes.py` checks which version lives where, movement and the burst.
- **The other worlds: `js/variants2.js`** (approved Jan 1, "Put all 10 in the game"): in the game through the table `VARW` in momo.js (model, size, burst colour, sounds); `spawnEnemy` puts them in place of the normal ones, `e.vc` = the row of the table. Built only when world 2, 3, 5 or 6 is loaded first (`window.varLater`). World 6 got slime, burr and beetle in `FR.pat` (its run saves have version 3, `RUN.ver`). One colour per world, a fitting burst per world (`bits`).
  Glowroot Mine = overgrown by glowing fungus, blue (`bat_fungus`, `burr_fungus`, `beetle_fungus`); Thornwood = strangled by thorns, crimson (`slime_thorn`, `bat_thorn`, `burr_thorn`);
  Windy Dunes = cursed temple statue (`burr_statue`, three drums that turn against each other); Frostbite Peaks = furry snow beasts (`slime_fur`, `burr_fur`, `beetle_fur`; the ice bat stays).
  `W` = middle part, `T` = a pair (`nR`, `nL`), both from one half; poses in `VAR_POSE2` (`T2` moves a pair).
- **Haunted Grove** (`js/grove_mobs.js`, on all pages after grove_foes.js; his answers, Jan 1: slime, burr and shardling only; "made of the forest"; "they show their ghost"; about 30 more enemies):
  `slime_moss` Moss slime (soul: a frog), `burr_root` Root burr (soul: a hedgehog), `shard_stump` Stump mole (waits as an old stump; soul: the mole). Every joint carries two drawings: `L..` living, `x4..` = `veil` (the same body as a hollow, glowing glass shell), and `x5..` = the soul. `I.gh` switches.
  Fighting: `HG.MOB` (model, size, stats), `HG.mob`. One stronger move each in the ghost world: slime leaps onto a marked ring and leaves ghost fire, burr throws eight `g_spine` when its roll ends, mole brings up a ring of roots with its bite. Places: end of `HG.PLACE` (30).
- `tools/variant_foes.py` (`LV=`) checks which version lives where, that all move, hurt and die, and the ghost moves. Must print PASS.
- The slime's hop runs on `I.t`, which only frame() advances: in tests with `gameStep` alone add to `e.I.t` yourself.

### Weapons (each one plays differently)
- Blades: Twig = fastest combo; Ember Fang = burn (`e.burn`) on every hit, finisher is a full ring of flame; Moonsplitter = big crescent wave;
  Sunscorch Scimitar (`scimStep`) = 1 Sun Cut (wide golden `sunarc`, blinds), 2 Dune Dash (dash-slash through a line of foes, invulnerable),
  3 Solar Whirl (double spin pulling foes in, then a `sandtwister` cyclone in `G.cyc` that ends in a solar flare); hitstop on every hit;
  Rimefang = freeze on every hit, finisher raises a line of ice spikes (`G.later`).
- Bows: Pebble = charged shot; Triple Thorn = volley of 3 in a row; Comet = burning piercing arrows; Bramble = fan of arrows that root foes (`a.root`).
- Hammers: Clay = plain slam; Quake = second wider shockwave 0.28 s later; Starforge = stun; Glowroot Pick = lingering light pool that burns foes (`G.glow`).
- Spears: Ash = plain; Tide = lunge wave; Mossjaw Fang = poison; Prism Lance = lunge fires a fan of five shard bolts.
- `stepWeaponFx` runs `G.later` (delayed hits), cyclones and glow pools; `arcFoes(range,ang)` lists the foes a swing reaches.

- **Flails, scythes, daggers** (`js/arms.js`, loaded before momo.js on both pages; window.ARMS): entries for `WPN`, voxels (`build(id,P,part)`; part `L` = left dagger) and the icons of ALL weapons.
  Looks are the owner's: a dark set (rust, skull, black star, bone, souls) was rejected as "too sinister".
  **All nine were then criticised as "just expanded versions of the icons"** (`flat` drawings with thickness). They were rebuilt one type at a time as real 3D objects, asking first for every stage (look, weight, attack).
- **Flails** (`js/flails.js`, window.FLAILS, loaded after arms.js; texts and icons stay in arms.js). `FLAILS.part(id,'handle'|'ball'|'link',P)` = voxels, `CFG` = chain length, link pitch. momo.js bakes them with matrices (`FINE`, `FRM`, part option `bk`), so parts may stand at any angle.
  **PIXEL SIZE** (owner: "Look EXACTLY at what features the normal weapons have"): the first rebuild had voxels half as big as every other weapon and was wrong. Rules for every weapon, its loose parts and its effects: one voxel = one voxel of the hero (drawn at .6 in the world), never scaled;
  handle one voxel thick in two-tone stripes; pommel and collar are small crosses; 4–6 clean flat colours, light above, dark below, no noise; glowing single voxels, more with the rarity; heads about 7–9 voxels thick like the hammers.
  P's sixth argument = glass: clear ice is a mesh with `gl:1`, drawn last and see-through (shader branch `smk.x<0`), so the ember inside the star shows. The software fallback leaves out every second face.
  Stages (owner's answers): 1 `minerflail` riveted iron ball, thick iron links; **drags on the ground**; Drag and heave (hold = bigger, full = the floor cracks and a second jolt runs out). 2 `geodeflail` broken rock with violet crystals, crystal links; **swings lightly**; Shard spinner (`gshard` arrows all round, let go = slammed open, `gspk`).
  3 `icestar` Glacier Star, ice shards joined by threads of cold light; **floats**; **Orbiting blizzard** (the first attack, slow pendulum arcs, was "weak and pathetic"; his answers: floats, then hits like a mountain; snowstorm, thick trail of ice, Momo pulled along; giant spikes and the ember flaring up). Hold = the star orbits ever wider and faster (`starP`, `orbR`, `a.an` = world angle), release = `throwStar`: drifts up, hangs, crashes.
  Object `ICY` = trail `trl`, storm `bz`, spikes `spk`, fire `fl`, drawn in the game (`playExtras`) and in the viewer (`ICY.S` = scale). Frost patches `G.armF.fro` (`frostAt`), `freezeFoe` with the ice block `icecage`, `shatterIce` on the next hit of any weapon; bosses take the extra damage on every second touch instead).
  **Chain and head are a real simulation** (owner: "There is no proper chain or head gravity"): `FLAILS.Chain` = every joint and the ball are bodies with weight (stiff links, floor, body of the hero, friction); weights in `CFG` (`g`, `w`, `drag`, `rub`, `n` links at rest). Never draw a chain as a curve or a stiff piece.
  In the game `flailDraw` steps it (`F.c`) and moves the instances; attacks only swing the ball (`o.B`), the links follow. In viewer, lineup and loadout the links are model parts `k0..k7`, `kb` placed by `rigMats` (`m.rig`); attack demos give `o.fld` (swing direction) or `o.flp` (pull).
  Attack objects carry `w` (weapon id); poses branch on it. `tools/chain_test.js` checks stretch and rest. Old saves: `rootflail`/`roseflail` become `minerflail`/`geodeflail`. `tools/flail_film.py` films an attack step by step.
  Shapes: "look at Minecraft Dungeons" = one big blocky silhouette with stepped edges and few colours: draw it as rows of letters with `flat`. No thin tubes, no copied designs. `node tools/weapon_parts.js` must report 0 loose pieces.
  Icons: chunky 12x12 rows of letters (`IC`), **every weapon needs its own drawing** (a missing entry once crashed the Weapon tab; now it falls back to the twig). `lootModel` uses the same drawing.
- **Scythes** (voxels in `arms.js`, combat in the block "scythes (owner's choice)" of momo.js). His answers: first one heavy, the other two lighter and faster but not light; **marks left on the ground** and **the whole body in every swing**. Not chosen: thick cut trails in the air, freeze frames, strong shaking. Never add those.
  1 `harvest` Harvest Scythe (curved pole, two grips, worn steel, wheat): **the great mow**, hold = wind up low, let go = one huge low cut, all foes are knocked off their feet (`topple`, `e.kd`), fully wound up it goes all the way round.
  2 `sandmoon` Sickle Moon (golden sandstone, blue signs): **rising moon**, every cut leaves a glowing crescent, the third makes all of them fly at the foes. 3 `molten` Molten Scythe (black forged iron, long slim blade, glowing edge): **whirlwind mow**, hold = turn faster and faster (`molAn`), walk, draw foes in; let go = one last huge cut.
  The first legendary, a burning phoenix feather with wings of fire, was scratched by the owner: "rework it into an actual scythe". Weapons must be recognisable as what they are.
  Object `SCY` = marks `mk` (`mfur`, `msan`, `mbur`), moons `mo`, for the hero, the shadow (`own:'g'`) and the viewer (`scyView`, `SCY.S`). `SCP.lift` (in `partMats`) slides and tilts a scythe so that it never goes into the ground (below ground it was drawn in the pink see-through colour); `tools/scythe_ground.py` measures it.
  Old saves: `gale`/`lantern` become `sandmoon`/`molten`.
- **Daggers** (voxels in `arms.js`, combat: `DAG`, `stepDaggers`, `dagFx`). His answers: fast, with one heavy finish; **sparks and slash marks on the foe** (`DAG.mark`) and **the whole body in every stab**. Not chosen: afterimages, freeze on the heavy blow.
  1 `irondag` Iron Daggers: three stabs (`DGL` = lengths), then a leap that drives both down. 2 `venomdag` Venom Fangs: **"They always, wherever you go leave venom"** = puddles behind the hero all the time (`DAG.pud`), stepping in poisons; the heavy bite splashes a pool.
  3 `boltdag` Lightning Pair: **blink storm**, hold = flash from foe to foe (`boltTo`; `boltWay` only allows ground she could walk: no pits, walls, doors, fences), let go = thunder on every foe she touched (`boltHit`); taps = stabs and one thunderbolt. Double damage from behind.
  The leap is only drawn (`root.t`), she stays on the ground. Old saves: `steeldag`/`silverdag`/`sunmoon` become `irondag`/`venomdag`/`boltdag`.
- Attacks (`stepArms`, block "flails, scythes and daggers"): flails see above; their ball and chain are real swinging instances (`flailDraw`, `I.flail`, removed by `flailOff`). Scythes see above.
  Daggers see above.
  **A new weapon type needs**: `ARMK`, `WTN`, `WST`, `atkSlow`, a pose, `GH.arms`/`swing`/range `R`. `tools/arms_test.py` measures damage (`FILM=1 W=sandmoon,molten` makes pictures).

- **Broadswords** (type `broad`, section Broadswords; owner, Dec 26: one plain weapon with **two specials**; voxels in `js/forge_arms.js`, same machinery as below: `FGD` lengths, `FGL` last blow, `stepForge`, `fgPose`, `fgDemo`). Slower than all other swords, both hands, `sp` = number of the special (shown in the loadout).
  `broad` **Broadsword** (common, normal chests): knight's sword of worn steel, no glow; two wide cuts, then a blow from above that knocks foes over. `shift` = 1st special (see next point).
  `bulwark` **Bulwark** = 2nd special, **second look** (the first, a white board with a lion's face, "looks weak and ugly"; his answers: fortress blade, no animal but a glowing core, dark steel and old gold, battering ram, the blow is thrown back, bash and chop; then "Longer", "The hilt is too feeble", "2/3 the size" → about 38 pixels from pommel to tip, grip **three** voxels thick, the one exception to the thin handle).
  Three plates over each other (`PLT`), cracks of light `BC` (levels 1..3) run from the core to the tip: parts `qg0..3` (lower blade), `qh0..3` + `qt0` (upper blade), `qr0..3` flames. Tap = shield bash (stuns), tap again within .7 s = heavy chop. Hold = tip rammed into the floor, flat side forward: the upper blade is left out (`CUT`, pose sends `turn`>.6, `SCP` uses `bulwark0`), stones `xrub`.
  `bulFront` = front ±1.3 rad, no limit; `bulBlock` (first line of `hurt`) = clang, ring of pressure `xprs`, foes pushed away; `bulReturn` = orbs and arrows fly back at the nearest foe (`o.back`, 1.6 damage). Open from behind, from above and under the feet. Blocked hits charge it (`a.n` 0..3).
  Let go = **battering ram** (`a.rush`, wedge `xram`, broken floor `xtrn`): foes are carried on the tip (`a.car`) and smashed in a burst `xbst`; stops at pits, water, lava, walls and bosses. `fling(e,x,z,v)` throws stunned foes (their own `kx` does nothing while stunned). An effect that starts with a hit-freeze must begin on its BIG picture. `from:4` = found from world 4 on, only in epic/boss chests (`G.chT`) and from strong foes.
- **Weapons of Emberforge** (`js/forge_arms.js`, window.FARMS, loaded after arms.js on both pages; icons in arms.js). Owner's answers (Dec 26):
  `shift` **Shifting Sword** (blade): broad greatsword, black iron plates like scales, lava in the gaps; every blow is one step longer and hotter, the fourth leaps and snaps shut with a blast; heavy but flowing. `titanaxe` **Colossus Axe** (hammer): his hammer-axe, hero-sized; tap = wide cuts, hold = the sun grows, let go = burning crack that erupts.
  `colhammer` **Column Hammer** (blueprint of world 7, `LF.BP[7]`, chest behind the Basalt Wyrmling): each slam raises a row of basalt columns.
  Reward (`forgeReward`, `FORGE_TIME` 180 s): beaten in under 3:00 = the axe, otherwise the sword; beat him again for the other one. `lk:1` = never in random drops and hidden in the loadout until owned (the public game must not give world 7 away).
  Voxels: `FARMS.base` (never moves) + `FARMS.mv` (parts `q..`: plates cold/hot/white-hot, suns, edge fire) placed by `FARMS.rig(id,S,{k})`, called for every model by `fgRig` in `pose()`; `p.sx` = how far open / how big the sun is. Sword and axe have their own attack type `forge` (`stepForge`, `fgPose`, `fgHold`, viewer `fgDemo`), the hammer uses the ordinary slam.
  `FGX` = what they leave behind (`rf` crack, `er` eruption, `col` column, `wv` ring of fire, `arc`), hero's pixel size, in game and viewer; `hit:'g'` = made by the shadow. The cutting edge is local −y. Films step effects with `__TT`. `tools/arms_test.py` (W=shift,titanaxe,colhammer), `tools/weapon_parts.js`.

### The old village (`js/village.js` = models, object `VL` in momo.js = everything else)
- Owner's answers: an old ruined village that is rebuilt one by one; price = **find the person in the world and pay gems**; benefits = stronger weapons (3 levels), a shop for hearts and gear, side tasks; **one person per world, "but special stuff only 1 in 3"**; three levels per building, each looks bigger; "**The village grows everywhere**" = one progress, the same quarter stands in all eight villages, also in Petal Meadow (the rest of level 1 stays untouched).
- Special: Hedda (world 2, `forge`), Quill (4, `shop`), Falk (6, `board`). Ordinary: Bruno (1, `mason`), Wilma (3, `herbs`), Sela (5, `music`), Orla (7, `inn`), Otto (8, `bell`); their houses only save 4 gems per level after each finished world.
- `VL.S` = sites, prices; `VL.CG` = where the cages stand; `VL.stamp` = the flat quarter x 3..20, z 2..16 (end of `buildLevel`); `VL.spawn`, `VL.post`, `VL.open` (window, reuses `#lfforge`), `VL.power` (damage of strengthened weapons, shock wave of heavy blows), `VL.glow`, `VL.TK` (tasks; progress through `VL.count`), `VL.won`.
  Saved in `SAVE.vil`, `SAVE.wl` (level per weapon), `SAVE.ore`. Gems: `VL.gems()` = bank + gems of this run.
- Models: a building is written once (`PLAN`), drawn with the materials of a style (`ST`: meadow, mine, thorn, crystal, dunes, frost, ember) and weathered (`weather`: snow, moss, crystals, sand, ash). The game builds only what stands there now (`VL.prep`, a loading step); the viewer shows all (`villageG`). **A new world needs a style in `ST`, a person, a cage and a site.**
- `tools/village.py` frees everyone, rebuilds everything, uses all three windows and walks the street in every world (`FILM=dir` takes pictures).

### Emberforge Depths (world 7) – the owner's answers, build exactly this
- **Place**: wild volcano depths (lava caves, basalt columns, ash fields, only a few ruined forges), mood **brutal and heavy**, bigger than any world so far, a long level, always deeper down, **wide pathways**. **No maze and no useless stuff.**
- **Dangers**: rising and falling lava, pounding forge machines, eruptions, **lava cracks in the floor with moving plates**. No heat meter.
- **Rides**: ore cart over lava (jumps, switches, collapsing tracks) **and** a chain lift going down under attack.
- **Puzzles**: gears and steam; cooling lava with water so it can be walked on for a while.
- **Village**: miners from Glowroot who dug too deep. **Quest** from a villager: relight three great furnaces (each guarded; all three bring the lift back to life).
- **Split path with two mini bosses**: the **Lava Hound** (dives into lava, bursts out) guards the way on; the **Basalt Wyrmling** guards a side path that has no other use than its blueprint.
- **Foes**: iron guards (shield; hurt from behind or after a heavy blow), fire imps, magma crawlers, coal bombers (can be knocked back at others). **Mob variants** from scratch (see the rules above): slime, spark beetle, lava warlock.
- **Boss: Forge Colossus**, far better than the tour model, well animated, evolves in phases: rebuilds himself (iron smith → glowing hot → bursting open with the bare furnace heart), forges his weapons during the fight, the arena changes with him (plates sink, lava rises, floor breaks). A little harder than Rimefang.
- **The owner's answers for the three bosses** (Dec 25):
  **Lava Hound** = two-headed hellhound (one head bites while the other spits fire); dives into lava and bursts out; Fire howl (geysers out of the floor one after another), Hunting charge (burning trail, crashes into walls and is dazed), Bite and shake.
  **Basalt Wyrmling** = coiled stone serpent (legless, stacked rings of basalt that turn against each other; must not resemble Rimefang or Mossjaw); break his armour ring by ring, bare lava below is the weak spot, he gets faster; Ring throw (they come back), Column cage (circles you, columns rise, he crushes them), Spring strike.
  **Forge Colossus** = living forge (a giant built out of a whole smithy: furnace belly, chimneys on the shoulders, an anvil as one fist, bellows on the back); weapons giant hammer, glowing greatsword, chain with a red-hot anvil, bare fists and lava; between the phases he **forges himself anew** (climbs into the lava, hammers his own body on the anvil, rises changed; floor plates sink, the lava climbs).
- **Rewards**: a forge for upgrades (three levels per weapon, paid with gems and ember ore: damage, glow, stronger special attack); armour set of black iron with glowing seams; the boss drops the **Shifting sword** (moving iron plates that open and glow with each blow); ~~beaten in a good time it has a new look and a stronger attack~~ (changed Dec 26: a fast win gives the Colossus Axe instead).
- **Sound**: hammers and deep drums, anvil strikes keep the beat; real lava sounds.

**State of the work** (block `===== EMBERFORGE DEPTHS =====` in momo.js, object `EM`):
- Done: map 110×704, `LH` 60 (`ROUTE7`, `BR7`, `emberCell`), blocks 40/41 basalt, 47 forge road, 65 ash, 66 iron plates, **15 = lava** (not solid, `EM.lavaC`), burning (`EM.burn` throws you back to the last firm ground), three lava rivers with iron plates (`EM.RIV`),
  tide canyon (`E.tide`, sheet mesh, iron blocks as refuge), pounding hammers (`e_hammer`), eruptions (`E.rocks`), light `ember`, sounds `lavahit/lavarumble/lavarise/forgehit`, checkpoints, furnaces as props.
- **Enemies are done** (bodies, poses: `js/ember_foes.js`, death: `js/crumble.js`, window.emberFoesG / EMBER_POSE, on both pages after variants.js; fighting: `EM.foe`, `EM.shield`, `EM.foePost`, `EM.crumble`, spawn order `EM.PAT`). The owner's answers:
  `iguard` Furnace guard = "walking furnace", the shield is a furnace door, fire in his back is the weak spot (front blocks everything; a heavy blow = 3+ damage, hammer, flail, scythe, dive or bomb opens it for 2.6 s; double damage from behind).
  Rebuilt once ("too smooth", "no animation for his fire or smoke", "his weapon looks weak"). His answers: an **iron forge hammer that still glows** like the old poker; moves like a **heavy steam engine** (`MV` in his pose: every joint snaps in .07 s, stops dead and shakes, one after the other; the hammer goes up in three strokes; never soft curves);
  flames flicker behind the grate, chimneys puff with each step, fire roars out of them before an attack, fire bursts out of his back while the shield is away; at 40 % health he **overheats** (`I.hot`, red-hot `alt` meshes, 30 % faster). He only moves forward while a leg swings (`I.t%.64`), so his feet do not slide.
  Fire, smoke, steam and sparks are parts `x1..x6` (pictures switched on and off, never scaled). Sounds `istep/chuff/ratch/fireroar`.
  `cimp` Cinder goblin (threes, throw coal, leap; only one attacks at a time, `E.impT`). His first fire "looked fake" and his jaw floated: the fire is now a loop of eight pictures `x1f0..7` (separate tongues that lick up and tear off; **white at the root, red at the tips**, never the other way round, never scaled; it leans back when he runs), the jaw has cheekbones inside the skull and a glowing throat.
  **Every jaw needs joints that stay inside the head when it opens**: look at it from the side in every animation, `loose_parts.js` only sees the rest pose.
  `lcent` Lava centipede (bites, curls up and rolls; dazed when it hits a wall). `mortar` Mortar walker (bombs `E.shots`: 1.5 s fuse; any weapon knocks them back, they find a foe in front of the hero; 6 damage).
  **The viewer must show an attack from start to end** (owner: "does not shoot anything in the models. Show the entire process"): the mortar's `Fire` plays the whole life of a bomb there (flame and smoke from the barrel, arc, landing, fuse, everything sucked in = implosion, burst, smoke, scorched floor), camera `shotCam`. In the game (`I.ig`) the real bomb does it.
  The blast is the model `e_boom` (`boom()` in the pose, `EM.blast` in the game: draws in from 1.33 s of the fuse and can no longer be knocked back, bursts at 1.5 s); its meshes are shared with the mortar.
  `slime_ember` Crusted slime, `beetle_ember` Hammerhead beetle (behave like the originals), `lmage` Lava warlock, see next lines.
  **Lava warlock rebuilt from scratch** ("plain and does not look or move menacingly. It should be like the frost warlock"). His answers: the Frost warlock's **fiery brother** (same menace and size, own body); **horned basalt armour** in layered plates (`slab`, bright edges; rubble without plates did not read as armour) over a body of lava, smoking columns on his back, no staff but giant gauntlets;
  he **rises out of lava** (stream `x1c0..7`, surges forward in heavy pulls, one arm after the other, trail `e_trail`). Attacks: `erupt` (tears the floor open, columns `e_spout`), `wave` (ring of fire `e_wave`), `summon` (**calls a Furnace guard** out of the pool `e_pool`: one at a time, three at most, 60 % health, cannot be hit while climbing `e.rise`, `g.boss` = his warlock; they crumble when he is beaten).
  In the viewer his attacks show everything they set off (parts `x3_`, `x7w`, `x7g` = a whole posed guard, only added when `data-app="viewer"`), cameras in `SHOTC`.
  Dark foes get a faint warm tint in the game (`inst.tint.lm`), or they vanish against the floor.
  All of them **harden to stone and crumble to ash**: `js/crumble.js` (window.CRUMBLE, loaded before ember_foes.js on both pages). The first version (grey tint, body scaled flat) "looks fake". Now every enemy is broken into pieces along its voxels when the models are built (`m.crum`); beaten, it freezes in the pose it had (`CRUMBLE.start` in `EM.crumble`), stone creeps up from the feet,
  it trembles, breaks, every piece falls, bounces and piles up (own small simulation, floor height from the level), rots to ash, wind takes the heap. Never scale or squash a body to make it disappear. A new enemy with the anim `Crumble` in `mk` gets it by itself (piece size in `CS`). `E.fires` = burning ground, `E.erup` = lava columns, `e_wave` = ring of segments that follow the floor. No foe may step into lava (`eBar`). `inst.once` = an attack animation plays once. `tools/ember_foes.py` tests all rules, `FILM=1` takes pictures.
- **The three bosses are done** (bodies and poses: `js/ember_bosses.js` = hound, serpent, builder `Kit`; `js/ember_colossus.js` = Forge Colossus; both on both pages after ember_foes.js. Fights: `EM.hound`, `EM.wyrml`, `EM.forge` in momo.js; ids `hound`, `wyrml`, `forge`).
  Shared: `EM.enter` (mini boss entrance), `EM.cols` = `E.cols` basalt columns (rise, block the way, crush), `E.rgs` = flying stone rings, `EM.miniPost`, `EM.clear` (called by `BK.respawn`), hazards `lava` and `bcol`, fx with `one:1` live one frame (chain, fire streams).
  Lava Hound at `pit7` [84,312] (three lava pools, `EM.PD`): `bite`, `howl`, `charge` (crash = dazed), `dive` → `leap` → `under` → `burst`, ultimate Hellfire Round. He holds the way on (arena lock).
  Basalt Wyrmling at `pit7` [18,308]: 22 rings; `I.rg` = armour rings left (12, one breaks off per twelfth of health, more damage and speed below); `strike`, `ring`, `cage`, `slither`, ultimate Millstone Storm. While he moves, the rings follow the way of the head (`I.tr`, positions `I.pw`, smoothed with `I.gt`); `tgtXZ` lets every part of him be hit.
  Forge Colossus: three models `forge`/`forge2`/`forge3` (phase 1 hammer: `slam sweep quake`; phase 2: `sword cleave anvil`; phase 3: `storm whirl heart split`; phases 2 and 3 also `rush` = charge), key films in `KF` (attack times in `EM.forge` must match them), ultimate The Last Casting.
  **His movement was rebuilt** (owner: "The animation is bad": too stiff, no weight, strange arms, sliding feet, fake fire; "changes with each phase"). It is now a real skeleton in `FORGE_POSE`: hips, waist and head are turned, but **feet, hands and weapon are placed in space** and `solve2` bends knees and elbows. Never go back to tables of joint angles.
  Safety nets in the rig: the hips sink until both feet reach the floor, hands go round the body (`roundBody`), hammer, sword and anvil never dip into the floor. Keys see the comment above `V3`; `film()` = key film: a key marked `x` is a blow (hips lead, weapon last, then recoil and trembling), `h` stands still, unmarked keys are passed without stopping; `sw` = a sweep along a circle.
  Phase 1 = machine (joints click one after the other, `clk`), phase 2 = powerful and flowing, phase 3 = calm and upright until an attack explodes. Feet never slide: `walkP` moves a standing foot back exactly as far as he goes (48 voxels per two steps, 55 in phase 3); in the fight `I.wp`/`I.mvk` follow the ground he really covered, also while he turns during an attack.
  Capes, banners and plates lag behind by reading the pose .13 s earlier. Judge movement as a film: `tools/colossus_film.py out.mp4 "forge:Hammer:0:2.6:.95:.12:330:60"`.
  **Fire = `k.burn`** (ember_bosses.js): baked pictures of a small particle simulation that loops (balls of gas rise, swell, cool, tear off; `max`/`min` = fire that starts or goes out). Do not use the old `flame` for new things. `e_stream` = the heart fire, pieces that flow into each other (`EBOSS.path`).
  Ladle: heavy pendulum (`I.sw`, `I.sz`), the head of the stream falls first and its tail last (`I.on`, `I.of` = time since it began/ended), splash; puddles spread and grow a crust from the rim; jets shoot up (`x1a`), roar (`x1f`), let go of the floor (`x1e`); floor plates crack, tip over one by one, bob and go under.
  **Third form = four-armed forge god** (`js/ember_titan.js`, `EBOSS.titan`, on both pages before ember_colossus.js; owner: "The 3rd form looks weak"). His answers: fists below, weapons above; volcano AND sun, "but the volcano must not be hollow"; same height, only more massive; upright and unstoppable; all four attacks.
  Lower arms = giant fists (`hn` cold, `hh` white-hot, key `N`). Upper arms = flowing liquid iron (`ux`/`uy` = joints that are never switched off, `uu`/`uf` = pictures): right hand `U` holds the **hammer-axe** (`tw`, direction `W`), `G` = 1: the left hand holds the shaft too and slides along it as far as the arm allows (always, except in the Chain whirl, where it swings the chain, target `V`; the chain is only visible there).
  The hammer-axe replaced the melted hammer-sword (owner: "looks bad and is held badly", "plain and not powerful, no animation or effects"). His answers: hammer axe, both upper hands, all four styles at once: forged black iron, living lava, volcanic rock, piece of the sun. `axe(-1)` = the solid parts, `axe(0..5)` = pictures of the lava in the seams and the boiling sun (`x7q`), `x7b`/`x7j` = small/large fire on the edge, `x7c` = sheet of fire behind a blow. Edge = local −y, it leads every blow. Sun `he` in an open rib cage (`hs` = squeezed small and white), solid volcano `vo` (`rock` and `cone` are always filled), a small volcano on each shoulder. Joints of the three forms: `RIG`.
  Chain and anvil are a simulation (`chainSim`): they hang, drag and swing; `C` + `K` = where and how firmly an attack leads the anvil.
  Attacks: Four-arm storm (two fists .8 / 1.25 s, axe 1.85 s, axe with full force 2.62 s splits the floor), Chain whirl (jump over the anvil), Sun burst (stream; safe right in front of him), World splitter (leap, land at 1.6 s, one line across the arena). For the third form the camera stands even further away.
  `k.crop` cuts away the empty room round a drawing before it is meshed: keep using `k.fx`/`half`, or loading gets slow.
  **Second look** (owner: "Make colossus stages cooler and more majestic"). His answers: phase 1 = **ancient war machine** (layered plates, turning cogwheels, pistons, iron banners); phase 2 = armour opens with white-hot light behind it, burning cape and crown, rivers of liquid iron, giant flaming greatsword (drawn out of the lava); phase 3 = volcano titan + sun, rebuilt once more, see below; he **grows about 15 % per phase** (`EM.FS`) with a camera scene (`CINE.forge2/3`).
  One motif runs through all three: the cogwheel behind his head (part `gh`). Plates `p0..2 f0..2 ca cb tp ts` are the same in every phase, only their distance changes (`op`). `PL(e)` colours a plate by the distance from its edge. No two dark plates side by side on the chest: they looked like sunglasses.
  His feet stay flat by themselves (body height is worked out from the legs). Blows and sweeps were solved by a small optimiser so that the weapon meets the floor / skims 9–20 voxels above it: when changing poses check the points with forward kinematics (`EBOSS.KF`, `partMats(I,pose(I))`), never by eye.
  During his fight the camera stands further away and flatter (`cam.up`, `cam.fo`), `FARB` = longer view in the big arenas.
- **Arenas** (owner: "The arena is too small and has too little hazards"; sizes in `ROUTE7`/`BR7`: Colossus 55, Hound 22, Wyrmling 21 blocks). Hazards, his choice: Colossus = lava rivers with drifting plates (`EM.SPK`, `EM.spoke`), tipping ladles (`E.lad`, `E.melt`), fire jets in patterns (`E.jets`); Hound = burning rocks (`EM.rain`); Wyrmling = floor plates that break away (`E.slabs`, `EM.slabAt`).
  All in `EM.arenaSetup/arenaPost/arenaRest`; they rest during entrances, reforging and ultimates. The two pits are always drawn as full circles, whatever path runs into them. `EM.sink` changes all blocks at once, `EM.redraw` rebuilds one chunk at a time.
  Phase change = `leap` into the lava → `anew` (four blows on his own chest, model changes under the lava) → `leap` back; `EM.sink` turns the outer plates into lava (`EM.LR` = lock radius per phase), `BK.saveArena/loadArena` puts them back on a retry and after the victory (then the portal rises). Entrance: `CINE.forge`.
  In the viewer `Forge anew` really changes him into the next form. Pictures of a fight: step the game and read the canvas (screenshots time out).
- **Raw power of the Forge Colossus** (owner: "The attacks themselves are way too petite ... The arena is too small, the boss takes up half of it"). His answers: forms 2 and 3: the arena really breaks, huge fire and lava, bigger swings, impacts you can feel; arena **110 blocks wide, 80 at the end**; new dangers lava waves, burning rocks, sinking plates; hit too much he **jumps away and lands far off** in a ring of fire.
  Bodies: `js/ember_power.js` (after ember_bosses.js on both pages; `e_fount e_fwall e_surge e_crater e_crater2 e_chunk e_rift e_meteor e_plate e_nova`, all at real size). Rules in momo.js: `EM.power(e,x,z,tier,o)` = one impact (1 heavy, 2 huge, 3 end of the world: freeze, flash, shake, camera pushed back, crater, slabs, fountains, wall of fire), `EM.rift` = racing crack, `EM.wall` = running fire (jump over it; `sec` = only a sector), `EM.fount`, `EM.powStep` (moves and hurts), `EM.powList` (draws). **New big attacks go through `EM.power`, never through a small `boom`.**
  Jump: state `bound`, `e.heat` = damage taken lately (threshold 4.6/4.2/3.8, then 7 s pause); also used to follow a player who stays far away. Waves `E.sg` (one gap, lane marked), rocks `E.mt`, plates `E.pl` (6x6 blocks, lava below). In the viewer `EBOSS.powView` plays the same things (`EV` = times and places, must match `EM.forge`).
  Camera 285/335/385 + distance (it was 380/455/525 before he was halved), `FARB` and `buildNear` cover the whole arena. `BIG` in the renderer leaves out terrain outside the picture (`offView`), behind the arena and in the shadow pass: without it one frame had 35 million corners.
- **He was halved** (owner: "Why have bosses become so large ... scale down all colossus bosses by 2 in each direction but keep the arena the same"): `EM.FS` = .45/.515/.585 (8.9, 10.1, 13.5 blocks tall), in the viewer `GS` = .5/.57/.65. Everything tied to his body is measured with `s`; the size of craters, fountains and walls of fire stayed.
  **Charge** (state `rush`, anim `Charge`, films `Charge2/3`, forms 2 and 3): coils up, head down, weapon in both hands with its edge on the floor to his right, `runP` = running steps (105 voxels per two steps), brakes and ends with a big blow (`EM.power` tier 2/3). `EM.trail` = `E.tr`: burning strip, 3 s, creeps to both sides at 13 units/s, jump over it. In form 2 the anvil fist is dropped on the floor while both hands hold the sword.
- **Pixels** (owner: "if pixels on the boss are half the normal size, double their size"): his drawings are fine, `k.coarse` (ember_bosses.js) turns every part into one with pixels twice as big before it is meshed (`p.vc` = the coarse grid, `mx` = scale 2), also anvil, link and the crumble pieces (`m.crum.k2`). Draw new parts as before, in the old units; lines thinner than 2 get lost or thick.
- **Two weapons in the third form** (owner): the hammer-axe for attack, a **tower shield on a shaft** (`dh`, glow levels `x7g0..3`, fire `x7r`) for defence: state/anim `Guard`. He pushes the axe into the crater on his back, plants the shield, `EM.guard` (called by `BK.shield`) swallows every hit from the front (±1.25 rad) and counts it (`e.gc`, levels `I.gc` 0..3), from behind he is open; after 4.6 s or 7 points he slams it down (`EM.power` tier 1/2/3). Starts when he was hit (`e.heat`>1.1), pause `e.gcd` 15 s.
- **Loading**: the public game must not pay for the hidden world: in the game page the creatures of Emberforge are built only when world 7 is loaded (`window.emberLater`, called by `levelSteps(7)`); otherwise the start took 18 s instead of 7 s. The viewer builds them at once.
- **Terrain memory**: chunks far behind the hero are freed (`dropFar`), as are rebuilt ones and those of the last world (`OLDQ`, only once the new world is played, because travelling still draws them). Before that every chunk stayed in graphics memory.
- **The world is complete and open** (Dec 26): on the world map (`REALM` `ember` has `lv:7`), portal `portal7`, songs `ember`, `oreride`, `mini7`, `boss7`. Models and poses of all machines: `js/depths.js` (`depthsG`, `DEP_POSE`, kind `dep`); what they do: block "rides, puzzles and quest" in momo.js.
  Owner: "The objects look plain" → all objects of this world are **ancient dwarven forge**: black iron and old gold, carved beast heads (`beast`: ram, bull, dragon), big cogs that turn, fire, smoke, rust. Every object has a strong outline, a moving part and something that glows.
  **Third look** ("The objects are still not detailed enough", Dec 26). His answers: Emberforge machines and the old village props of worlds 1 to 6; the pixel size stays, detail comes "just by the look"; missing: **depth and layers, small working parts, things lying around**; **one object first**, he judges it, then the rest the same way.
  He judged the ore wagon ("Continue"), then all others were redrawn the same way. `js/detail.js` (`window.DETAIL`) = shared toolbox: `relief` lights a flat drawing by its shape (`FLAT=1` turns the old noise off), plus barrels, crates, lanterns, tools, gauges, valve wheels. Tools in depths.js: `slab` (plate with bright upper and dark lower edge, rivets that stick out), `tube` (pipe, boiler), `wheel`, `chain`; no noise on surfaces (`iron`/`gold` are the old way). `node tools/loose_machines.js e_wagon` must report 0 loose pieces.
  **Tracks** (owner: "lay on something like basalt", "look broken"): `EM.rl`/`EM.rp(i)` = the path without sharp corners; rails (`e_rail`, 9 apart) and wagons both use it, on `e_bed0..2` (basalt columns, red-hot at the lava). The viewer shows `e_track`. Pictures: put the hero on the wagon and set `__camHook`.
  **Steam train** (owner, Dec 26: "turn the train into a steam engine"; replaced the single ore wagon). His answers: engine, coal wagon and **two** wagons you can cross between; a **classic** steam engine (round boiler, tall chimney, big red wheels, cab, a little gold); **coal** makes it faster and burns goblins near the engine. **Only his train** (Dec 27: "Only 1 train"): no goblin trains, no side track.
  Models `e_loco`, `e_tender`, `e_wagon` (depths.js). `W` = first wagon, `W.c2` second, `W.T` tender, `W.L` engine; `W.s` = way in units along the rails (`EM.arc` sample→way, `EM.idx` back, `EM.pt`, `EM.car` puts a car on two axles, distances `EM.OF`). `W.tc` = wagon the hero stands on (`EM.wagAt`).
  `EM.coal`/`EM.engine`: E at the front of the first wagon, 4.5 s full fire, 1.7 times as fast, burns within 126 units (first wagon, not the second one), again after 11 s. Riders follow him to the other wagon. End station: platform `EM.quay`.
  **The long ride** (owner, Dec 30: "Longer and more types of enemies. More extreme hazards"). His answers: about **90 seconds with a short halt**; new enemies Lava bats, Track breaker, Goblin bomber; hazards broken bridge jump, eruptions with falling rock; only the ride, not the rest of the world. Not chosen: lava eel, lava wave, swinging hammers.
  Map of world 7 is 84 blocks longer (`LL` 774, cart nodes 23..35 of `ROUTE7`, everything behind moved by z+84; run saves have version 2).
  `EM.EV` = list of what happens where [way of the first wagon, what]; each new thing comes alone first. `EM.trainStep` moves everything that lives on the wagons, kept as car + u,v: `W.rk` rocks, `W.bm` bombs, `W.df` fire on the deck, `W.er` eruptions, `W.att` effects that must ride along (`EM.att`).
  Halt: `EM.SM` (way), `EM.HALT`, platform `EM.quay1`, state `W.st='halt'`, `W.mid`; who falls or dies later starts there again (`EM.rideBack`, used by `respawn`), before it at the first station.
  Bridge: `W.br` (gap s0..s1). Bell and warning about 8 s before; coal thrown in time = the train races and every car flies the arc `EM.hop`; else it brakes, costs a heart, rolls back and the bell rings again. Track pieces with `gap` are left out and `e_brk`/`e_brk2` stand there until the ride has been done once (`trkSet(1)`).
  Enemies (bodies `js/ember_riders.js`, `RIDER_POSE`, on both pages after ember_foes.js): `lbat` (`EM.batStep`: one at a time crosses the deck and lets three drops fall, or dives and is low for a moment; dark wings, only the edges glow, or they vanish against the lava), `gbomb` (`EM.bomberStep`, on a pillar; bombs `EM.bombStep` are struck back at him),
  `tbrk` (`EM.brkStep`: climbs onto the rails; coal = rammed into the lava, else he stops the train `W.hold`, climbs over and fights on the wagon with Smash and Sweep).
  **Upgraded and used everywhere** (owner, Dec 30: "Upgrade the mobs and use them everywhere in the level"). His answers: new attacks, teamwork, more detailed look, heavier movement; extra groups **on top** of the old enemies; Track breaker **3 times at special places** (narrow spots, alone); on the rails he stands **on a pile of torn-up track** (`e_pile`, `EM.PT`, `EM.pileStep`; the engine does not smoke meanwhile, `I.ns`).
  Look: bat = tamed (collar, chain `ch0/1`, stone ruff, two-part tail), bomber = pot `pot`, jaw, belt of bombs, keg; Track breaker = engine headlamp, exhaust pipes, sprung buffer plates `plt`, chains `c1/c2`. `I.hr` = seconds since a hit (all three are thrown back), `I.bank` = lean in bends, `I.nr`/`I.nk` = no rail / no keg, `I.cg` = carries somebody.
  New attacks: bat `breath`; bomber `keg` (`E.kegs`, model `e_keg`, strike it and it rolls back, `EM.kegBoom`); Track breaker `throw` (`E.rails`, `e_tbrail`, sticks in the ground) then `tear` (basalt columns through `EM.col`, pulls out a new rail), `stagger` after many hits.
  Teamwork: a bat carries a bomber and drops him (`b.cg`, `g.by`); below 55 % health the Track breaker calls two Cinder goblins and throws them (`e.thr`, `EM.thrStep`). On the train `EM.airdrop`.
  On foot: `EM.PLACE`/`EM.PLACE2` (route segment k = node k-1 to k), `EM.RID` = `EM.batFoot`, `EM.bomberFoot`, `EM.brkFoot`, `EM.ridPost`. They are spawned **last** in `newGame`, so older run saves still fit (`RUN.apply`); put new ones at the end of the list.
  `tools/ember_groups.py` (goes to every group and fights, `MODE=stand`), `tools/ember_groups_shots.py` (pictures of each attack in the game).
  `tools/train_ride.py` (bot plays the whole ride, `MODE=late` misses the bridge), `tools/train_film.py` (film or stills).
  Goblins: waves of three (`EM.ambush`) on basalt pillars (`EM.pillar`) that shoot up beside the track; they leap over when the wagon passes (`md:'perch'`).
  **The floor rises for the track** (Dec 27, "animation of the floor rising needs to be better"; his answer: breaks up piece by piece): the causeway lies under the lava; each piece (`W.tk`, `EM.trkStep`) starts so early that its rails snap in just before the engine: crust of six ragged plates cracks and shakes, seven heavy blocks (`e_bur0..2`, parts g0..6) are pushed up one after the other and stop dead, then the rails. 1.6 s, pose in depths.js (`bed`, `rail`); finished pieces become the one-piece `e_bed`. In Models: "Rails on basalt", anim Rise.
  Gems of the path hang over the rails at wagon height (end of `EM.setup`'s track part); before that they lay in the lava, out of reach.
  `EM.camTrain` = camera of the ride: at departure to the front of the engine, between attacks far ahead, close in a fight.
  Film of a whole ride: replace `requestAnimationFrame`, keep ALL callbacks, call them with 50 ms steps.
  His answers for the rides: **train** = you fight on it (goblins jump on, others ride beside you; `EM.wagStart`, `EM.rider`); **chain lift** = a duel with one strong guard (Shaft Warden) on the way down (`EM.liftGo`; needs the three furnaces). `DK` = the moving deck the hero stands on.
  Gears (`EM.turn`, three arrows open the gate), lava lake (`EM.pour`: water towers, crust for `EM.COOL` s), quest `e_furn` (Runa), state in the run save (`EM.snap/load`).
  Armour **Blackforge** (`forged`, blueprints of world 7): "hits make you glow": every hit heats it, the third one bursts in fire (`forgeHeat`).
  `tools/ember_rides.py` plays all of it (`ONLY=`, `HERO=`, `FILM=`); `tools/ember_walk.py` walks the rest and skips those places.
- **Floor** (owner: "looks cheap and does not have lava cracks"): `EM.floor` = broken stone slabs, ash drifts and sunken glowing cracks with heated rims (`EM.HOT` = how hot each kind of place is), `EM.iron` = riveted plates, `EM.block` = ragged borders and scorched banks.
  Narrow glowing cracks are harmless; only whole lava blocks (15) burn.
- `tools/ember_walk.py` walks the whole level with real movement (must print `done:true`), `tools/ember_shots.py` takes pictures, `LVL=7 tools/map_png.py` draws the map.

### Haunted Grove (world 8) – the owner's answers (Dec 30), build exactly this
- **Place**: main idea = **change the level** with a **spirit lantern**: one press switches between the living and the ghost world (bridges, walls, enemies change). Journey **to one huge landmark, the Hollow Face** (dead tree with a face, seen from the start, gets bigger, its eyes follow you). Mood **creepy and beautiful** (violet fog, warm lanterns). 20 to 30 min, a little harder than world 7. **No ride.**
- **Dangers**: living fog (stay too long and ghosts grab you, light drives it back), grabbing roots (hit them to get free), open graves, watching eyes (move while they look = they strike).
- **Puzzles**: two halves of a bridge (switch in the middle of the jump); carry a ghost flame (burns only in the ghost world, the fog puts it out).
- **Village**: scared villagers; quest = relight **4 big lanterns**, then the fog leaves their homes.
- **Foes**: Lantern ghosts (harmless in the living world, dangerous in the ghost world, groups, through walls), Scarecrow reaper (stands still until you turn your back), Bone knights (stand up again unless beaten in both worlds), Root witch (far away, root walls, puppets), Willow wisp (`tr_wisp` exists), 1 or 2 variants from scratch (ghost bat).
- **Mini boss: Grave Keeper**, quiet and tragic, protects his graves, stronger with each grave you broke; side path; up to 6 blocks. **Boss: "The tree and then, when it dies, a seed turns into a stronger tree"** (up to 9 blocks, last form 13).
- **Rewards**: "Ghost bow, but with an idea that is universal and can be used in any world"; an armour set and a blueprint.
- **Objects, second look** (owner, minutes after the first: "The objects need improving fast"): layers, small moving parts and things lying around, like Emberforge. Shared small things: `candle`, `skull`, `crow` (parts `cb`/`cw`), `moths` (`mt`), `hang` (swinging chain `ch`), `shroom`, `bell`, `ivy`; materials `W S B I G A E M` get their light from `lit()`. Every new object of this world uses them. `node tools/loose_grove.js` must print PASS.
- **Quality** (owner, Dec 30): "The watching eyes animation and every other animation and Look Need work. This is going to be on steam (maybe)." Judge everything as a game people pay for.
- **His answers for the quality** (Dec 30): eye = "the bark tears open", then "burning gaze"; all objects = "heavy and physical" + "they react to you"; look = light and shadow, bigger nature, switching the worlds as a wave, fog and air (all four).
- **Map and rules**: block `===== HAUNTED GROVE =====` in momo.js: `ROUTE8` = one spiral round the tree, `BR8` side paths, `hauntCell`, `HG.block` = the ground (no noise), `HG.water`, object `HG`, state `G.hg`. Lantern (R / LB / button, `HG.flip`), bridges `HG.BR` (gaps must stay small enough for Rusty: no glide, no double jump), walls `HG.WA`, graves, roots, eyes, fog and lamps, ghost flame and gate, four great lanterns, look-outs `HG.LK`/`HG.cam` (camera goes down behind the hero; `HG.view8` keeps the line to the tree free).
- **Light** (shader in momo.js, uniforms set by `HG.air`, off in all other worlds): `wv` = wave between the worlds (lifts the land, glowing front, inside it the other world's light `HG.L1`), `mf` = ground fog that takes the colour of the lamps, beams of light = smooth cones (`HG.cone`, model flag `m.beam`: 1 soft shaft, 2 gaze), `I.far` = drawn at any distance without fog.
- **Movement** (`GROVE_POSE`): small simulations on the instance: `spr` = spring or pendulum (`I.P`), `drop` = falls and bounces, `wind`. `HG.post` gives every object the hero in its own coordinates (`I.hl`, speed `I.hv`, blow `I.kick`): crows fly off (`I.cf`), candles go out (`I.co`), flowers bend (`bl`), skulls turn (`sk`), moss and chains swing. In the viewer anim `React` lets somebody walk past.
  Eye: `I.w` seconds since waking, `I.c` since closing, `I.ch` charge, `I.bm` beam; plates `k0..9`, slime `t`/`d`, ball `y`, pupils `i0..2`, lids `u`/`d`. In the fight: `open` 2 s warning → `look` → moved = `charge` → `gaze` (beam follows over the ground) → `shutting`. The camera leans to it (`E.co`).
- **Tests**: `tools/grove_walk.py` (bot plays the whole level with real input, `HERO=`, must print `done:true` and all `side` true), `tools/grove_film.py` (films an object with real time steps), `tools/loose_grove.js`, `tools/loose_foes.js` (loose pieces and heights of foes and bosses).
- **His answers for foes, bosses, rewards** (Dec 31): **Lantern ghosts** = living lanterns (a broken lantern with a ghost pouring out of it; harmless in the living world). **Scarecrow reaper** = one huge scythe cut; rushes up behind you in jerks, freezes while you look at him. **Bone knights** = shield wall, groups of 3 march side by side, shields and long swords; stand up again unless beaten in both worlds. **Root witch** = grown into a tree: half woman, half trunk, walks on her roots; far away, root walls, puppets.
  **Grave Keeper** = giant old gravedigger (bent, long coat, huge spade, lantern on the belt, gravestones on his back). **First tree** = root fists out of the floor + scream from the hollow mouth (hide) + he changes the world himself. **Seed** = you must fight around it (~20 s of enemies while it grows; hits on the seed make the last form start weaker). **Last form** = first a walking tree king, now the **Hydra Tree**, see below.
  **Ghost bow** = arrows come back (fly through walls and foes, then the arrow's ghost flies back to you and hits again). **Armour** = ghost step (your roll goes through foes and leaves a ghost that they attack). **Music** = music box and soft choir, sad and beautiful; in the ghost world the same song turns hollow and backwards. **Person 8** = old bell ringer, gets a small tower with a bell.
- **Foes and bosses are built** (Dec 31). Drawing kit and skeleton `js/grove_kit.js` (`GKIT` = materials as letters, `D` one part, `T` a pair; `GRIG` = hands and feet are placed in space, never tables of angles), bodies and poses `js/grove_foes.js` (`GFOE_POSE`) and `js/grove_boss.js` (`GBOSS_POSE`); all on both pages after grove.js. The game builds them only when world 8 is loaded (`groveLater` in variants.js).
  What they do is at the end of the block HAUNTED GROVE: `HG.PLACE` (where; foes come only from there, so the spawn order is fixed), `HG.foe` (per kind), `HG.knight` (heap, stands up again unless struck in the other world too), `HG.witch` (`HG.rwall`, puppets `rpup`), `HG.shield`, `HG.dead`. `HG.SIZE/STAT/HITC` = size, health, hit size.
  **Grave Keeper** `gkeep` (side path, flat round arena): graves he guards make him stronger when broken. **Hollow Face** `hollow`: `e.fm` 1 tree (`HG.fist` root fists, scream = hide, `HG.force` = he changes the world himself), 2 seed (`HG.add` foes while it grows, hits on it weaken the king), 3 Hydra Tree `hydra` (`HG.hydra`; `HG.treeDead` = end). `HG.bossReset` on a retry, `HG.bar` health bar. The landmark in the middle of the level is the boss himself, seen small from far away.
- **The Hydra Tree** (Dec 31; owner: "Boss is basic": attacks too small, look, movement and the fight idea). His own idea: a **hydra, "Chip off 1, turns into 2. This is for limbs, head and more."** His answers: only the **heart** can be hurt, every head is different, the body **crawls on huge roots**, big attacks Forest rises + Hand from below + Ghost storm, the arena is **taken over by roots**. The walking Tree King is gone.
  `js/grove_hydra.js` (after grove_boss.js on all pages): `HYD` = one simulation for game and viewer (space in model units, world = × `HG.KS`): heads, claws and feet are springs in space, necks/arms/roots are chains (`HYD.chain`) drawn to them, `HYD.order(st,i,kind)` = an attack of one head, `HYD.cut` = cut and grow back as two, everything that hits the world comes out through `inp.ev`. Never tables of angles. Warning times `HYD.W`.
  Heads (slot = kind): 0 Ripper `bite`, 1 Furnace `fire`, 2 Howler `howl`, 3 Spitter `spit`, 4 Ram `ram`, 5 Watcher `gaze`; starts with **1 head** (owner) and 2 claws, at most 6 and 4. After each attack the head lies low (`h.low`) and can be cut.
  Fight: `HG.hyT` = which piece a weapon touches (also used by `tgtXZ`), `HG.hyHit` (called by `BK.shield`): bark = nothing, head/claw = cut off (`HG.hyCut`), then the ribs open (`st.bT`) and the heart takes damage, at most about an eleventh of his health per opening (`e.bd`, `HG.OPN`). `HG.hyRing` = ring of roots closes in with `e.cuts` (`HG.HR`). **Length** (owner, Jan 1): `HG.FMD` = how much a blow counts in the three forms; tree with seed about 70 s, hydra 60–80 s (was 100 and 35–45). `HG.hyWorld` moves hands, souls, seeds, sound rings. No armour bar, no sidestep.
  **Heads must not overlap and must be hittable** (owner, Dec 31): resting heads stand in a wide fan and give way to each other (`HYD.step`); after an attack a head lies on the floor about 4 s with a ring `cmark` round it, `HG.HHP` 4.5, no new head attack for 2.6 s. `BK.rate` is 1 for the hydra (the boss kit had run his clock too fast). Bows also reach raised heads (half damage) and do double at the heart, daggers 1.6 times at heads.
  `toTgt(t)` = direction to the piece a weapon touches; auto-aim (`faceAim`) uses it, never `t.x,t.z`. **Test a fight with real running and swings** (`tools/hydra_swings.js`), never only with `damage()`.
  The hand `g_hand` also belongs to the first form (cut it off = next time two, `e.nh`). The first form has living roots at its foot (`HYROOT`).
  `tools/loose_foes.js` checks each part of the hydra alone, because the pose puts them together.
- **The arena of the hydra** (Dec 31; owner: "Arena is small and boring"). His answers: **110 blocks wide, the roots close it to 80** (`HG.HR`); all four places at once: sunken graveyard (−x−z, near), ruined chapel (+x+z, far and tall), black lake with islands (+x−z), giant roots to climb (−x+z);
  dangers = pits, living fog, thorn roots, falling burning trees; the **lantern changes it**; **high places** to jump down onto a head. Models `js/grove_arena.js` (`GARENA_POSE`, after grove_hydra.js on all pages, section "Ruins & graves"), rules in momo.js, block "the arena of the hydra" (`HG.ar…`), called from `HG.post`.
  `HG.APC` = where every piece stands (blocks from the centre, square to the grid), `HG.APS` = its solid boxes, height, strength, `HG.PIT`, `HG.ISL`, `HG.arGround` = the floor. `HG.arHit` (called by every `HG.slam`) breaks pieces, cracks slabs and rings the bell; `HG.arBody` = the hydra walks through everything; pieces crumble and grow back after `HG.ART` s.
  `HG.cov(a,b)` = walls and tombs stop fire, gaze, scream and sound rings. `HG.arNext` = next danger (thorns come first, never the same twice; they rest in scenes, ultimates and the seed form). Standing in the black water in the ghost world = the dead grab you.
  Heads strike at the foot of a high place (`HG.arHero`), so the hero can jump down onto a lying head: cut at once ("PLUNGE!"). `HG.arOpen` removes the invisible walls of `LF.fence` inside the arena (they had blocked the roots). The end of the spiral (`ROUTE8`) runs round the arena at 66–73 blocks; run saves of world 8 have version 2.
  Test: `CHROME=… python3 tools/eval_game.py tools/hydra_swings.js`.
- **Floor and nature, second look** (owner, Jan 1: "Improve floor and nature"). His answers: the whole grove; floor = **roots and deep moss, fallen leaves, old sunken stones, glowing veins** (all four); plants = **tall grass and ferns, huge twisted trees with faces, giant mushrooms, thorn bushes and dead flowers** (all four); "**wild sides, clear path**".
  `HG.block` draws the floor per voxel (drawn only, collision stays on the grid): `HG.wild(bx,bz)` 0 = way / fighting ground … 1 = beside it, `HG.line` = winding lines (roots seed 71, veins seed 81), `HG.leafy` = where leaves lie (they fly up, `HG.leaves`), ragged borders between ground types. First try was confetti: leaves only in drifts, clean shapes, no single bright voxels.
  Veins = colour `#ff7f20`: the shader makes exactly this hue run with light and turns it cold in the ghost world; do not use it for other glowing things.
  Plants `js/grove_nature.js` (after grove_kit.js on all pages), placed by `HG.nature` (trees only on the side away from the camera); parts `bl` bend, `cp` nod, `po`/`pc` open in the ghost world (`I.wk`).
- **Ghost Bow** `ghostbow` (blueprint and drop of the boss): the arrow flies through everything, then its ghost comes back to the hero (`ghostArrow`). **Wraithcloth** `wraith` (`LF.BP[8]`, three chests): full set = the roll goes through foes and leaves a ghost behind (`ghostStep`, `G.dcy`) that they attack.
- **Music**: `haunt` (music box and soft choir) and `haunt_g` (made from it, backwards and hollow); switching the world keeps the place in the song. `mini8`, `boss8`, `seed8`.
- **Village**: Old Otto the bell ringer (`otto`, cage near node 17), site `bell` at the west end of the lane: small bell tower, plan `bell` in village.js. Portal `portal8`, world map `grove` (`lv:8`, open like all built worlds).

### Skyreef Isles (world 9) – the owner's answers (Jan 1), build exactly this
- **Place**: floating islands, **green with white marble** and **ropes, sails and wood**. Feeling: wonder and freedom, danger and height, mystery, epic war. About **40 minutes**. Landmark at the end: "None".
- **Main idea: the world itself moves**: islands **fly by themselves** (jump over at the right moment), **tip and turn** under weight, **break apart** behind you. Not chosen: moving islands yourself with machines.
- **War**: the **Hollow Maker's army** attacks the islands. Soldiers (up to 3 blocks): Hollow soldiers (empty dark armour, purple fire, groups, climb over the edge), Chain jumpers (hook from island to island, land beside you), Forge hawks (iron blades, circle, dive), Wind knights (armour held by a whirlwind, blow you to the edge).
- **Dangers**: gusts of wind (push to the edge, also carry long jumps), lightning (marks the ground first; metal draws it away), crumbling ground. Not chosen: cannon fire.
- **Ride**: slide on ropes between the islands, jump from rope to rope. **Falling**: as always, 1 heart and back to firm ground. **Puzzles**: weights (tip an island), steer wind streams (fans and sails).
- **Village**: Sky sailors (patched airships, sails, goggles, loud and friendly). **Quest**: bring **4 lost islands home**, each flies back and docks, the village really grows.
- **Must never be**: empty islands, unfair falls (edge and distance always visible), too cute, the same island again and again.
- **Mini boss** (up to 6): a siege machine, a walking iron tower that throws hooks and pulls islands down. **Boss** (up to 9, last form 13): a **sky whale in iron chains**, turned into a weapon by the army. **Arena**: made of islands that fly, dock and break, with ropes between them. Not chosen: tipping arena, closing storm.
- **Reward**: he chose "None" of four weapon ideas (storm spear, wind scythe, thunder hammer, feather daggers): ask again before making one.

**State of the work**: step 1 = the moving islands as models (`js/sky_isles.js`, loaded after cinema.js only in the viewer; section "Moving islands"): `sk_temple` (flies), `sk_tip` (real weight: ball and island move each other), `sk_break` (eight pieces, seams glow), `sk_sail` (lost island, docks). Ground = y 0, one voxel = one world unit. `ISLE` = bare rock with ledges, own materials `M`.
Second look (owner: "more detailed, top and bottom. Add grass trees ores caves"): `cave` (crystal, mine, chest, den), `LIFE` (roots, ore veins, crystals, moss on the ledges, hanging grass), `MEAD` (tall grass, bushes, rocks, mushrooms, ferns; the rim stays free), `TREE` (pine, cypress, birch, apple, dead). Every island of this world gets all of it, always in its own mix. Crystals: dark glowing colours `XC`, bright ones burn out to white.
Ground (owner: "The grass area is flat and looks poor"): never a flat plate. `ISLE(...,{zero,hill,path,pond})`: hills in steps, worn earth paths, pond, three grass tones (`TN`), grass 2 to 3 voxels higher than paths and floors, short blades everywhere, flower beds of one colour. `HT(x,z)` = height of the grass there (everything that stands on it uses it, later the walking height too), `FREE` keeps tall plants away from paths and water.
**The army** (owner's answers, Jan 1; models and attacks in `js/sky_army.js`, after sky_isles.js, viewer only so far; section "Enemies"). One family: black iron, raw edges, purple fire (`VIO`); four different bodies and ways to move:
  `hsold` Hollow soldier (2.5 blocks, groups of 3 to 4) = half-finished armour: parts missing, fire in the gaps, one arm is a blade whose weight drags him to the left; slow lift, fast blow; climbs over the edge. `cjump` Chain jumper (2 blocks, 1 or 2) = the hook hits: he pulls you over and kicks you to the edge; it misses: it sticks in the ground and he is open while he tugs (`I.stk`). Chain = `ROPE`, a rope with weight.
  `fhawk` Forge hawk (wings 3 blocks wide, groups of 2 to 3) = dives, grabs you, carries you up and drops you over the edge, a hit frees you. `wknight` Wind knight (3 blocks, alone) = wind stops everything from the front; breathes in, blows you to the edge; the open core on his back is the weak spot.
  **Second version** (owner: "Plain animation and effects"; he chose everything offered): soldier = `Blade storm` (armour bursts open, cut, spin, leap that splits the ground, blade stuck, ripped out; plates `pf pb ps hm` are loose, `op` = how far open); jumper = whirls the hook, burning chain, flying kick, somersaults, `Wall jump`;
  hawk = `Burning dive` (scream rings, burning drill, furrow of fire), `Blade feathers` (stick, then explode); knight = `Tornado`, `Armour storm` (his pieces circle and come back), `Torn ground` (three slabs), lightning `bolt` between his pieces. **Every attack of this world needs this level: wind-up, blow, ground effect, aftermath.**
  Effects in the same file: `FILM` (balls that melt into pictures, never scaled), `BURST RING RIFT ARC STONES`, and `STAGE` = puts them in the world although the body moves (`X.film(name,pictures,p,start,length,place)`, `X.stones`, `X.F`, last call `X.end(root,turn)`). Part names of effects start with two capitals or `st`. Dust must be uneven, or it looks like a cogwheel; explosions are streaks, never round bubbles.
  Cameras in `SHOTC`. The straw doll `dm`, dust `ds` and the ledge `eg` belong only to the viewer. Still to do: the fighting in the game, with the map.
In the game: `I.ig`, lean `I.tx/I.tz`, `I.load` (weight on the seesaw), `I.bk` (seconds since it began to break). **Boss, models and attacks done** (Jan 1, `js/sky_whale.js`; the fight in the game is still to do). His answers: break his chains + fight his riders + knock him down (all three); a **war machine nailed onto a gentle white whale**; attacks rams the islands, inhale, chain whips; the end: **free him**, he wakes up, together you fight the iron fortress; afterwards he lives in the sky above the village.
  `sk_whale` = spine `hd jw b1 b2 t1 t2 fl`, every stroke runs through it; iron = parts `bn0..4` bands, `fa`/`fb` decks, `lk` the lock on his forehead (weak spot when he lies there), `hp`/`rd` harpoons and riders, four chains `k<c>_<i>` + anchors `an<c>` (ropes with weight); `ev`/`eg` = eyes under the spell / free. Anims Glide, Riders fire, Ram the island, Inhale, Chain whips, Crash, Set free, Free.
  **Second look** (owner: "Make the bosses more detailed and enhance their animations. No questions."): whale = scars, barnacles, knobs, garden with a birch on his nose, hanging vines, old harpoons, eyelids, a throat that swells (`th`), spout (`SP`), seven sky fish; fortress = ram figurehead, cogs, crane with cage, lamps, shields, marching crew. Movement: `SPR` = every loose part is a spring that follows late and overshoots; `quake` = rattling after a blow, `bend` = the spine bends sideways, `gasp` = breath, `blink`. Bastion = drawbridge jaw `br`, pupils `ir` and lids `lu/ld`, clockwork `gc`, pistons `pi`, plates that open `pl`, rib claws `ra/rb`, bell, crew; new anim Roar.
  Parts must come after their parent: `mk` in this file sorts them.
  `sk_bast` Iron Bastion = last form (up to 13 blocks): hangs on its own fire and pulls itself along on six chains, the gate is its mouth. Harpoon storm, Gate fire, Cannons, Fall. Plan of the fight: 1 riders shoot from his back, break the four anchors in the islands; 2 he attacks himself, crashes, hit the lock; 3 he is free and rams the Bastion, its furnace lies open. Draw both at 0.7 in the game.
**Map, in work** (Jan 1): block `===== SKYREEF ISLES =====` in momo.js, object `SK` = everything in tables (`ISL` islands, `FE` flying, `TI` tipping, `BR`/`BT` breaking, `RO` ropes, `UP` rising wind, `GU` gusts, `ZA`/`ROD` lightning and copper rods, `PR` things), blocks 70 to 75 (`SK.block`), models `js/sky_world.js` (`si_*`). Collision of moving pieces = boxes in `G.dyn`, moved in `SK.pre` (they carry the hero), rules in `SK.post`. Gaps for everybody: at most 3 blocks.
`tools/sky_walk.py` = a bot walks everything incl. all side isles, scale, sails and ropes; prints `done:true` for momo, rook and rusty (Jan 2; the pure way takes 3–4 min, the rest of the 40 min must come from fights, quest and bosses). Run it after every change of the map.
Places where somebody lands or jumps off stay free of trees (`SK.open9`). The three convoy ferries share one beat (9 s), each waits for the next. `E.low` must follow the hero on a rope (long ropes go 15 blocks down), or the game takes the ride for a fall. Hand-placed trees and ruins: `SK.HAND`, wild grass in town: `SK.garden`.
Done: map, portal `portal9`, song `sky`, ambience, flyover, run save. World 9 is on the world map only when `window.__sky` is set; the game builds its models only when world 9 loads (`skyLater`).
Private test page for the owner: artifact "Skyreef Isles: test" (slug 50f4ac70-ee19-44ba-b754-192d8d5bd311) = the game with `window.__sky=1` and a button that goes straight there (its index.html is made from index.html, see `tools/sky_test_page.py`). Never put world 9 into the public game before it is finished.
**Living grass** (owner, Jan 2: "make the grass better"; he chose everything: tall thick meadows, natural colours, soft hills, more kinds of plants; wind waves, bends under feet, can be cut; "wild sides, clear path"). `js/sky_grass.js` (`SKYGRASS`, no GL, before sky_world.js on all pages): `tuft seed fern clover flower lupin stone`, `block` = all plants of one block, `tone`/`PAL` = four natural ground colours (also used by `SK.block`; the same colours in `M` of sky_isles.js).
  Each chunk gets its own mesh (`SK.meadow`, `c.V`, mesh flag `grass`), drawn after the hero and without shadow. |normal|-1 = height above the root; the vertex shader bends it (`gr` = time, strength, direction; `ft` = up to eight feet, from `SK.wind`). `SK.gw`/`SK.wl` = how wild (0 = way, buildings, chests, rim), `SK.hl` = soft hills (drawn only, feet are lifted by `I.hy`).
  `SK.mow(x,z,r,y)` cuts (the blade itself through `I.wm`, attacks of the army, dives); `SK.cut` = heights per pixel, grows back after 9 s; a block is written again in place, so its number of corners must never change. Model `si_grass` (`SK.plant`). The moving islands still have drawn, stiff grass in the same colours.
**The army in the game** (Jan 2): block "the Hollow Maker's army in the game" in momo.js: `SK.ARMY` = where (new groups only at the end), `SK.STAT/SIZE`, `SK.foe`. An attack is a **scene**: the instance stands still at `e.b`, the pose moves the body and writes `I.op`, `e` follows; hits happen at the times of the pose. So times in `SK.foe` and in js/sky_army.js must match. `E.tok` = who may attack (soldiers together through `packCall`, one blade storm, one hook, one hawk at a time).
  Soldiers climb over the edge (`hide` → `climb`), jumpers somersault in (`arrive`). Hooked: roll = torn free. Carried by a hawk: three blows = free. Stuck blade/hook = 1.8 times damage. Wind knight: front blocks all, back 1.6 times, bare during the Armour storm. Lightning also hurts them. Never name a field of an instance `cx`/`cz`: the renderer takes it for a chunk.
  Tests: `CHROME=… python3 tools/eval_game.py tools/sky_army.js` (every group, all states, hits). `tools/sky_walk.py` takes the army away first.
Still missing: both bosses, mini boss (siege tower), village with sailors and the four lost islands, songs `mini9`/`boss9`.

### Thornwood water and lily pads
- Swamp water colour is `swampC(X,Z,frame)`: soft drifting patches of several greens, no sparkles. Lily pads (block 17, standing height 5 = flush
  with the water) are drawn per cluster by `lilyBlock` from `LILY` (centres recorded in `buildLevel`): one round leaf with notch, veins, rim and sometimes a flower.

### Difficulty and drops
- `SET.diff` = easy/normal/hard/heroic (`DIFS`): enemy health (`spawnEnemy`), damage per hit (`hurt`) and hearts
  (`maxHP()`, use it instead of `HERO[..].hp`). Chosen on the start card (`#sdiff`) or in the Esc settings; `setDiff`
  rescales living enemies and your hearts.
- Gear drops favour weapons (`pickW`: 60% while one is missing); ordinary foes drop a missing weapon 4% of the time
  (elites 50%); chest and mini-boss gear chances are higher.

### Mazes and invisible fences
- Maze wall blocks (type 31) are drawn as the ground around them: `MAZEL[theme]=[top,body]` block types, used by
  `blockVox` and by the moving `mwall_<theme>` models.
- `LF.fence()` runs at the end of `newGame` (not in Petal Meadow). It does a reachability pass over standing spots
  for Momo (climb 2 blocks, may only climb onto the playable area) and Rook (climb 4, anywhere). The playable area
  (`DES`) is the route corridor (`CELL` distance ≤ radius + 0.3), branches, rooms, mazes, doors (+7), cracks, pads,
  platforms, lock-ins, the shaft and the cells of objects. Spots only Rook reaches, and off-route spots 2+ blocks above
  the route floor, get a player-only invisible wall `FLO..FHI` (to far above jump height). Maze walls are always fenced
  from 3 blocks above the maze floor. `hits()` checks `LF.fenceHit` for the player only; enemies, camera and items ignore it.
- Also fenced: eroded rock (`ERO`), door side walls 2+ above the door floor, the bramble ring. A door's playable zone
  (±7) only includes ground at most 3 above its floor. A second pass with all doors closed fences every spot Rook
  could reach by a 3-block climb that Momo cannot reach yet (never path corridor cells).
- Gap jumps in the reachability model: up to 6 cells at the same height or lower, up to 4 cells landing 1 higher.
- Fences hold enemies too (`eBar` in `eMove` and the shared enemy movement; bosses excluded): no enemy walks or flies onto a fenced cell.
  `eSafe` moves an enemy off a fenced cell: for every enemy after `LF.fence()` in `newGame`, and for later spawns (lock-ins, ambushes).
- `EMK` (built at the end of `LF.fence`) = the spots of the playable area that Momo can stand on. Foes may only stand there (`eBar`), never with their body in a wall (`eClip`). `tools/foe_places.py` checks worlds 2–6 at the start and after a walk through the level.
- **Gateways stay free**: `clearDoorways` (last terrain step) removes rock right before and behind every gate and gives the bramble gate a dry crossing; the bramble ring's fence leaves out the gateway
  (it once ran straight across it, so the bog wyrm's arena could not be entered). `tools/bog_gate.py` walks every hero in, also after a knock-out and a reload.
- Cells holding an object are never fenced. After changing terrain, doors or features run `tools/fence_check.py`,
  `tools/door_bypass3d.py` and `tools/reach_all.py` (both with `BASE=` an older build's index.html to compare).

### The square round the hero
- Owner: "a square with a square hole around the player glowing in a colour according to the character to see him through walls and distance"; then (Dec 31): "**The square must be on the floor and purely glowing**". `heroSq` (where, how big), `heroGlow` (own small shader, only added light, drawn after the world and before the hero; behind walls at 55 %),
  never narrower than `HBMIN` pixels, stays on the ground while he jumps. `heroBox` is only the software fallback. Never again a frame over the picture. Colours `HCOL` (Momo pink, Rook blue, Rusty orange), also used for the silhouette behind walls. Hidden in flights and cutscenes. **A new hero needs a colour in `HCOL`.**

### Advanced aiming (`SET.aim`, Esc settings)
- `AIM` holds the mouse position (`pointermove`, mouse only), the last tap (`AIM.tap`, valid 0.45 s), the held left mouse button (`AIM.mb`, counts as attack) and the gamepad right stick (`AIM.stick`).
- `aimUpdate(dt)` (start of each play step) casts a ray from the camera (`CAMR`, saved in the renderer) through the pointer: an enemy under the pointer is locked
  (`AIM.tgt`, flyers too), otherwise the point at Momo's chest height. It sets `AIM.ry`/`AIM.pt` and drops an `aimmark` reticle fx.
- Every attack starts with `faceAim(range,ang)`: aim direction when `AIM.ry` is set, else the old snap to the nearest foe. Arrows get `vy` toward the aimed height; a held bow turns to the aim.

### Loading screen and world flyover
- `#boot` (stage.js) + `BOOT` (momo.js) is only an overlay (title, real progress bar, tips, "Press any key"); the animation behind it is the
  3D world tour (`js/tour.js`). Startup `runSteps` builds the tour grid and first chunks first (`buildTourG`, `TOUR.primeG`), so the flyover starts at once, then the model
  generators (`buildAllG`, `extraModelsG`, `frostModelsG`; `buildAll()` etc. still exist as plain wrappers), then `TOUR.finish()` places the
  tour's landmarks and creatures. frame() calls `tourTick`/`tourOff` and draws the tour even before `built`.
- `loadWorld(lvl,then)`: the overlay with the tour locked to that world's biome (`TOUR.lock`), shown at least ~1.8 s, while `levelSteps(lvl)`
  (what `loadLevel` runs) build the level in slices, then `then()`. Used by `playFrom` and `startTravel` (which snapshots the old world first).
  Afterwards `startFly()`: state `fly`, the camera races along `SAMP` from the arena back to the village with the world's title card (`#cine`), circles the hero and
  becomes the game camera; any key or tap skips (`stepFly`/`endFly`). `#hud` gets class `fly` (everything but the title is hidden). Terrain is built in slices (`flyBuild`); the flight waits for it.
- **Both flights use `Firefly` (js/tour.js)**: a small flight model that darts, hovers (looking at a creature or building from `spots()`), loops, leans into turns (`cam.roll`), has a wide lens (`cam.fov`) and stays
  above `floor(x,z)` and above things in the way. `rate` = how fast the caller moves the anchor on. `tame()` calms it (start card), `prefers-reduced-motion` too.
  `tools/firefly_film.py` films it frame by frame (`WHAT=tour BI=0,3` or `WHAT=fly LV=1..6`): no jumps, turns under ~170°/s, never inside the ground,
  no hard stops (`braking` 99 % under ~500, max under ~900). Everything eases: the goal, the spring, `rate`; the circle round the hero starts with the speed the firefly has (`her`, quintic Hermite) and ends at rest.
  `tourLeave` fades the loading flight out before `newGame` (which blocks for a moment); the flyover fades in.
- Under Playwright (`navigator.webdriver`) the overlay, tour terrain, world loader and flyover are skipped so tests stay synchronous;
  set `window.__bootTest=1` in an init script to test them (`__vox.BOOT`, `__vox.fly()`).

### Cinema (`js/cinema.js`, after grove_mobs.js on all pages) – the owner's answers (Jan 1)
- "Make the intro more cinematic and hint the final boss with its shadow": new opening film, boss entrances and the tutorial (not the world flights). One long unbroken shot; film 35 s the first time, then short (from `CUT`; flag `momo3d-film` in localStorage); any key skips.
- Story of the film (`X.film`): the last battle of the old heroes (`old_blade` Aldric, `old_bow` Ysolde, `old_hammer` Brannoc against `dark_sol`), meteors, one relic flies over the worlds and lands beside the three heroes, title. It uses the blocks of the tour (`T.film`, `T.win`, `T.bias` in tour.js). Camera keys `SH`.
- **Last boss = The Hollow Maker** (`maker`, "planned"; mix of three ideas he chose: forged the three relics and wants them back, huge horns and a ring of burning stones, empty giant armour without legs, endless arms). Shown **only in the tutorial, only as a dark shadow** that casts a meteor shower. Never show him clearly before his own world.
  **Second look** (owner: "More detail, more wrath"). His answers: helmet torn open into a roaring mouth, burning eyes, rage cracks, **purple flames**; forged layers, battle damage, a forge working in his chest; the same four weapons but better; **slow and crushing** movement.
  Purple (`VIO`; lighter values burn out to white) = his wrath, orange only for the iron on his anvil. `AR` = an armour part whose cracks are cut out as two pictures (`n+'x'` dim, `n+'y'` raging), `stab` = weapons stuck in him, `lam` = limb of plates, `hole`/`cut` = damage. Anims `Roar`, `Crush`, `Drags himself on`.
  In the tutorial (`I.ig`) he stays a shadow: cracks dim, no breath of fire, they flare only when the fist closes.
  **Cloak and skirt are real cloth** (owner: "move more naturally, as if he is in a hurricane"): `CLOTH` = 9 strips of 8 pieces and 7 of 4, points with weight, tied to their neighbours, pushed by gusts and whirls (`CLW` direction, `U` strength, `fan` = spreads them like a torn flag). Never one stiff piece per strip again. The first storm (`U` 330, fast whirls, cloak over the shoulder) was "Too wild": keep it strong but steady, with slow heavy waves (`U` 200). The storm blows to his left: spear and hammer float further forward so the cloak does not cut through them.
- Meteor night (`X.doom`, state `doom`, started by `tutTick` step 7): 12.6 s film, then the run through falling meteors to the orb (marks before every hit, a wall of fire behind, hearts never reach zero, dome of light round the orb, the hero stays on the glade's way `WAY`). `newGame` calls `CIN.doom.end()`.
- Boss entrances (`X.shot`, table `SHOT`): 12 s, one shot per boss; keys `[time, distance, angle, pitch, look height, lens]`; `w` bends the old `CINE` clock so it fits. Inside the arena, whole boss between the bars when distance > 1.05. A retry stays short, mini bosses have none. **A new boss needs a row in `SHOT`.**
- Under Playwright film and night are off unless `__bootTest=1`. Tools: `cinema_film.py OUT COLS film|short|doom t0,t1,step`, `boss_scenes.py OUT "1:queen"`; through `eval_game.py`: `doom_run.js` (bots run), `boss_skip.js` (ends and skips; two or three bosses per run, memory).

### World tour (loading animation and start card background)
- `js/tour.js` (loaded before momo.js on both pages): a strip of ten biomes (`BIO`: the six worlds plus the future Volcano Forge, Sky Islands,
  Sunken Reef, Haunted Grove), 50×500 blocks, 50 per biome. It is a **real block world drawn by the levels' own code**: `buildWorld` fills a
  block grid (`CEL` surface per biome, path at height `PH`), and `buildChunkG` / `blockVox` / `treeVox` / `roughChunk` draw it.
  `within(ST,theme,f)` (momo.js) lends the builder the tour's grid and theme for one step and then restores the level's globals.
- Each future world has its own mood (owner's choice): **Forge brutal, sky bright, reef mysterious, grove creepy**.
- Future-world blocks are in `TOUR_BLOCK`: 40 basalt columns, 41 glowing basalt, 42 reef sand, 43 reef rock, 44/45 grove grass/soil, 46 cloud, 47 forge road, 48 waterfall, 49 grove cobbles, 50 flowing lava, 61/62/63 sky grass/soil/marble
  (51–60 belong to Frostbite Peaks). Plants are in `TOUR_TREE`: -50 dead tree, -51 coral, -52 kelp, -53 obsidian claw, -54 mushrooms, -55 lava cone, -56 burnt ribs, -57 cloud blossom, -58 sky crystals, -59 bushes/pinwheel, -60 coal lamp,
  -61 anemone, -62 jar/ship's wheel, -63 lantern post with crow, -64 skulls. Landmark/creature positions are in `layout()`.
- Chunks are big (~100k vertices), so only those around the camera exist: `T.stream` builds nearest first in small time slices, frees the ones behind;
  the camera slows down if terrain is not ready; `T.primeG` builds the first stretch as a loading step; `T.free` drops everything when the tour ends.
  `TOUR.go(lock)` restarts the flight for one biome (0–9) or all (-1).
- Future-world models (`tr_*`, kind `tour`, animated by `TOUR_POSE`, two Lineup rows) are built by `futureModels`: per world a landmark (`tr_anvil`, `tr_temple`, `tr_galleon`, `tr_face`), a guardian (`tr_colossus`, `tr_griffin`, `tr_angler`,
  `tr_banshee`), a creature or two (`tr_imp`, `tr_ray`, `tr_jelly`, `tr_ghost`, `tr_wisp`) and props. Helpers there: `el`, `seg`, `horn` (curved), `chain`, materials `CRK` (lava cracks), `IRON`, `MAR`, `STO`, `BRK`. `tools/big_shots.py` takes large pictures of single models.
- While the loading overlay is up or `G.state==='start'`, frame() calls `tourTick` → `TOUR.step` and draws `TOUR.list` instead of `insts`; the stage
  gets class `tour`. Leaving restores light, background and camera.
- `tools/tour_shots.py` – a screenshot of each biome (`BI=0,3`, `POS=.35`).

### Sound (`js/sound.js`, wired up in momo.js by `sndTick`)
- `TRACKS`: one theme per world (`meadow`, `mine`, `thorn`, `crystal`, `dunes`, `frost`), places of world 6 (`sled`, `icecave`, `hold`), `title`,
  bosses `boss1..6` (three layers by phase/health) and mini bosses `mini2/4/5/6`. Songs are written as scale degrees; `u`=2 steps per token, `bar` 16 or 12.
  A song's sections must be as long as their `prog`. `hot` drums play while foes are near, villages play without drums. `LOUD` balances the songs.
- `AMB`: wind plus random events per place. `F`: effects; `LEVEL` sets the volume per kind (step, swing, hit, die, roar, amb).
- Instruments: `ks` = plucked strings (Karplus-Strong, cached per note), the rest oscillators. `open()` gives a song its stage: one bus per part (`STAGE` pan), chorus for pads,
  ping-pong echo. `step()` varies each round: harmony voice, bass runs, fills in the last bar of a section, swells, small timing/loudness changes; `o.ult` adds the ultimate layer,
  boss phase 3 is two semitones higher (`T.tr`, also used by `scale`). Master: limiter → soft ceiling → `mood()` filter (pause, last heart) → `duck()` (big effects push the music back).
- **Never make a plain beep.** The game's `tone()` goes through `cue()`, which turns it into a designed voice (triangle = bell in the song's key, sawtooth = growl, square = click or crack, sine = blob).
  Important events get their own entry in `F`. `sndAt(x,z)` places the next sounds on the screen (set for every enemy in `stepEnemies`; call `sndAt()` to reset). `VOICE` = idle noises of creatures.
- `tools/sound_live.py` plays the real game with sound and measures the output.
- `sndTick` (every frame) picks song, ambience and echo from the place (`sndPlace`) and boss (`sndBoss`), and derives steps, jumps, landings, swings,
  chests, checkpoints and falls from changes in the player's state. Ground → `SURF` (block type), enemy → `EHIT`/`EDIE`, boss voice → `EROAR`.
  **New enemy, boss, ground block or world: add it to these tables.** No compressor on effects: Chrome's eats short sounds.
- `tools/sound_check.py` renders every song and effect offline (loudness, clipping, WAVs in `shots/snd`).

### Rendering & settings
- WebGL renderer with a software fallback (`SOFT`). `meshG` is the GL mesher and `buildChunkG` the chunk builder; both are generators (use `mesh`/`buildChunk`
  to run them in one go). Blocks buried two or more deep (`buried`) are filled plainly. Particles are drawn in one batch (`ptBatch`).
- **Chunk seams**: everything a chunk draws near its border (blocks, rough rock, tufts, drips, mushrooms, trees) must also be put into the neighbour's grid (`bx0-2..bx1+2`, trees within 30 voxels),
  or the face behind it is left out and the block is see-through there. `tools/seam_check.py` counts such holes in all worlds: must be 0. No faces are masked out in the tour, because the firefly camera turns around.
- **The zoom is locked in the game** (owner's choice): wheel and pinch do nothing, `camFollow` eases `cam.dist` back to 150; only boss fights, cutscenes and flights move it. The viewer still zooms.
- Graphics quality `GQ` = high/med/low via `GQS` (resolution, lights, halos, shadows, view distance, particles,
  fireflies, single-colour water). Settings object `SET` (music, volumes, shake, panels) saved in localStorage
  (`momo3d-set`, `momo3d-gfx`). Esc opens the pause/settings box. There is no lighting setting in the game; each level picks sun or torch.

### Dying (`GH`, block "dying" before the run save)
- Owner's choice, the same on every difficulty (not in the tutorial): `GH.die(msg)` is called by every knock-out, right before `respawn()`.
  1. Ordinary enemies beaten since the last checkpoint come back (`GH.log` = spawn indexes, `e.s0` = start state taken in `RUN.enter`); doors, puzzles, bosses, ambushes stay done.
  2. Curse `G.curse`: one maximum heart less per death, never below 3 (`baseHP()` = without the curse, `maxHP()` = with it); lifted by a new checkpoint or a beaten boss (`GH.lift`).
  3. **Shadow** (enemy type `shade`, `GH.cur`): copy of the hero you died with, **made of black smoke** (owner's choice; see below), holds all gems you carried. Die again before beating it: its old gems are lost, it takes
     the new ones and **stays where it is**. It waits kneeling at the last safe spot outside arenas (`GH.hist`/`spot`), sleeps during boss fights and lock-ins, heals if you run away. The owner found it too strong: health halved (`GH.HP` 29) and it attacks less (`GH.PACE` = longer pauses and rarer hero moves, a combo goes on only 3 times out of 4). `bud` caps fast weapons.
- It has its own fake player `e.q`; `GH.as(e,f)` lends it to the hero poses (`posePlayer`, `hookDraw`). Fights by weapon type (`GH.attack`), rolls away from your swings, and has one hero move (`GH.special`: Momo glide dive, Rook flip, Rusty hook).
  **A new hero needs a branch in `special`, a new weapon type one in `attack`.** Saved in `RUN` as `gh`. Models `sh_momo/rook/rusty`.
- Smoke body: models with `m.shade` are drawn after everything else in the main pass: depth of the dense parts first, then see-through copies (`smv.z` = 5..0, each higher, further back along the movement and thinner). `smk` = amount, time, foot height, body height (negative = depth pass);
  noise in the shader lets holes drift up. `I.smk` adds smoke (waiting, rolling, being hit). Glowing voxels (eyes, weapon) stay solid; the smoke has a minimum brightness, or it vanishes in dark worlds. Puffs = parts `s0..s19`, posed in `pose()`. The software fallback shows only the puffs.
- `tools/shade_fight.py` (rules in all worlds, bot fights), `tools/shade_film.py` (pictures of its moves). `const`s are reachable for tests as `GH.max()` and `GH.wep()`.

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

### Boss kit (`BK`, every boss and mini boss)
- `BOSSN` lists them. Break meter: `BK.hit` (from `damage`) fills it, `BK.hold` stuns the boss for 3.4 s (double damage) once it is in one of its
  `BK.SAFE` states; Mossjaw and Rimefang use their own `stuck`/`dazed`. **A new boss needs an entry in `BOSSN` and `BK.SAFE`.**
- `bossBar()` (in `uiTick`) decides alone whether the health bar shows: `sndBoss()` fighting = on with `BNAME`, nobody fighting = off. A new boss needs a `BNAME` entry. `tools/boss_bar.py` checks every fight with and without your shadow.
- `BK.pick(e,list)` chooses the next attack (never one of the last two). `BK.line` draws the warning line of a dash; keep at least 0.5 s of warning.
- `BK.tick`: retry point where the player stood before the fight, short intro on a retry (`BK.seen`), meter in the HUD.
  `BK.finish`: slow motion, gems by rank (S = no hit, A ≤ 4, B ≤ 9, C; mini bosses 2/5) and the result card; bests in `SAVE.best`. `BK.respawn` resets every boss.
- Moves added: Queen Gloop `bounce`/`spit`/`slide` and three phases (`stepQueen` in the kit), Mossjaw `arc`, Matriarch `swoop`, Prismarch `whirl`/`clap` and drifting, Sirocco `rush`.
- Ultimates (`ULT`, helpers `UL`): one named attack per boss that fills the arena, from ~36 % health (mini bosses 42 %), again every 36 s (mini bosses 26 s); `f(e,u,d,S)` runs
  each frame, `h` is the hint in the banner `#ultb`, afterwards the boss is worn out (stunned). Other foes freeze meanwhile. **A new boss needs an `ULT` entry**, and
  `tools/ult_fair.py` (a bot that dodges by walking and jumping only) should take 0–1 hits, 2 at most.
- Perfect dodge (`BK.dodge`/`BK.danger`): a roll started just before a hit = slow motion and +28 % break meter. The camera keeps boss and hero in view.
- `tools/boss_fights.py` simulates every fight including a knock-out and the retry.
- **Hard bosses** (first tuned to ~2 min / ~6 min, then the owner found them too hard: health halved, longer signals and rests; now about 1 min per mini boss and 2–3½ min per boss). The block "hard bosses" after the kit wraps `BK.hit/hold/tick/respawn`:
  `BK.HP` health, `BK.AR` armour (= the old break meter, shown as a bar that empties; while it holds, hits do 35 %; broken = 3.4 s stun, then 5–7 s open, then it closes), `BK.shield` (every hit goes through it; also caps very fast weapons),
  `BK.press` → `e.rp` (thrown off after too many hits up close, ring of marks as warning), `BK.seek` → `e.ev` (sidestep a swing or arrow; Mossjaw and Prismarch block instead), `BK.rate` (chains of 2/3/4 attacks, short pauses in between, one real pause),
  `BK.arena` (themed hazards `BK.HZ`: rain, line, cross, burning rim, cage; the rim strikes if you linger there), a heart about every 5 % health when you are hurt. `I.ovr` = whole-body lean/squash, applied in `pose()`.
  **A new boss needs an entry in HP, AR, PAUSE, COL and HZ.** Tune with `tools/boss_dps.py` (a bot that only stands and hits: aim at about 60 s and 110–200 s with Ember Fang).
- **Signals and rests** (owner's choice, +0.75 to 1.25 s depending on the attack): `BK.SIG[boss](e,st,state)` returns `[length, extra]` while an attack only warns; `BK.rate` slows the boss's clock there, so poses and marks stretch with it.
  `BK.rest` freezes the boss after each attack for the same extra time (`e.idl`), `BK.stretch` lengthens ground marks and hazards that are their own warning, ultimates run at 62 % speed. **A new boss attack needs a `SIG` entry.** `tools/boss_signals.py` measures every signal and rest.
- Anything that changes arena blocks must set `LF.dirty=1`, or a replay starts in the broken arena.

### Bosses (selection)
- Mossjaw the Bog Wyrm (Thornwood): health in `BK.HP`, hittable whenever his head is up (`wyUp`, `tgtXZ`), double damage while stuck after a lunge.
  Fangs are searched onto the jaw surface (never place teeth at fixed coordinates). Tail `wtail` = five segments + club (kind `wtail`, `inst.rx` curls it).
- Gloomwing: hangs upside down from a stalactite perch (`perch` part, shown only while `hang` is 1) with the wings wrapped round the
  front; it peeks one wing open now and then.
- Hex Owl Matriarch (mine vault): model `matri`, kind `matri`. Layered owl wings (`FE` feathers; rest pose folds them along the flanks).
  `stepMatriarch` sets `I.act` (volley/nova/feathers/summon/dive/beam/trans), `I.actT` (= state time) and `I.dphase` (dive) so the pose is
  choreographed to the attack timing. Hex-eye beam (phases 2–3) sweeps a damaging line; every attack has its own particles/fx.
- Sirocco: each phase has its own storm (dust devil / glass storm with shard tiers / firestorm with boulders), scaled per phase in the pose.
- Prismarch: the heart gem sits in a geode carved into the chest; part `aC` is the geode's rim crystals (armour). Crystal size/count grow per phase (`G2`, `GR`).
- The Grumble King was removed.

### Models: shared helpers and animated props
- `xtalV(v,…)` faceted crystal, `stoneC(x,y,z)` stone courses, `JETP(c1,c2,c3,steam)` pad jets: water = `jet` core, `crown` spray, `mist`, `dp0..9`; steam = `jet` nozzle + puffs `pf0..7`.
- Flying carpet: kind `carpet`, eight strips `c0..c7` ripple in a wave, sparkles `sp` underneath.
- Animated kinds: `flag` (checkpoint strips, `FLAGON` alt map), `cart` (`inst.ride`/`wspin`, set in `stepRide`), `cauldron`, `cage` (`inst.hits`/`hitT`),
  `crumb` (four chunks; `inst.shk`, `inst.fallT`), pads spray on `inst.launch` and puff when idle, heart pod beats (lub-dub).
- Doors: key-door lock plate/cylinder/bolt are children of leaf `L`; the monster seal is obelisks `po`, a `veil`, ring arcs `o0..o5`, inner ring `r1`
  and eye sigil `sg` (rises from the ground; when `inst.rise` falls it flares, the arcs burst outward, the veil collapses, the obelisks sink);
  the bramble wall is two vine curtains `twL`/`twR` (withered alt colours) that part and sink; the cage padlock has crack parts `lc1`/`lc2`;
  the lever has a lamp `lamp` (alt green when pulled); the pressure plate's dust `d0..7` floats away while pressed and settles back; the vault door is steampunk: a gear train on the header (`gC` N10, `gL`/`gR` N6, crank gears `gL2`/`gR2` N8; module 1.6) whose
  angles are derived neighbour to neighbour in the pose (ratio + mesh phase; keep the slim tooth profile or the voxel teeth collide),
  pistons `pr0/pr1` on the crank pins, lock bars `ba0..3` that slide into the pillars, gauge needles `nd0/nd1`, steam `st0..7`.
- Portals: `portalModel(lv)` builds lv 2 (mine entrance), 4 (natural crystal arch) and 5 (dune pylon gate) separately; lv 1 and 3 use the stone gate.
- `V()` bounds must be integers (use Math.floor/ceil), or the voxel indexing breaks.

## Testing

Playwright + Chromium (headless). Scripts live in `tools/`; screenshots go to `shots/` (git-ignored).
Set `CHROME=/path/to/chrome` to use a specific browser, otherwise Playwright's bundled Chromium is used.

- `tools/regression.py` – loads every world with several weapons, then every viewer tab and light in `models.html`.
- Model-view tests (`door_models`, `lineup_shot`, `weapon_still`, the first half of `mossjaw_fight`) open `models.html`.
- `tools/doors_open.py`, `tools/keydoors_walk.py` – every door opens and can be walked through.
- `tools/door_bypass_check.py` – quick 2D reachability with all doors closed (`BASE=` to compare).
- `tools/door_bypass3d.py` – 3D standing-spot check with doors closed and fences, Momo and Rook: no new way around a door.
- `tools/reach_all.py` – doors open, mazes lowered: Momo can still reach every chest, key, lever, plate, cage, heart,
  checkpoint and the arena (`BASE=` to only fail on things that were reachable before).
- `tools/fence_check.py` – Rook cannot get onto maze walls or fenced walls (and can without fences); no object inside a fence.
- `tools/frost_play.py` – plays the special parts of Frostbite Peaks with real input (sled, puzzles, fire, den → key → door, Tuskbreaker, avalanche, wolves; `ONLY=name`).
- `tools/cracks_open.py` – hits every secret wall and ice wall in all worlds with each weapon type, walks through, reloads (`LV=6`, `W=twig`).
- `tools/key_sources.py` – every key door's level contains a real door key (`keydoors_walk.py` hands itself a key, so it cannot notice a missing one).
- `tools/map_png.py` – top-down map of a level as PNG (`LVL=6`).
- `tools/run_save.py` – save mid-world, reload, Continue: position, boss health, doors, chests… come back.
- `tools/model_shots.py out.png "id:Anim:t1,t2:yaw:pitch:zoom" …` – grid of viewer renders at fixed animation times (`window.__TT`).
- `tools/mossjaw_fight.py`, `tools/settings_box.py`, `tools/loadout_stability.py`, `tools/water_load.py`,
  `tools/gates_shots.py`, `tools/door_models.py`, `tools/lineup_shot.py`, `tools/weapon_still.py`.

Tips: call `ov(null)` after `newGame`; set `G.state='paused'` before screenshots; `window.__camHook=c=>{…}` overrides
the play camera; `gameStep(1/60)` advances the game deterministically.
