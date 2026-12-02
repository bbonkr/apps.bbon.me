declare global {
    interface Window {
        dataLayer?: unknown[];
    }
}

/**
 * Minimal gtag() helper. gtag.js only understands `arguments` objects pushed
 * into `dataLayer`, so a rest-args array would be ignored.
 */
export function gtag(..._args: unknown[]): void {
    window.dataLayer = window.dataLayer || [];
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
}
