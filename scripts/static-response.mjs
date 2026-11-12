import { readFile, stat } from 'node:fs/promises';
import { resolve, join, extname } from 'node:path';

const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8','.json':'application/json'};

export async function staticResponse(root,requestUrl) {
  let pathname;
  try {pathname=decodeURIComponent(new URL(requestUrl,'http://127.0.0.1').pathname);}
  catch {return {status:400,headers:{'Content-Type':'text/plain; charset=utf-8','X-Content-Type-Options':'nosniff'},body:Buffer.from('Adresse invalide.')};}
  let file=resolve(root,'.'+pathname);
  if(file!==root&&!file.startsWith(root+'/')&&!file.startsWith(root+'\\'))return {status:403,headers:{},body:Buffer.alloc(0)};
  let status=200;
  try {const entry=await stat(file);if(entry.isDirectory())file=join(file,'index.html');await stat(file);}
  catch {file=join(root,'404.html');status=404;}
  return {status,headers:{'Content-Type':types[extname(file)]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'},body:await readFile(file)};
}
