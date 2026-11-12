import { createServer } from 'node:http';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { staticResponse } from './static-response.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../dist/ben/browser');
const port = Number(process.env['PORT'] || 4200);
createServer(async (request,response) => {
  try {
    const result=await staticResponse(root,request.url);
    response.writeHead(result.status,result.headers);
    response.end(result.body);
  } catch {response.writeHead(500);response.end('Impossible de servir cette page.');}
}).listen(port,'127.0.0.1',()=>console.log('Aperçu local : http://127.0.0.1:'+port));
