import fs from 'node:fs';
import vm from 'node:vm';
const context=vm.createContext({});
for(const name of ['fashion','trips','event']) vm.runInContext(fs.readFileSync(new URL(`dist/${name}.js`,import.meta.url),'utf8'),context);
const parts=vm.runInContext('eventAudio',context);
fs.writeFileSync(new URL('event-audio-sources.json',import.meta.url),JSON.stringify({'bus-stop':parts},null,2));
console.log(`Prepared ${parts.length} dialogue turns; ${parts.map(p=>p.text).join(' ').split(/\s+/).length} words`);
for (const name of ['eventTask1Model','eventTask2Model']) console.log(`${name}: ${vm.runInContext(name,context).trim().split(/\s+/).length} words`);
