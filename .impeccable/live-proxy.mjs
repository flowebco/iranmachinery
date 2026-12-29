import http from 'node:http';
import net from 'node:net';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';

const ROOT = process.cwd();
const PORT = Number(process.env.PORT || 3000);
const VITE_PORT = 5173;
const LIVE_PORT = 8400;
const LIVE_SCRIPT = path.join(ROOT, '.agents/skills/impeccable/scripts/impeccable');
const INDEX_HTML = path.join(ROOT, 'index.html');

const LIVE_PREFIXES = [
  '/live.js',
  '/detect.js',
  '/modern-screenshot.js',
  '/events',
  '/poll',
  '/annotation',
  '/manual-edit-stash',
  '/manual-edit-commit',
  '/manual-edit-discard',
  '/manual-edit-repair-decision',
  '/source',
  '/status',
  '/agent-target-claim',
  '/agent-target-result',
  '/design-system.json',
  '/design-system/raw',
  '/variant',
  '/api/live',
];

const isLivePath = (url = '/') => {
  const pathname = url.split('?')[0];
  return LIVE_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'));
};

const checkPort = (port) =>
  new Promise((resolve) => {
    const req = http.get(
      { hostname: '127.0.0.1', port, path: '/live.js', timeout: 800 },
      (res) => {
        res.resume();
        resolve(true);
      }
    );
    req.on('error', () => resolve(false));
    req.on('timeout', () => {
      req.destroy();
      resolve(false);
    });
  });

const checkLiveToken = (token) =>
  new Promise((resolve) => {
    const query = token ? `?token=${encodeURIComponent(token)}` : '';
    const req = http.get(
      { hostname: '127.0.0.1', port: LIVE_PORT, path: `/live.js${query}`, timeout: 1000 },
      (res) => {
        res.resume();
        resolve(res.statusCode === 200);
      }
    );
    req.on('error', () => resolve(false));
    req.on('timeout', () => {
      req.destroy();
      resolve(false);
    });
  });

const readIndexToken = () => {
  if (!fs.existsSync(INDEX_HTML)) return '';
  const html = fs.readFileSync(INDEX_HTML, 'utf8');
  const m = html.match(/\/live\.js\?token=([^"&\s]+)/);
  return m ? m[1] : '';
};

const syncTokenInIndex = (token) => {
  if (!token || !fs.existsSync(INDEX_HTML)) return;
  const html = fs.readFileSync(INDEX_HTML, 'utf8');
  const next = html.replace(
    /(<script\s+src="[^"]*\/live\.js\?token=)[^"]+(")/,
    `$1${token}$2`
  );
  if (next !== html) {
    fs.writeFileSync(INDEX_HTML, next, 'utf8');
    console.log(`[live-proxy] synced live.js token in index.html`);
  }
};

let startingLive = null;
const ensureLiveServer = async () => {
  if (startingLive) return startingLive;
  startingLive = (async () => {
    const currentToken = readIndexToken();
    const alive = await checkPort(LIVE_PORT);
    if (alive) {
      if (!currentToken || (await checkLiveToken(currentToken))) {
        return;
      }
      console.warn(`[live-proxy] live-server on :${LIVE_PORT} rejected token; restarting`);
      try {
        execFileSync('sh', [LIVE_SCRIPT, 'live-server', 'stop', '--keep-inject'], {
          cwd: ROOT,
          env: { ...process.env, DO_NOT_TRACK: '1' },
          stdio: 'ignore',
        });
      } catch {}
    }
    if (!fs.existsSync(LIVE_SCRIPT)) {
      console.warn(`[live-proxy] impeccable script not found at ${LIVE_SCRIPT}`);
      return;
    }
    try {
      const raw = execFileSync(
        'sh',
        [LIVE_SCRIPT, 'live-server', '--background', `--port=${LIVE_PORT}`],
        {
          cwd: ROOT,
          env: { ...process.env, DO_NOT_TRACK: '1' },
          encoding: 'utf8',
        }
      ).trim();
      const info = JSON.parse(raw.split('\n').pop() || '{}');
      console.log(`[live-proxy] started live-server pid=${info.pid} port=${info.port}`);
      syncTokenInIndex(info.token);
    } catch (err) {
      console.error(`[live-proxy] failed to start live-server:`, err.message);
    }
  })().finally(() => {
    startingLive = null;
  });
  return startingLive;
};

const rewriteBody = (buf, contentType) => {
  if (!contentType) return buf;
  if (contentType.includes('text/html') || contentType.includes('javascript')) {
    const text = buf.toString('utf8');
    const replaced = text
      .replaceAll(`http://localhost:${LIVE_PORT}/`, '/')
      .replaceAll(`http://127.0.0.1:${LIVE_PORT}/`, '/')
      .replaceAll(`http://localhost:${LIVE_PORT}`, '')
      .replaceAll(`http://127.0.0.1:${LIVE_PORT}`, '')
      .replaceAll("'http://localhost:' + PORT + '/", "'/")
      .replaceAll("'http://127.0.0.1:' + PORT + '/", "'/")
      .replaceAll('`http://localhost:${PORT}/', '`/');
    return Buffer.from(replaced, 'utf8');
  }
  return buf;
};

let vite;
let shuttingDown = false;

const spawnVite = () => {
  const viteBin = path.join(ROOT, 'node_modules/.bin/vite');
  vite = spawn(
    viteBin,
    ['--host', '127.0.0.1', '--port', String(VITE_PORT), '--strictPort', '--bypass-lock'],
    { cwd: ROOT, stdio: 'inherit', env: { ...process.env } }
  );
  vite.on('exit', (code) => {
    if (shuttingDown) return;
    console.error(`[live-proxy] vite exited with code ${code}; restarting in 1s`);
    setTimeout(() => {
      if (!shuttingDown) spawnVite();
    }, 1000);
  });
};

const waitForVite = (timeoutMs = 5000) =>
  new Promise((resolve) => {
    const startAt = Date.now();
    const probe = () => {
      const sock = net.connect(VITE_PORT, '127.0.0.1');
      sock.once('connect', () => {
        sock.destroy();
        resolve(true);
      });
      sock.once('error', () => {
        sock.destroy();
        if (Date.now() - startAt >= timeoutMs) resolve(false);
        else setTimeout(probe, 120);
      });
    };
    probe();
  });

const start = async () => {
  await ensureLiveServer();
  spawnVite();
  await waitForVite(5000);

  const server = http.createServer((req, res) => {
    const url = req.url || '/';
    const toLive = isLivePath(url);
    const targetPort = toLive ? LIVE_PORT : VITE_PORT;
    const isSSE = toLive && url.startsWith('/events') && req.method === 'GET';

    if (isSSE) {
      req.setTimeout(0);
      res.setTimeout(0);
    }

    const headers = { ...req.headers };
    headers.host = `127.0.0.1:${targetPort}`;
    delete headers['accept-encoding'];

    const proxyReq = http.request(
      {
        hostname: '127.0.0.1',
        port: targetPort,
        path: url,
        method: req.method,
        headers,
      },
      (proxyRes) => {
        const ct = String(proxyRes.headers['content-type'] || '');
        const shouldRewrite =
          !isSSE &&
          (ct.includes('text/html') ||
            ct.includes('application/javascript') ||
            ct.includes('text/javascript'));

        const isHtmlProxy = !toLive && url.includes('html-proxy');
        const shouldBuffer = shouldRewrite || (isHtmlProxy && (proxyRes.statusCode || 200) >= 500);

        if (shouldBuffer) {
          const chunks = [];
          proxyRes.on('data', (c) => chunks.push(c));
          proxyRes.on('end', () => {
            const rawBody = Buffer.concat(chunks);
            const outHeaders = { ...proxyRes.headers };
            delete outHeaders['content-length'];
            delete outHeaders['content-encoding'];
            // Stale HTML proxy module requests (page cached before an inline script was removed) must not raise the Vite error overlay
            if (
              !toLive &&
              url.includes('html-proxy') &&
              (proxyRes.statusCode || 200) >= 500 &&
              rawBody.toString('utf8').includes('No matching HTML proxy module')
            ) {
              const stub = Buffer.from('export default {};\n', 'utf8');
              outHeaders['content-type'] = 'application/javascript; charset=utf-8';
              outHeaders['cache-control'] = 'no-store';
              outHeaders['content-length'] = String(stub.length);
              res.writeHead(200, outHeaders);
              res.end(stub);
              return;
            }
            const out = rewriteBody(rawBody, ct);
            if (ct.includes('text/html')) outHeaders['cache-control'] = 'no-store';
            outHeaders['content-length'] = String(out.length);
            res.writeHead(proxyRes.statusCode || 200, outHeaders);
            res.end(out);
          });
        } else {
          const outHeaders = { ...proxyRes.headers };
          if (outHeaders['content-type']?.includes?.('text/html')) {
            outHeaders['cache-control'] = 'no-store';
          }
          if (isSSE) {
            outHeaders['cache-control'] = 'no-cache';
            outHeaders['x-accel-buffering'] = 'no';
            outHeaders['connection'] = 'keep-alive';
          }
          res.writeHead(proxyRes.statusCode || 200, outHeaders);
          proxyRes.pipe(res);
        }
      }
    );

    proxyReq.on('error', (err) => {
      if (toLive && (err.code === 'ECONNREFUSED' || err.code === 'ECONNRESET')) {
        ensureLiveServer();
      }
      if (!res.headersSent) {
        res.writeHead(502, { 'content-type': 'text/plain; charset=utf-8' });
      }
      res.end(`Proxy upstream error (${targetPort}): ${err.message}`);
    });

    req.pipe(proxyReq);
  });

  server.on('upgrade', (req, socket, head) => {
    const upstream = net.connect(VITE_PORT, '127.0.0.1', () => {
      const reqLine = `${req.method} ${req.url} HTTP/${req.httpVersion}\r\n`;
      const headers = Object.entries(req.headers)
        .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}\r\n`)
        .join('');
      upstream.write(reqLine + headers + '\r\n');
      if (head && head.length) upstream.write(head);
      upstream.pipe(socket);
      socket.pipe(upstream);
    });
    upstream.on('error', () => socket.destroy());
    socket.on('error', () => upstream.destroy());
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(
      `[live-proxy] listening on http://0.0.0.0:${PORT} (vite:${VITE_PORT}, live:${LIVE_PORT})`
    );
  });
};

const shutdown = () => {
  shuttingDown = true;
  try {
    vite?.kill('SIGTERM');
  } catch {}
  process.exit(0);
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

start();
