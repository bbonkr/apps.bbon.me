'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/**
 * The app used to be served with HashRouter (e.g. `/#/guid`). Keep old
 * bookmarks and shared links working by moving them to the path URL.
 */
export const LegacyHashRedirect = () => {
    const router = useRouter();

    useEffect(() => {
        const { hash } = window.location;
        // Only same-site paths: `#//host` and `#/\host` would be read as a
        // protocol-relative URL by the browser and leave the site.
        if (/^#\/(?![/\\])/.test(hash)) {
            router.replace(hash.slice(1));
        }
    }, [router]);

    return null;
};
