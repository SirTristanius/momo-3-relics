// Shared page markup (stage, HUD, menus) for index.html (game) and models.html (model viewer).
// Written in place of this script tag so both pages stay identical.
document.currentScript.insertAdjacentHTML('beforebegin',`<main class="stage" id="stage">
 <div id="tourname"></div><div id="boot"><div class="bvig"></div><div class="blogo"><b><span>Momo</span> <i>&amp;</i> <span>the Three Relics</span></b><em id="bsub">A voxel adventure</em></div><div class="bbox"><div class="bmsg" id="bmsg">Stacking blocks…</div><div class="bbar"><div class="bfill" id="bfill"></div></div><div class="bkey">Press any key to start</div><div class="btip" id="btip"></div></div></div>
 <canvas id="gl" aria-label="3D view of the game models"></canvas><div id="tourfade"></div><div id="filmcap" aria-live="polite"></div><div id="filmtitle"><b><span>Momo</span> <i>&amp;</i></b><b>the Three Relics</b></div>
 <canvas id="halo" aria-hidden="true"></canvas><div id="ulv"></div>
 <div class="vig"></div>
 <div class="labels" id="labels"></div>
 <div class="hint" id="hint">Drag to spin · scroll to zoom</div>
 <section class="panel" id="panel" aria-label="Model controls">
  <div class="mname"><h2 id="mn">Momo</h2><span id="md"></span></div>
  <div class="ctr" id="anims"></div>
  <div class="ctr" id="opts"></div>
  <button class="ixo" id="ixo">☰ Index</button>
 </section>
 <section class="midx" id="midx" aria-label="Index" hidden>
  <div class="ixh"><input id="ixq" type="search" placeholder="Search" aria-label="Search the index" autocomplete="off" spellcheck="false"><button id="ixx" aria-label="Hide the index" title="Hide the index">–</button></div>
  <div class="ixk" id="ixk" hidden></div><nav id="ixg" aria-label="Groups"></nav><div id="ixl"></div>
 </section>

 <section class="hud" id="hud" aria-label="Game">
  <div class="sandfx" id="sandfx"></div><div class="frostfx" id="frostfx"></div><div class="blizfx" id="blizfx"></div><div class="darkfx" id="darkfx"></div><div class="flashfx" id="flashfx"></div><div class="hurtfx" id="hurtfx"></div><div class="tl"><div class="lvn" id="lvn"></div><div id="hearts" role="img"></div><div class="coldw firew" id="firew" hidden title="Your weapon burns: hit an ice wall before the flame goes out"><svg viewBox="0 0 7 7" aria-hidden="true"><path fill="#ff8a2a" d="M3 0h1v1h1v1h1v2h1v2H6v1H1V6H0V4h1V3h1V1h1z"/><path fill="#ffe08a" d="M3 3h1v1h1v2H2V4h1z"/></svg><span class="cbar"><b id="firef"></b></span></div><div class="coldw fogw" id="fogw" hidden title="Violet: the fog closes in, find light. Blue: your ghost flame"><svg viewBox="0 0 7 7" aria-hidden="true"><path fill="currentColor" d="M2 0h3v1h1v2h1v3H6v1H5V6H4v1H3V6H2v1H1V6H0V3h1V1h1z"/><path fill="#1a1024" d="M2 3h1v1H2zM4 3h1v1H4z"/></svg><span class="cbar"><b id="fogf"></b></span></div><div class="coldw" id="coldw" hidden title="Frost meter: warm up by a fire before it fills"><svg viewBox="0 0 7 7" aria-hidden="true"><path fill="#bfe8ff" d="M3 0h1v7H3zM0 3h7v1H0zM1 1h1v1H1zM5 1h1v1H5zM1 5h1v1H1zM5 5h1v1H5z"/></svg><span class="cbar"><b id="coldf"></b></span></div><div class="row"><div class="gem"><svg viewBox="0 0 6 5" aria-hidden="true"><path fill="#5ff0ff" d="M2 0h2v1h1v1h1v1H5v1H4v1H2V4H1V3H0V2h1V1h1z"/><path fill="#fff" d="M2 1h1v1H2z"/></svg><span id="gems">0</span></div><div class="gem" id="keyw" hidden><svg viewBox="0 0 7 5" aria-hidden="true"><path fill="#ffd34e" d="M0 1h3v3H0zM3 2h4v1H3zM5 3h1v1H5z"/><path fill="#5a3a1a" d="M1 2h1v1H1z"/></svg><span id="keys">0</span></div></div></div><div id="rprog" aria-hidden="true"><div class="rh"><span>Journey</span><b id="rpct">0%</b></div><div class="rt"><div class="rf" id="rf"></div><div id="rmk"></div><div class="me" id="rme"></div></div></div>
  <div id="brkt" aria-hidden="true"></div><div id="ultb" aria-live="polite"></div><div id="bres" aria-live="polite"></div><div id="mbb" aria-live="polite"><small>Mini boss</small><b id="mbbn">Prism Shardback</b></div><div id="boss"><span id="bossn">Queen Gloop</span><div><div id="bosstr"></div><div id="bossfill"></div><div id="bnt"></div></div><span id="bbrk"><i></i></span></div>
  <div id="cine" aria-live="polite"><div class="cb t"></div><div class="cb b"></div><div class="cc"><div class="cst"></div><div class="cnm" id="cname"></div><div class="csb" id="csub"></div></div><div class="cskip">E / tap to skip</div></div>
  <div id="tutp" aria-live="polite"><small id="tuts"></small><b id="tutt"></b><span id="tutd"></span><div class="tdots" id="tdots"></div></div>
  <div id="choose" role="dialog" aria-label="Choose your hero"><small>Who will carry the relics?</small><div class="chc"><button data-h="momo" aria-pressed="true"><b>Momo</b><span>5 hearts</span><span>Hold jump in the air to glide</span><span>Steady and safe</span></button><button data-h="rook" aria-pressed="false"><b>Rook</b><span>4 hearts</span><span>Jump again in the air to double jump</span><span>Faster on his feet</span></button><button data-h="rusty" aria-pressed="false"><b>Rusty</b><span>7 hearts</span><span>Jump again in the air to throw your chain hook</span><span>Slow but very tough</span></button></div><p><kbd>A</kbd><kbd>D</kbd> pick · <kbd>E</kbd> confirm · you can switch any time in the pause menu</p><button class="go" id="chgo">Choose Momo</button></div>
  <div id="toast" role="status"></div>
  <div id="prompt"></div>
  <div id="relics"></div>
  <div class="keys" id="keyhelp"><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> move</span><span><kbd>Space</kbd> jump</span><span><kbd>J</kbd> attack</span><span><kbd>K</kbd> roll</span><span><kbd>E</kbd> talk · open</span><span><kbd>L</kbd> loadout</span><span><kbd>M</kbd> music</span><span><kbd>Esc</kbd> pause</span></div>
  <div id="dlg" role="dialog" aria-live="polite"><div id="dlgn"></div><p id="dlgt"></p><small>Next ›</small></div>
  <div class="touch"><div id="joy"><div id="knob"></div></div>
   <button class="tb" id="bj">Jump</button><button class="tb" id="ba">Attack</button><button class="tb" id="br">Roll</button><button class="tb" id="bq">Gear</button><button class="tb" id="bl" hidden>Lantern</button><button class="tb" id="tk" hidden>Talk</button><button class="tb" id="bp" aria-label="Pause">II</button></div>
  <div class="ov" id="start"><div class="card"><div class="logo"><b>Momo <i>&amp;</i> the Three Relics</b><span>A voxel adventure</span></div><div id="startinfo"></div><div class="hsw" id="hsw1" role="group" aria-label="Hero" hidden></div><div class="sdiff"><b>Difficulty</b><div class="sopt" id="sdiff" data-k="diff"><button data-v="easy">Easy</button><button data-v="normal">Normal</button><button data-v="hard">Hard</button><button data-v="heroic">Heroic</button></div><small id="sdifd"></small></div><div class="sbtn"><button class="go" id="go">Begin adventure</button> <button class="go" id="gotut" style="background:#ffd34e;color:#3a2a08">Replay tutorial</button> <button class="go" id="golo" style="background:#b8a8ff;color:#22202a">Loadout</button></div>
   <div class="ctl"><div><b>Keyboard</b>WASD move, Space jump, J attack, K roll, E talk or ride, L loadout</div><div><b>Gamepad</b>Left stick move, A jump, X attack, B roll, Y loadout</div><div><b>Advanced aiming</b>Turn it on in the Esc settings: point with the mouse and click (or hold) to attack, tap a spot, or aim with the right stick</div><div><b>Touch</b>Joystick on the left, buttons on the right, pinch to zoom</div></div></div></div>
  <div class="ov" id="pause"><div class="card setc" role="dialog" aria-labelledby="seth"><div class="seth"><h2 id="seth">Paused</h2><span><kbd>Esc</kbd>resume</span></div><div class="hsw" id="hsw2" role="group" aria-label="Hero" hidden></div>
  <div class="pbtn"><button class="go" id="resume">Resume</button> <button class="go" id="plo" style="background:#b8a8ff;color:#22202a">Loadout</button> <button class="go" id="restart" style="background:#ffd34e;color:#3a2a08">Restart world</button></div>
  <h3 class="sett">Settings</h3>
  <div class="sets" id="sets">
   <div class="sr"><b>Difficulty</b><div class="sopt" data-k="diff"><button data-v="easy">Easy</button><button data-v="normal">Normal</button><button data-v="hard">Hard</button><button data-v="heroic">Heroic</button></div><small id="set_difd"></small></div>
   <div class="sr"><b>Graphics</b><div class="sopt" data-k="gfx"><button data-v="high">High</button><button data-v="med">Med</button><button data-v="low">Low</button></div><small>Low: no shadows, particles or glows, still single-colour water, half resolution, shorter view</small></div>
   <div class="sr"><b>Music</b><div class="sopt" data-k="music"><button data-v="1">On</button><button data-v="0">Off</button></div></div>
   <div class="sr"><b>Music volume</b><div class="sl"><input type="range" min="0" max="100" step="5" id="set_mv" aria-label="Music volume"><output id="set_mvo">100</output></div></div>
   <div class="sr"><b>Sound effects</b><div class="sl"><input type="range" min="0" max="100" step="5" id="set_sv" aria-label="Sound effects volume"><output id="set_svo">100</output></div></div>
   <div class="sr"><b>Advanced aiming</b><div class="sopt" data-k="aim"><button data-v="1">On</button><button data-v="0">Off</button></div><small>Attacks go where you point: the mouse, where you tap, or the right stick. Point at a foe to lock on.</small></div>
   <div class="sr"><b>Screen shake</b><div class="sopt" data-k="shake"><button data-v="1">On</button><button data-v="0">Off</button></div></div>
   <div class="sr"><b>Controls panel</b><div class="sopt" data-k="keys"><button data-v="1">Show</button><button data-v="0">Hide</button></div></div>
   <div class="sr"><b>Journey bar</b><div class="sopt" data-k="journey"><button data-v="1">Show</button><button data-v="0">Hide</button></div></div>
  </div>
  <div class="setf"><button class="sres" id="setreset">Reset to defaults</button></div>
 </div></div>
  <div class="ov" id="won"><div class="card"><h2>World 1 clear!</h2><p>Queen Gloop is defeated and Petal Meadow is safe again.</p><div class="stats" id="wstats"></div><button class="go" id="next">Next world</button> <button class="go" id="again" style="background:#ffd34e;color:#3a2a08">Play again</button></div></div>
  <div class="ov" id="mapov"><div class="mapw" role="dialog" aria-label="World map"><div class="maph"><b>The Realm of the Three Relics</b><span id="mapsub">Beat a land to open the roads that lead on from it</span><button id="mapx" aria-label="Close map">Close</button></div><div class="mapb"><div class="mapc"><canvas id="mapcv" width="320" height="200"></canvas><canvas id="mapfx" width="320" height="200" aria-hidden="true"></canvas><div id="mapnodes"></div></div><div class="mapi" id="mapinfo" aria-live="polite"></div></div></div></div>
  <div class="ov" id="loadout"><div class="inv" role="dialog" aria-label="Loadout">
   <div class="invh"><h2>Loadout</h2><span class="sp"></span><button class="ix" id="lclose">Done</button></div>
   <div class="invb"><div class="paper"><div class="col" id="lslL"></div><div class="pv"><div class="pvbg" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><canvas id="lprev" width="300" height="380" aria-label="Your hero in the current loadout"></canvas><div class="pvl" id="lpvl" aria-live="polite"></div><div class="pvr"><button id="lrl" aria-label="Turn left">◀</button><button id="lrr" aria-label="Turn right">▶</button></div></div><div class="col" id="lslR"></div></div>
    <div class="bag"><div class="tabs" id="ltabs"></div><div class="lfil" id="lfil"></div><div class="grid" id="litems"></div><div class="det" id="ldet"></div></div></div></div></div>
 </section>
</main>`);
