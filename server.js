"use strict";

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");

const PORT = parseInt(process.env.PORT || "8100", 10);
const ROOT_DIR = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".glb": "model/gltf-binary",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

const COMPRESSIBLE = new Set([".html", ".js", ".css", ".json", ".svg", ".glb"]);
const cache = new Map();

function serveFile(req, res, filePath) {
  fs.stat(filePath, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not Found");
      return;
    }

    let entry = cache.get(filePath);
    if (!entry || entry.mtimeMs !== st.mtimeMs) {
      const raw = fs.readFileSync(filePath);
      const ext = path.extname(filePath).toLowerCase();
      entry = {
        mtimeMs: st.mtimeMs,
        mime: MIME[ext] || "application/octet-stream",
        raw,
        gzip: COMPRESSIBLE.has(ext) ? zlib.gzipSync(raw, { level: 6 }) : null,
      };
      cache.set(filePath, entry);
    }

    const acceptGzip = /\bgzip\b/i.test(req.headers["accept-encoding"] || "");
    const headers = {
      "Content-Type": entry.mime,
      "Cache-Control": "no-cache",
      Vary: "Accept-Encoding",
    };

    if (entry.gzip && acceptGzip) {
      headers["Content-Encoding"] = "gzip";
      headers["Content-Length"] = entry.gzip.length;
      res.writeHead(200, headers);
      res.end(entry.gzip);
    } else {
      headers["Content-Length"] = entry.raw.length;
      res.writeHead(200, headers);
      res.end(entry.raw);
    }
  });
}

const server = http.createServer((req, res) => {
  const cleanUrl = (req.url || "/").split("?")[0];
  let relPath = cleanUrl === "/" ? "index.html" : decodeURIComponent(cleanUrl).replace(/^\/+/, "");
  const resolved = path.resolve(ROOT_DIR, relPath);
  if (!resolved.startsWith(ROOT_DIR)) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    res.end("Forbidden");
    return;
  }
  serveFile(req, res, resolved);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`VFX Studio 1000 running at http://127.0.0.1:${PORT}/`);
});
