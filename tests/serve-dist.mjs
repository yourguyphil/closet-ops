import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import process from 'node:process';
import { URL } from 'node:url';

const base = '/closet-ops/';
const dir = resolve('dist');
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
createServer(async (request, response) => {
  const path = new URL(request.url, 'http://127.0.0.1').pathname;
  if (!path.startsWith(base)) { response.writeHead(404).end(); return; }
  const asset = resolve(dir, path.slice(base.length) || 'index.html');
  if (!asset.startsWith(dir + sep)) { response.writeHead(404).end(); return; }
  try { const bytes = await readFile(asset); response.writeHead(200, { 'Content-Type': mime[extname(asset)] ?? 'application/octet-stream' }).end(bytes); }
  catch { response.writeHead(404).end(); }
}).listen(Number(process.env.PORT ?? 4173), '127.0.0.1');
