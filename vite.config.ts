import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const papercraftRoot = path.resolve(__dirname, 'papercraft');
  const distDir = path.resolve(__dirname, 'dist');

  return {
    root: papercraftRoot,
    plugins: [
      {
        name: 'copy-papercraft-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const srcAssets = path.resolve(papercraftRoot, 'assets');
          const distAssets = path.resolve(distDir, 'assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      outDir: distDir,
      emptyOutDir: true,
      rollupOptions: {
        input: {
          main: path.resolve(papercraftRoot, 'index.html'),
          login: path.resolve(papercraftRoot, 'login.html'),
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
