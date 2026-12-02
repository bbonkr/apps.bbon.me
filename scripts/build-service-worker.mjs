import { generateSW } from 'workbox-build';

// Precache the statically exported site (out/) like the old webpack
// GenerateSW plugin did. The file name stays `service-worker.js`, so the
// worker already installed in users' browsers is replaced by this one.
const { count, size, warnings } = await generateSW({
    globDirectory: 'out',
    globPatterns: ['**/*.{html,js,css,png,ico,webmanifest,json,svg,woff2}'],
    globIgnores: ['service-worker.js', 'workbox-*.js', '404.html'],
    swDest: 'out/service-worker.js',
    cleanupOutdatedCaches: true,
    skipWaiting: true,
    clientsClaim: true,
    // Every route is its own static HTML file, so no SPA navigateFallback.
});

for (const warning of warnings) {
    console.warn(warning);
}
console.info(`Precached ${count} files, ${(size / 1024).toFixed(1)} KiB`);
