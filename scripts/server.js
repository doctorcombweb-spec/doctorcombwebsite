const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const PORT = process.env.PORT || 8080;
const ROOT = path.join(__dirname, '..', 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.xml': 'application/xml; charset=UTF-8',
  '.txt': 'text/plain; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.cff': 'application/x-font-cff'
};

const COMPRESSIBLE_EXTS = new Set(['.html', '.css', '.js', '.json', '.svg', '.xml', '.txt']);

function getCacheControl(reqUrl, hasVersionQuery, ext) {
  if (ext === '.html') {
    return 'public, max-age=0, must-revalidate';
  }
  if (
    hasVersionQuery ||
    reqUrl.startsWith('/dist/') ||
    reqUrl.startsWith('/assets/fonts/web/') ||
    reqUrl.includes('/opt/') ||
    reqUrl.includes('/submark-96.')
  ) {
    return 'public, max-age=31536000, immutable';
  }
  return 'public, max-age=604800, stale-while-revalidate=86400';
}

const server = http.createServer((req, res) => {
  const [rawPath, queryStr = ''] = req.url.split('?');
  let reqUrl = decodeURI(rawPath);
  if (reqUrl === '/' || reqUrl === '') {
    reqUrl = '/index.html';
  }

  const filePath = path.join(ROOT, reqUrl);

  // Security: prevent path traversal
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
      res.end('Not Found: ' + reqUrl);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const etag = `W/"${stats.size}-${Math.floor(stats.mtimeMs)}"`;
    const cacheControl = getCacheControl(reqUrl, queryStr.includes('v='), ext);

    const commonHeaders = {
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
      'ETag': etag,
      'Vary': 'Accept-Encoding',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'X-Frame-Options': 'SAMEORIGIN'
    };

    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, commonHeaders);
      res.end();
      return;
    }

    const acceptEncoding = req.headers['accept-encoding'] || '';
    const shouldCompress = COMPRESSIBLE_EXTS.has(ext) && stats.size >= 1024;

    if (shouldCompress && acceptEncoding.includes('br')) {
      res.writeHead(200, { ...commonHeaders, 'Content-Encoding': 'br' });
      fs.createReadStream(filePath)
        .pipe(zlib.createBrotliCompress({ params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } }))
        .pipe(res);
      return;
    }

    if (shouldCompress && acceptEncoding.includes('gzip')) {
      res.writeHead(200, { ...commonHeaders, 'Content-Encoding': 'gzip' });
      fs.createReadStream(filePath).pipe(zlib.createGzip({ level: 6 })).pipe(res);
      return;
    }

    res.writeHead(200, { ...commonHeaders, 'Content-Length': stats.size });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`\n🚀 Doctor Comb server running at: http://localhost:${PORT}/`);
  console.log(`⚡ Compression (Brotli/Gzip), ETag & Cache-Control enabled.\n`);
});
