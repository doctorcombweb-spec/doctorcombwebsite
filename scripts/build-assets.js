#!/usr/bin/env node
/**
 * Build & minify src/css and src/js into public/dist/ using esbuild.
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'public', 'dist');
const ESBUILD = path.join(ROOT, 'studio', 'node_modules', '.bin', 'esbuild');

if (!fs.existsSync(ESBUILD)) {
  console.log('ℹ esbuild not found in studio/node_modules; using prebuilt dist/ bundles.');
  process.exit(0);
}

if (!fs.existsSync(DIST)) {
  fs.mkdirSync(DIST, { recursive: true });
}

const cssTargets = ['common', 'home', 'services', 'products', 'blogs', 'contact'];
for (const name of cssTargets) {
  const src = path.join(ROOT, 'src', 'css', `${name}.css`);
  const out = path.join(DIST, `styles.${name}.min.css`);
  execSync(`"${ESBUILD}" "${src}" --minify --outfile="${out}"`, { stdio: 'inherit' });
}

const jsTargets = [
  ['global-components.js', 'global-components.min.js'],
  ['app.js', 'app.min.js'],
  ['blog-engine.js', 'blog-engine.min.js'],
  ['blog-articles-data.js', 'blog-articles-data.min.js'],
];

for (const [srcName, outName] of jsTargets) {
  const src = path.join(ROOT, 'src', 'js', srcName);
  const out = path.join(DIST, outName);
  execSync(`"${ESBUILD}" "${src}" --minify --outfile="${out}"`, { stdio: 'inherit' });
}

console.log('✓ Minified CSS & JS bundles built in dist/');
