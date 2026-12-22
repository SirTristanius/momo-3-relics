"""Renders every song and effect of js/sound.js offline and prints loudness and peaks; writes WAVs to shots/snd (song: 24 s, bosses with all phases).
Needs numpy. SONGS=a,b to pick songs."""
import os, sys, asyncio, base64, wave
import numpy as np
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); OUT = ROOT + '/shots/snd'; os.makedirs(OUT, exist_ok=True)
JS = """async([id,kind,secs])=>{const C=new OfflineAudioContext(2,44100*secs,44100),out=C.createGain();out.connect(C.destination);let S;S=SOUND({ac:()=>C,music:()=>out,fx:()=>out,note:(d,o)=>S.scale('frost')(d,o)});Object.defineProperty(C,'state',{value:'running'});
 if(kind==='song'){const T=S.TRACKS[id],n=S.open(T),sd=60/T.bpm/4;n.g.gain.value=1;let t=.05,k=0;while(t<secs-1.5){const u=t/secs;S.step(T,k,t,sd,n.o,{L:u<.33?1:u<.66?2:3,hot:u>.5?1:0,ult:u>.9});t+=sd;k++;}}
 else C.suspend(.5).then(()=>{S.play(id,1,id==='door'?'stone':'snow');C.resume();});const t0=performance.now(),b=await C.startRendering(),ms=performance.now()-t0,l=b.getChannelData(0),rr=b.getChannelData(1),a=new Float32Array(l.length);let sd2=0,sm=1e-9;for(let i=0;i<l.length;i++){a[i]=(l[i]+rr[i])/2;sm+=a[i]*a[i];sd2+=(l[i]-rr[i])**2/4;}window.WID=[Math.sqrt(sd2/sm),ms/secs/10],q=new Int16Array(a.length);let mx=0;for(let i=0;i<a.length;i++){mx=Math.max(mx,Math.abs(a[i]));q[i]=Math.max(-1,Math.min(1,a[i]))*32767;}let s='';const u8=new Uint8Array(q.buffer);for(let i=0;i<u8.length;i+=32768)s+=String.fromCharCode(...u8.subarray(i,i+32768));return [mx,btoa(s)];}"""
def save(n, a):
    w = wave.open(f'{OUT}/{n}.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(44100); w.writeframes(a.tobytes()); w.close()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None); pg = await b.new_page(); await pg.set_content('<p>'); await pg.add_script_tag(path=os.environ.get('SND') or ROOT + '/js/sound.js')
        songs, fx = await pg.evaluate("(()=>{const S=SOUND({ac:()=>null});return [Object.keys(S.TRACKS),Object.keys(S.F)];})()")
        pick = os.environ.get('SONGS'); bad = 0
        for n in pick.split(',') if pick else songs:
            mx, d = await pg.evaluate(JS, [n, 'song', 24]); a = np.frombuffer(base64.b64decode(d), np.int16); save(n, a); f = a / 32768; h = len(f)//3; rms = [20*np.log10(np.sqrt((f[i*h:(i+1)*h]**2).mean()) + 1e-9) for i in range(3)]
            print(f'{n:9s} peak {mx:.2f}  loudness dB', ' '.join(f'{r:6.1f}' for r in rms), ' width %.2f cpu %.1f%%' % tuple(await pg.evaluate('WID'))); bad += mx > 1
        if not pick or os.environ.get("FX"):
            for n in [q for q in fx if not os.environ.get("FX") or q.split("_")[0] in os.environ["FX"]]:
                mx, d = await pg.evaluate(JS, [n, 'fx', 4]); a = np.frombuffer(base64.b64decode(d), np.int16); f = a/32768; save('fx_'+n, a); r = max(np.sqrt((f[i:i+4410]**2).mean()) for i in range(0, len(f)-4410, 2205)); print(f'  {n}:{mx:.3f}/{20*np.log10(r+1e-9):.0f}', end=''); bad += mx > 1 or mx < .001
        print('\n' + ('FAIL' if bad else 'PASS')); await b.close()
asyncio.run(main())
