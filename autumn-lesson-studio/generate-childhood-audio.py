import asyncio, json, pathlib, subprocess, sys, tempfile
ROOT=pathlib.Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT.parent/'.mnu-tools'))
import edge_tts, imageio_ffmpeg
data=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs'),vm=require('vm');const c=vm.createContext({});vm.runInContext(fs.readFileSync('dist/childhood-data.js','utf8'),c);console.log(JSON.stringify(vm.runInContext('childhoodAudio',c)));"],cwd=ROOT,encoding='utf-8'))
out=ROOT/'dist/audio/childhood';out.mkdir(parents=True,exist_ok=True)
async def render(t):
    with tempfile.TemporaryDirectory(prefix='childhood-') as tmp:
        parts=[]
        for i,part in enumerate(t['parts']):
            path=pathlib.Path(tmp)/f'{i}.mp3'
            await edge_tts.Communicate(part['text'],['en-GB-SoniaNeural','en-GB-RyanNeural'][part['voice']],rate='-3%').save(str(path))
            parts.append(path)
        joined=pathlib.Path(tmp)/'joined.mp3';joined.write_bytes(b''.join(p.read_bytes() for p in parts))
        subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(),'-hide_banner','-loglevel','error','-y','-i',str(joined),'-c:a','libmp3lame','-b:a','64k',str(out/(t['id']+'.mp3'))],check=True)
        print('Created',t['id'],flush=True)
async def main():
    await asyncio.gather(*(render(t) for t in data))
asyncio.run(main())
