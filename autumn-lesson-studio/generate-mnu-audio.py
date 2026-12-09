"""Render original lesson scripts with two British neural voices. No API key required."""
import asyncio, json, pathlib, subprocess, sys, tempfile
ROOT=pathlib.Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT.parent/'.mnu-tools'))
import edge_tts, imageio_ffmpeg
VOICES=['en-GB-SoniaNeural','en-GB-RyanNeural']
ffmpeg=imageio_ffmpeg.get_ffmpeg_exe()
data=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),vm=require('vm');const c=vm.createContext({});vm.runInContext(fs.readFileSync('dist/mnu-content.js','utf8'),c);console.log(JSON.stringify(vm.runInContext('MNU',c)));"],cwd=ROOT,encoding='utf-8'))
out=ROOT/'dist'/'audio'/'mnu';out.mkdir(parents=True,exist_ok=True)
async def render(task):
    dest=out/(task['id']+'.mp3')
    if dest.exists() and dest.stat().st_size>1000:return
    with tempfile.TemporaryDirectory(prefix='mnu-audio-') as tmp:
        parts=[];speakers={}
        for i,part in enumerate(task['turns']):
            speaker=part['speaker'];voice=VOICES[1 if speaker in ['Dan','Ben','Amir','Speaker 2','Speaker 4'] else 0]
            # Numeric text is normalised by the neural voice; transcript retains the same answer.
            p=pathlib.Path(tmp)/f'{i}.mp3'
            await edge_tts.Communicate(part['text'],voice,rate='-5%').save(str(p));parts.append(p)
        joined=pathlib.Path(tmp)/'joined.mp3';joined.write_bytes(b''.join(p.read_bytes() for p in parts))
        subprocess.run([ffmpeg,'-hide_banner','-loglevel','error','-y','-i',str(joined),'-c:a','libmp3lame','-b:a','64k',str(dest)],check=True)
    print('Created',task['id'],dest.stat().st_size,flush=True)
async def main():
    sem=asyncio.Semaphore(3)
    async def run(t):
        async with sem:
            for attempt in range(3):
                try:await render(t);return
                except Exception as e:
                    if attempt==2:raise
                    print(t['id'],type(e).__name__,'retry',flush=True);await asyncio.sleep(2)
    await asyncio.gather(*(run(t) for t in data['tasks']))
asyncio.run(main())
