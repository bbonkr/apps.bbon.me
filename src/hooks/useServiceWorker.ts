import { useEffect } from 'react';

/**
 * Registers the service worker. It only runs in production builds, because the
 * worker pre-caches every page and would serve stale files during development.
 */
export const useServiceWorker = () => {
    useEffect(() => {
        if (
            process.env.NODE_ENV !== 'production' ||
            !('serviceWorker' in navigator)
        ) {
            return;
        }

        const registerServiceWorker = () => {
            navigator.serviceWorker
                .getRegistrations()
                .then((registrations) => {
                    if (!registrations || registrations.length === 0) {
                        return navigator.serviceWorker.register(
                            '/service-worker.js',
                        );
                    }
                    registrations.forEach((r) => r.update());
                })
                .then((registration) => {
                    if (registration) {
                        console.info(
                            `SW registered: ${registration}, scope: ${registration.scope} `,
                        );
                    }
                })
                .catch((err) => {
                    console.info('SW registration failed: ', err);
                });
        };

        if (document.readyState === 'complete') {
            registerServiceWorker();
        } else {
            window.addEventListener('load', registerServiceWorker, {
                once: true,
            });
        }

        return () => {
            window.removeEventListener('load', registerServiceWorker);
        };
    }, []);
};
