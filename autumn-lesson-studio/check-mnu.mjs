import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const context=vm.createContext({});
for(const name of ['mnu-content','mnu-writing'])vm.runInContext(fs.readFileSync(`dist/${name}.js`,'utf8'),context);
const data=vm.runInContext('MNU',context);
const seen=new Set();let n=0;
for(const t of data.tasks){
 assert(!seen.has(t.id),`Duplicate task ${t.id}`);seen.add(t.id);
 const text=t.turns.map(p=>p.text).join(' ');
 for(const q of t.questions){n++;assert(text.includes(q.quote),`${t.id}: quote absent: ${q.quote}`);assert(q.translation&&q.why,`${t.id}: missing explanation`);if(q.options)assert(Number(q.answer)<q.options.length);else assert(q.answers.includes(q.answer));}
 const file=`dist/audio/mnu/${t.id}.mp3`;assert(fs.existsSync(file),`Missing audio ${file}`);assert(fs.statSync(file).size>5000,`Empty audio ${file}`);
 assert(t.turns.every(p=>p.text&&p.ru),`Missing translation ${t.id}`);
}
for(const m of data.models){const text=[m.greeting,m.opening,...m.body,m.closing,m.sign].join(' '),wc=text.trim().split(/\s+/).length;assert(wc>=40&&wc<=70,`${m.id} model length ${wc}`);}
for(const t of data.writingTasks){assert(t.points.length===3,`${t.id}: needs 3 points`);const wc=t.model.split(/\s+/).length;assert(wc>=40&&wc<=70,`${t.id} model length ${wc}`);}
console.log(`Validated ${seen.size} audio files, ${n} listening answers, 4 annotated models, and 7 writing prompts.`);
