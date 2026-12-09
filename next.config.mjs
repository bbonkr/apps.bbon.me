import { readFileSync } from 'node:fs';

const pkg = JSON.parse(
    readFileSync(new URL('./package.json', import.meta.url), 'utf-8'),
);

/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    reactStrictMode: true,
    // Stop `next dev` from generating AGENTS.md (agent guidance lives in CLAUDE.md).
    agentRules: false,
    experimental: {
        agentUpgrade: false,
    },
    // Keep the existing environment variable names (GAID is set in Netlify).
    env: {
        GAID: process.env.GAID ?? '',
        VERSION: pkg.version,
        TITLE: pkg.displayName,
        DESCRIPTION: pkg.description,
    },
};

export default nextConfig;
