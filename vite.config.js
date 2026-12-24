import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

// Video folders at the project root (the hero video), streamed in dev and
// copied into dist/ on build.
const VIDEO_FOLDERS = ['vid2'];

// Helper to stream video with HTTP 206 Partial Content support
function handleVideoRequest(req, res, next) {
  const decodedUrl = decodeURIComponent(req.url.split('?')[0]);
  if (VIDEO_FOLDERS.some((folder) => decodedUrl.startsWith(`/${folder}/`))) {
    const filePath = path.join(process.cwd(), decodedUrl);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const stat = fs.statSync(filePath);
      const fileSize = stat.size;
      const range = req.headers.range;

      if (range) {
        const parts = range.replace(/bytes=/, '').split('-');
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
        const chunkSize = end - start + 1;
        const fileStream = fs.createReadStream(filePath, { start, end });

        res.writeHead(206, {
          'Content-Range': `bytes ${start}-${end}/${fileSize}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': chunkSize,
          'Content-Type': 'video/mp4',
        });
        fileStream.pipe(res);
        return;
      } else {
        res.writeHead(200, {
          'Content-Length': fileSize,
          'Content-Type': 'video/mp4',
          'Accept-Ranges': 'bytes',
        });
        fs.createReadStream(filePath).pipe(res);
        return;
      }
    }
  }
  next();
}

function videoServerPlugin() {
  return {
    name: 'serve-root-videos',
    configureServer(server) {
      server.middlewares.use(handleVideoRequest);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleVideoRequest);
    },
    closeBundle() {
      for (const folder of VIDEO_FOLDERS) {
        const srcDir = path.join(process.cwd(), folder);
        const destDir = path.join(process.cwd(), 'dist', folder);
        if (fs.existsSync(srcDir)) {
          if (!fs.existsSync(destDir)) {
            fs.mkdirSync(destDir, { recursive: true });
          }
          const files = fs.readdirSync(srcDir);
          for (const file of files) {
            const srcFile = path.join(srcDir, file);
            const destFile = path.join(destDir, file);
            if (fs.statSync(srcFile).isFile() && !fs.existsSync(destFile)) {
              fs.copyFileSync(srcFile, destFile);
            }
          }
        }
      }
    },
  };
}

// POST /api/mtr-extract in dev and preview, the same handler the Vercel
// function in api/ runs; credentials from .env.local (server-side only).
function mtrExtractPlugin(env) {
  const route = (server) => {
    server.middlewares.use('/api/mtr-extract', async (req, res) => {
      const send = (status, body) => {
        res.statusCode = status;
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');
        res.end(JSON.stringify(body));
      };
      if (req.method !== 'POST') return send(405, { ok: false, error: 'POST only.' });
      const chunks = [];
      let size = 0;
      for await (const c of req) {
        size += c.length;
        if (size > 5 * 1024 * 1024) return send(413, { ok: false, error: 'That file is over 3 MB.' });
        chunks.push(c);
      }
      let body;
      try {
        body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
      } catch {
        return send(400, { ok: false, error: 'Bad request.' });
      }
      const { handleMtrApi } = await import('./server/mtrApi.js');
      const out = await handleMtrApi({ body, ip: req.socket?.remoteAddress, env });
      send(out.status, out.body);
    });
  };
  return { name: 'mtr-extract-api', configureServer: route, configurePreviewServer: route };
}

// POST /api/sample-upload in dev and preview, the same handler the Vercel
// function in api/ runs; the HubSpot token from .env.local (server-side only).
function sampleUploadPlugin(env) {
  const route = (server) => {
    server.middlewares.use('/api/sample-upload', async (req, res) => {
      const send = (status, body) => {
        res.statusCode = status;
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-store');
        res.end(JSON.stringify(body));
      };
      if (req.method !== 'POST') return send(405, { ok: false, error: 'POST only.' });
      const { handleSampleUpload, readBody } = await import('./server/sampleUpload.js');
      const bytes = await readBody(req);
      if (!bytes) return send(413, { ok: false, error: 'That file is too large.' });
      const out = await handleSampleUpload({
        bytes,
        name: req.headers['x-file-name'],
        email: req.headers['x-lead-email'],
        ip: req.socket?.remoteAddress,
        origin: req.headers.origin,
        host: req.headers.host,
        env,
      });
      send(out.status, out.body);
    });
  };
  return { name: 'sample-upload-api', configureServer: route, configurePreviewServer: route };
}

export default defineConfig(({ mode, isSsrBuild }) => ({
  plugins: [react(), videoServerPlugin(), mtrExtractPlugin(loadEnv(mode, process.cwd(), 'MTR_')), sampleUploadPlugin(loadEnv(mode, process.cwd(), 'HUBSPOT_'))],
  // The browser build writes dist/.vite/manifest.json (which files each page
  // needs); scripts/prerender.mjs reads it to link a page's own code and
  // styles in its HTML, then deletes it.
  // target: the code is written for older browsers too (Safari 12, Chrome
  // 70, Firefox 68, Edge 79 and later), so they can run it instead of
  // stopping on newer syntax; src/utils/compat.js fills in missing browser
  // features. cssTarget keeps the CSS as it was.
  build: {
    manifest: !isSsrBuild,
    target: ['es2019', 'chrome70', 'edge79', 'firefox68', 'safari12'],
    cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari14'],
  },
  server: {
    port: 3000,
    open: false,
    host: true,
  },
  preview: {
    port: 3000,
    open: false,
    host: true,
  },
}));
