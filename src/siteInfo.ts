// Values injected by next.config.mjs (from package.json). Kept free of React
// imports so server components (app/layout.tsx) can use it.
export const siteInfo = {
    title: process.env.TITLE ?? '',
    version: `v${process.env.VERSION || '1.0.0'}`,
    description: process.env.DESCRIPTION,
    googleAnalyticsTraceId: process.env.GAID,
};
