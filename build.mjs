// Validates the dataset, then writes the single-file app: node build.mjs
import fs from 'node:fs';
await import('./validate.mjs');
const u=p=>new URL(p,import.meta.url), data=JSON.stringify(JSON.parse(fs.readFileSync(u('data/case.json'),'utf8'))).replace(/</g,'\\u003c');
fs.writeFileSync(u('index.html'),fs.readFileSync(u('src/app.html'),'utf8').replace('/*CASE_DATA*/',()=>data));
console.log('Wrote index.html');
