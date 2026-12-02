import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
const host=process.env.SITE_URL||process.env.VERCEL_PROJECT_PRODUCTION_URL||process.env.VERCEL_URL;
if(!host) throw new Error('Set SITE_URL to the public HTTPS address of the website');
const url=(/^https?:\/\//i.test(host)?host:`https://${host}`).replace(/\/+$/,'');
if(!url.startsWith('https://'))throw new Error('Player Card requires HTTPS');
await mkdir('public',{recursive:true});
await writeFile('public/index.html',(await readFile('index.html','utf8')).replaceAll('__SITE_URL__',url));
for(const f of ['player.html','mail.glb','preview.jpg'])await copyFile(f,`public/${f}`);
