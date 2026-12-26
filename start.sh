#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${PORT:-3000}"
WEB_DIR="${OPENCODE_WEB_DIR:-${RUNNER_TEMP:-/tmp}/omgithub-web}"
BUILD_DIR="$PROJECT_DIR/dist"
export PROJECT_DIR PORT BUILD_DIR

run_timed() {
  local label="$1"
  shift
  local started ended status=0
  started=$(date +%s%3N)
  "$@" || status=$?
  ended=$(date +%s%3N)
  printf '[timing] %s: %d ms\n' "$label" "$((ended - started))" >&2
  return "$status"
}

hash_dependency_files() {
  node -e 'const fs=require("node:fs"),c=require("node:crypto");const h=c.createHash("sha256");for(const f of process.argv.slice(1)){if(fs.existsSync(f)){h.update(f);h.update("\0");h.update(fs.readFileSync(f));h.update("\0")}}process.stdout.write(h.digest("hex"))' "$@"
}

hash_project_sources() {
  node -e 'const fs=require("node:fs"),path=require("node:path"),c=require("node:crypto");const root=process.argv[1];const h=c.createHash("sha256");const walk=(p)=>{if(!fs.existsSync(p))return;const st=fs.statSync(p);if(st.isDirectory()){for(const n of fs.readdirSync(p).sort())walk(path.join(p,n));}else if(st.isFile()){h.update(path.relative(root,p));h.update("\0");h.update(fs.readFileSync(p));h.update("\0");}};for(const e of ["index.html","package.json","package-lock.json","src","public"])walk(path.join(root,e));process.stdout.write(h.digest("hex"));' "$PROJECT_DIR"
}

run_timed "cd project" cd "$PROJECT_DIR"
run_timed "mkdir metadata dir" mkdir -p "$WEB_DIR"
run_timed "prepare build dir" mkdir -p "$BUILD_DIR"

run_timed "write deployment-output.json" env \
  DEPLOY_FILE="$WEB_DIR/deployment-output.json" \
  DEPLOY_PROJECT="$PROJECT_DIR" \
  DEPLOY_DIRECTORY="$BUILD_DIR" \
  node -e 'const fs=require("node:fs");fs.writeFileSync(process.env.DEPLOY_FILE,JSON.stringify({project:process.env.DEPLOY_PROJECT,directory:process.env.DEPLOY_DIRECTORY}));'

DEPS_STAMP="$WEB_DIR/dependencies-stamp"
deps_hash="$(run_timed "hash dependency manifests" hash_dependency_files "$PROJECT_DIR/package.json" "$PROJECT_DIR/package-lock.json")"
if [[ ! -f "$PROJECT_DIR/node_modules/vite/package.json" || ! -f "$DEPS_STAMP" || "$(cat "$DEPS_STAMP" 2>/dev/null || true)" != "$deps_hash" ]]; then
  if [[ -f "$PROJECT_DIR/package-lock.json" ]]; then
    run_timed "npm ci" npm ci --no-audit --no-fund
  else
    run_timed "npm install" npm install --no-audit --no-fund
  fi
  printf '%s\n' "$deps_hash" > "$DEPS_STAMP"
fi

BUILD_STAMP="$WEB_DIR/build-stamp"
build_hash="$(run_timed "hash project sources" hash_project_sources)"
if [[ ! -f "$BUILD_DIR/index.html" || ! -f "$BUILD_STAMP" || "$(cat "$BUILD_STAMP" 2>/dev/null || true)" != "$build_hash" ]]; then
  run_timed "vite build" node "$PROJECT_DIR/node_modules/vite/bin/vite.js" build --base ./
  printf '%s\n' "$build_hash" > "$BUILD_STAMP"
fi

export DIST_DIR="$BUILD_DIR"
run_timed "serve static build" node --input-type=module <<'NODE'
import { createServer } from 'node:http'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, join, resolve, sep } from 'node:path'

const root = resolve(process.env.DIST_DIR || process.env.BUILD_DIR)
const port = Number(process.env.PORT || 3000)
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
}

const server = createServer((req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' })
      res.end('Method Not Allowed')
      return
    }
    const url = new URL(req.url || '/', 'http://localhost')
    let pathname
    try {
      pathname = decodeURIComponent(url.pathname)
    } catch {
      pathname = '/invalid'
    }
    let file = resolve(join(root, pathname))
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(403)
      res.end('Forbidden')
      return
    }
    if (!existsSync(file)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Not found')
      return
    }
    if (statSync(file).isDirectory()) file = join(file, 'index.html')
    if (!existsSync(file) || !statSync(file).isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      res.end('Not found')
      return
    }
    const stat = statSync(file)
    res.writeHead(200, {
      'Content-Type': mime[extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache',
    })
    if (req.method === 'HEAD') {
      res.end()
      return
    }
    createReadStream(file).on('error', () => res.destroy()).pipe(res)
  } catch (error) {
    console.error(error)
    if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Internal Server Error')
  }
})

server.on('error', (error) => {
  console.error(`[server] ${error.message}`)
  process.exit(1)
})
server.listen(port, '0.0.0.0', () => {
  console.log(`[server] Serving ${root} on http://0.0.0.0:${port}`)
})
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => process.exit(0))
    setTimeout(() => process.exit(0), 1000).unref()
  })
}
NODE
