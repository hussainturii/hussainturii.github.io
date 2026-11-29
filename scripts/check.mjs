import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, dirname, join } from 'node:path';
const root=resolve('_site');
const files=[];
async function walk(dir){for(const name of await readdir(dir)){const p=join(dir,name);if((await stat(p)).isDirectory())await walk(p);else files.push(p);}}
await walk(root);
const errors=[];let checked=0;
for(const file of files.filter(p=>p.endsWith('.html'))){
 const html=await readFile(file,'utf8');
 for(const rule of ['<title>','name="description"','<main id="main"','rel="canonical"'])if(!html.includes(rule))errors.push(`${file}: missing ${rule}`);
 if(/TODO|YOUR_EMAIL|PLACEHOLDER|lorem ipsum/i.test(html))errors.push(`${file}: placeholder content`);
 const matches=[...html.matchAll(/(?:href|src)="([^"]+)"/g)];
 for(const [,target] of matches){
  if(/^(?:https?:|mailto:|data:)/.test(target))continue;
  const [path,hash]=target.split('#');
  let dest=path?(path.startsWith('/')?resolve(root,'.'+path):resolve(dirname(file),path)):file;
  try{if((await stat(dest)).isDirectory())dest=join(dest,'index.html');await stat(dest);if(hash&&dest.endsWith('.html')){const content=await readFile(dest,'utf8');if(!content.includes(`id="${hash}"`))errors.push(`${file}: missing fragment ${target}`);}}catch{errors.push(`${file}: broken local resource ${target}`);}
  checked++;
 }
 for(const match of html.matchAll(/<img\b[^>]*>/g))if(!/\balt="[^"]*"/.test(match[0]))errors.push(`${file}: image missing alt text`);
}
if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log(`Checked ${files.filter(p=>p.endsWith('.html')).length} HTML pages, ${checked} internal links/resources, metadata, image alternatives, and page fragments.`);
