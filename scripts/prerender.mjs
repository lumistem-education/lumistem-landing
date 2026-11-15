import { readFile, writeFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const outDir = resolve('node_modules/.cache/seo-prerender');
const path = resolve('dist/index.html');
const html = await readFile(path, 'utf8');
const base = html.match(/<script[^>]+src="([^"]*)assets\//)?.[1] ?? '/';

try {
    await build({
        base,
        build: {
            ssr: 'src/entry-server.tsx',
            outDir,
            emptyOutDir: true,
            rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } },
        },
    });
    const { render } = await import(pathToFileURL(resolve(outDir, 'entry-server.mjs')).href);
    await writeFile(path, html.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`));
} finally {
    await rm(outDir, { recursive: true, force: true });
}
