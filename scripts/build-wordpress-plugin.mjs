import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const pluginDir = path.join(rootDir, 'wordpress-plugin', 'boldfix-handyman');
const pluginDistDir = path.join(pluginDir, 'dist');

console.log('Building Boldfix WordPress plugin bundle...');
fs.rmSync(pluginDistDir, { recursive: true, force: true });

execSync('npx vite build', {
  cwd: rootDir,
  stdio: 'inherit',
  env: {
    ...process.env,
    VITE_WP_BASE: './',
    VITE_WP_OUT_DIR: 'wordpress-plugin/boldfix-handyman/dist',
  },
});

const publicAssetsDir = path.join(rootDir, 'public', 'assets');
const targetAssetsDir = path.join(pluginDistDir, 'assets');
if (fs.existsSync(publicAssetsDir)) {
  fs.cpSync(publicAssetsDir, targetAssetsDir, { recursive: true, force: true });
}

const manifestVite = path.join(pluginDistDir, '.vite', 'manifest.json');
const manifestLegacy = path.join(pluginDistDir, 'manifest.json');
if (!fs.existsSync(manifestVite) && !fs.existsSync(manifestLegacy)) {
  throw new Error('Vite manifest.json was not generated inside wordpress-plugin/boldfix-handyman/dist/.');
}

const srcImagesDir = path.join(pluginDistDir, 'src', 'assets', 'images');
if (!fs.existsSync(srcImagesDir)) {
  throw new Error('src/assets/images was not copied into wordpress-plugin/boldfix-handyman/dist/.');
}

console.log('WordPress plugin bundle ready at:', pluginDir);
