// Serves the ready-built Redon Films website. No installs and no build step:
// the pages are in site/, and chat.js holds the chatbot (needs ANTHROPIC_API_KEY;
// without it the chat widget uses its built-in answers).
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");
const { Readable } = require("node:stream");
const { pipeline } = require("node:stream/promises");

const ROOT = path.join(__dirname, "site");
const arg = process.argv.findIndex((a) => a === "-p" || a === "--port");
const PORT = Number(process.env.PORT || (arg > 0 && process.argv[arg + 1])) || 3000;

const TYPES = {
  ".html": "text/html; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".jpg": "image/jpeg",
  ".png": "image/png", ".webp": "image/webp", ".avif": "image/avif", ".ico": "image/x-icon", ".mp4": "video/mp4", ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};
const TEXT = new Set([".html", ".txt", ".css", ".js", ".json", ".svg", ".xml"]);
const REDIRECTS = { "/work/lasbela-connectivity": [308, "/work/connecting-pakistan/"], "/work/jhuggiwala": [307, "/work/"] };

const stat = (f) => fs.promises.stat(f).catch(() => null);

async function sendFile(req, res, file, st, status = 200, extra = {}) {
  const ext = path.extname(file).toLowerCase();
  const etag = `W/"${st.size.toString(16)}-${Math.trunc(st.mtimeMs).toString(16)}"`;
  const headers = {
    "Content-Type": TYPES[ext] || "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": file.includes(`${path.sep}_next${path.sep}static${path.sep}`)
      ? "public, max-age=31536000, immutable"
      : file.startsWith(path.join(ROOT, "_img") + path.sep) ? "public, max-age=2592000"
      : TEXT.has(ext) && ext !== ".svg" ? "no-cache" : "public, max-age=86400",
    ETag: etag,
    ...extra,
  };
  if (status === 200 && req.headers["if-none-match"] === etag) return res.writeHead(304, headers).end();

  if (TEXT.has(ext)) {
    headers.Vary = "Accept-Encoding";
    if (/\bgzip\b/.test(req.headers["accept-encoding"] || "")) {
      res.writeHead(status, { ...headers, "Content-Encoding": "gzip" });
      if (req.method === "HEAD") return res.end();
      return pipeline(fs.createReadStream(file), zlib.createGzip(), res);
    }
  }

  let start = 0, end = st.size - 1;
  headers["Accept-Ranges"] = "bytes";
  const range = status === 200 && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
  if (range && (range[1] || range[2])) {
    if (range[1]) {
      start = Number(range[1]);
      if (range[2]) end = Math.min(end, Number(range[2]));
    } else start = Math.max(0, st.size - Number(range[2]));
    if (start > end) return res.writeHead(416, { "Content-Range": `bytes */${st.size}` }).end();
    status = 206;
    headers["Content-Range"] = `bytes ${start}-${end}/${st.size}`;
  }
  headers["Content-Length"] = end - start + 1;
  res.writeHead(status, headers);
  if (req.method === "HEAD" || !st.size) return res.end();
  return pipeline(fs.createReadStream(file, { start, end }), res);
}

async function chat(req, res) {
  if (req.method !== "POST") return res.writeHead(405, { Allow: "POST" }).end();
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > 100_000) return res.writeHead(413, { Connection: "close" }).end();
    chunks.push(c);
  }
  const { POST } = require("./chat.js");
  const reply = await POST(new Request("http://localhost/api/chat", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": String(req.headers["x-forwarded-for"] || "") },
    body: Buffer.concat(chunks),
  }));
  res.writeHead(reply.status, Object.fromEntries(reply.headers));
  return pipeline(Readable.fromWeb(reply.body), res);
}

async function handle(req, res) {
  // One address for search engines: without www.
  if (/^www\.redonfilms\.com(:\d+)?$/i.test(req.headers.host || "") && (req.method === "GET" || req.method === "HEAD")) {
    return res.writeHead(301, { Location: `https://redonfilms.com${req.url.startsWith("/") ? req.url : "/"}` }).end();
  }
  const [rawPath, query] = req.url.split("?", 2);
  let p;
  try { p = decodeURIComponent(rawPath); } catch { return res.writeHead(400).end(); }
  const bare = p.replace(/\/+$/, "") || "/";
  if (bare === "/api/chat") return chat(req, res);
  if (req.method !== "GET" && req.method !== "HEAD") return res.writeHead(405, { Allow: "GET, HEAD" }).end();
  if (Object.hasOwn(REDIRECTS, bare)) return res.writeHead(REDIRECTS[bare][0], { Location: REDIRECTS[bare][1] }).end();

  const file = path.join(ROOT, p);
  const safe = (file === ROOT || file.startsWith(ROOT + path.sep)) && !p.includes("\0");
  let st = safe && (await stat(file));

  // The two large sizes of each picture are stored once, as a 1600px AVIF, to keep the upload small.
  // Browsers without AVIF get the 750px WebP. "private" stops a shared cache mixing the two up.
  const large = !st && safe && /^(\/_img\/.+)-(?:1200|1920)\.webp$/.exec(p);
  if (large) {
    const avif = /image\/avif/.test(req.headers.accept || "");
    const alt = path.join(ROOT, large[1] + (avif ? "-1600.avif" : "-750.webp"));
    st = await stat(alt);
    if (st) return sendFile(req, res, alt, st, 200, { Vary: "Accept", "Cache-Control": "private, max-age=2592000" });
  }

  if (st && st.isFile()) return sendFile(req, res, file, st);
  if (st && st.isDirectory()) {
    const index = path.join(file, "index.html");
    st = await stat(index);
    if (st) {
      if (p.endsWith("/")) return sendFile(req, res, index, st);
      const to = "/" + path.relative(ROOT, file).split(path.sep).map(encodeURIComponent).join("/") + "/";
      return res.writeHead(308, { Location: to + (query ? `?${query}` : "") }).end();
    }
  }
  const notFound = path.join(ROOT, "404.html");
  return sendFile(req, res, notFound, await stat(notFound), 404);
}

http.createServer((req, res) => {
  handle(req, res).catch((err) => {
    if (err.code === "ERR_STREAM_PREMATURE_CLOSE") return; // visitor closed the page mid-download
    console.error(req.method, req.url, err);
    if (!res.headersSent) res.writeHead(500);
    res.end();
  });
}).listen(PORT, "0.0.0.0", () => console.log(`Redon Films website running on port ${PORT}`));
