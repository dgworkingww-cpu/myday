// Publish the MyDay entry and its Vite manifest dependency closure only.
// TUSNYA has its own manually approved production release. Never delete or
// overwrite existing assets: an older game entry may still reference them.
import { readFileSync, existsSync, mkdirSync, copyFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { createHash } from 'node:crypto';
const [source='frontend-next/dist', target='next'] = process.argv.slice(2);
const root=resolve(source), out=resolve(target);
const manifest=JSON.parse(readFileSync(resolve(root,'.vite/manifest.json'),'utf8'));
const entry='index.html';
if(!manifest[entry]?.isEntry)throw Error('Missing MyDay manifest entry');
const seen=new Set(), files=new Set();
function visit(key){
  if(seen.has(key))return;
  const item=manifest[key]; if(!item)throw Error('Unresolved MyDay import: '+key);
  seen.add(key);
  for(const name of [item.file,...(item.css||[]),...(item.assets||[])]){
    if(typeof name!=='string'||!/^assets\/[\w.-]+$/.test(name))throw Error('Unexpected non-hashed asset path: '+name);
    files.add(name);
  }
  for(const dep of [...(item.imports||[]),...(item.dynamicImports||[])])visit(dep);
}
visit(entry);
if([...seen].some(key=>/\/games\/|tusnya-main|hub-main|hub-tv-main/.test(key)))throw Error('MyDay unexpectedly depends on games');
const hash=path=>createHash('sha256').update(readFileSync(path)).digest('hex');
// Validate the full plan before changing files. Shared hashed names must be byte-identical.
for(const name of files){
 const from=resolve(root,name), to=resolve(out,name);
 if(!existsSync(from))throw Error('Missing build file: '+name);
 if(existsSync(to)&&hash(from)!==hash(to))throw Error('Existing asset collision: '+name);
}
const html=resolve(root,entry);if(!existsSync(html))throw Error('Missing MyDay HTML');
const protectedEntries=['tusnya.html','hub.html','hub-tv.html'];
const protectedHashes=Object.fromEntries(protectedEntries.map(name=>[name,hash(resolve(out,name))]));
for(const name of files){const to=resolve(out,name);if(!existsSync(to)){mkdirSync(dirname(to),{recursive:true});copyFileSync(resolve(root,name),to);}}
copyFileSync(html,resolve(out,entry));
for(const name of protectedEntries)if(hash(resolve(out,name))!==protectedHashes[name])throw Error('Standalone game entry modified: '+name);
console.log(JSON.stringify({entry,files:files.size,imports:[...seen],protectedEntries:protectedHashes},null,2));
