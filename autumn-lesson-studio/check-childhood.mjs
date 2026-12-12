import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=new URL('./',import.meta.url),c=vm.createContext({});
for(const f of ['fashion','trips','event','childhood-data','childhood'])vm.runInContext(fs.readFileSync(new URL(`dist/${f}.js`,root),'utf8'),c);
const get=name=>vm.runInContext(name,c);
const tracks=get('childhoodAudio');
for(const t of tracks){const text=t.parts.map(p=>p.text).join(' ');assert(fs.statSync(new URL(`dist/audio/childhood/${t.id}.mp3`,root)).size>10000);for(const q of t.notes||[])assert(text.includes(q[2]),`Missing evidence: ${q[2]}`);for(const q of t.mc||[])assert(text.includes(q[3]),`Missing evidence: ${q[3]}`);for(const q of t.matching||[])assert(text.includes(q[2]),`Missing evidence: ${q[2]}`);}
const count=s=>s.trim().split(/\s+/).length;
const essay=count(get('childhoodEssay').map(p=>p.en).join(' ')),report=count(get('childhoodTask1Model'));
assert(essay>=250,`Essay too short: ${essay}`);assert(report>=150,`Report too short: ${report}`);
const zones=get('childhoodZones');assert.equal(zones.length,20);assert.equal(get('childhoodNav').length,20);assert.equal(new Set(zones.map(z=>z.id)).size,20);
for(const z of zones)assert(z.content.length>300);
for(const name of ['chGrammar1','chReadQuiz','chVideoQuiz'])for(const q of get(name))assert(q[1][q[2]]!==undefined);
assert.equal(get('childhoodWordsA').length+get('childhoodWordsB').length,28);
const all=zones.map(z=>z.content).join('');const questions=(all.match(/class="question(?: gap)?"/g)||[]).length;
console.log(`Lesson 9: 20 zones, 28 vocabulary entries, ${questions} checked questions, essay ${essay} words, report ${report} words, 2 original audio files with verified evidence.`);
