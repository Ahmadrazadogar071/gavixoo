// Tiny static server for previewing the /out folder locally. No dependencies.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const root = path.resolve("out");
const port = Number(process.env.PORT || 3000);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };

http.createServer((req, res) => {
  let file;
  try { file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname)); }
  catch { res.writeHead(400).end(); return; }
  if (file !== root && !file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  let status = 200;
  if (!fs.existsSync(file)) { status = 404; file = path.join(root, "404.html"); }
  const ext = path.extname(file);
  const headers = { "Content-Type": types[ext] || "application/octet-stream" };
  if (file.includes("_next/static")) headers["Cache-Control"] = "public, max-age=31536000, immutable";
  let body = fs.readFileSync(file);
  if (/html|css|js|json|svg|xml|txt/.test(ext) && /gzip/.test(req.headers["accept-encoding"] || "")) { body = zlib.gzipSync(body); headers["Content-Encoding"] = "gzip"; }
  res.writeHead(status, headers).end(body);
}).listen(port, () => console.log(`Preview: http://localhost:${port}`));
