/**
 * Local Worker-compatible static/API server for visual and QA tests.
 */

import { createRequire } from 'module';
import { createServer } from 'http';
import { readFileSync, existsSync, statSync } from 'fs';
import { extname, join, normalize } from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const projectRoot = join(fileURLToPath(new URL('.', import.meta.url)), '..');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.sql': 'text/plain; charset=utf-8'
};

class MockD1Database {
  constructor() {
    const Database = require('better-sqlite3');
    this.db = new Database(':memory:');
    const schema = readFileSync(join(projectRoot, 'schema.sql'), 'utf-8');
    for (const stmt of schema.split(';').filter(s => s.trim())) {
      try { this.db.exec(stmt + ';'); } catch {}
    }
  }

  prepare(sql) {
    const db = this.db;
    return {
      _sql: sql,
      _params: [],
      bind(...params) {
        this._params = params;
        return this;
      },
      async first() {
        try {
          return db.prepare(this._sql).get(...this._params) || null;
        } catch {
          return null;
        }
      },
      async all() {
        try {
          return { results: db.prepare(this._sql).all(...this._params) };
        } catch {
          return { results: [] };
        }
      },
      async run() {
        try {
          const result = db.prepare(this._sql).run(...this._params);
          return { meta: { changes: result.changes } };
        } catch {
          return { meta: { changes: 0 } };
        }
      }
    };
  }
}

function readAssetFile(pathname) {
  const relative = normalize(pathname).replace(/^(\.\.[/\\])+/, '');
  const filePath = join(projectRoot, relative);
  if (!filePath.startsWith(projectRoot) || !existsSync(filePath) || !statSync(filePath).isFile()) {
    return null;
  }
  const body = readFileSync(filePath);
  const type = MIME_TYPES[extname(filePath).toLowerCase()] || 'application/octet-stream';
  return new Response(body, { status: 200, headers: { 'Content-Type': type } });
}

function createAssetsBinding() {
  return {
    async fetch(request) {
      const url = new URL(typeof request === 'string' ? request : request.url);
      let pathname = decodeURIComponent(url.pathname);
      if (pathname === '/') pathname = '/index.html';
      return readAssetFile(pathname) || new Response('Not Found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  };
}

// Mimic Cloudflare Pages pretty URLs: /foo.html 308s to /foo, and /foo serves foo.html.
function createCloudflarePagesAssetsBinding() {
  return {
    async fetch(request) {
      const url = new URL(typeof request === 'string' ? request : request.url);
      const pathname = decodeURIComponent(url.pathname);

      if (pathname.toLowerCase().endsWith('.html')) {
        const prettyPath = pathname.toLowerCase() === '/index.html'
          ? '/'
          : (pathname.slice(0, -5) || '/');
        return new Response(null, {
          status: 308,
          headers: { Location: prettyPath }
        });
      }

      if (pathname === '/' || pathname === '') {
        return readAssetFile('/index.html') || new Response('Not Found', { status: 404 });
      }

      const exact = readAssetFile(pathname);
      if (exact) return exact;

      if (!extname(pathname)) {
        const htmlPath = `${pathname.replace(/\/+$/, '')}.html`;
        const pretty = readAssetFile(htmlPath);
        if (pretty) return pretty;
      }

      return new Response('Not Found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  };
}

export async function createTestEnv() {
  return {
    DB: new MockD1Database(),
    INVITE_CODE: 'test-invite-123',
    ADMIN_CODE: 'test-admin-456',
    SESSION_SECRET: 'test-session-secret-at-least-32-chars',
    ASSETS: createAssetsBinding()
  };
}

export { createCloudflarePagesAssetsBinding };

export async function startWorkerServer(port = 8765) {
  const workerModule = await import(`../_worker.js?t=${Date.now()}`);
  const env = await createTestEnv();
  const server = createServer(async (req, res) => {
    try {
      const url = `http://127.0.0.1:${port}${req.url}`;
      const headers = new Headers();
      for (const [key, value] of Object.entries(req.headers)) {
        if (value) headers.set(key, Array.isArray(value) ? value.join(', ') : value);
      }
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const body = chunks.length ? Buffer.concat(chunks) : undefined;
      const request = new Request(url, {
        method: req.method,
        headers,
        body: req.method === 'GET' || req.method === 'HEAD' ? undefined : body
      });
      const response = await workerModule.default.fetch(request, env);
      res.statusCode = response.status;
      response.headers.forEach((value, key) => res.setHeader(key, value));
      const buffer = Buffer.from(await response.arrayBuffer());
      res.end(buffer);
    } catch (error) {
      res.statusCode = 500;
      res.end(String(error?.message || error));
    }
  });

  await new Promise((resolve, reject) => {
    server.listen(port, '127.0.0.1', resolve);
    server.on('error', reject);
  });

  return {
    server,
    env,
    port,
    async close() {
      await new Promise((resolve) => server.close(resolve));
    }
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT || 8765);
  startWorkerServer(port).then(() => {
    console.log(`Worker test server running at http://127.0.0.1:${port}`);
  });
}
