'use client';

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Content } from '../Layouts';

const subscribe = () => () => {};

export const PageNotFound = () => {
    // 404.html is prerendered once for every missing path, so the server HTML
    // cannot know the requested path. Read it from the browser only after
    // hydration (the server snapshot is used while hydrating), otherwise the
    // text differs and React reports hydration error #418.
    const pathname = useSyncExternalStore(
        subscribe,
        () => window.location.pathname,
        () => null,
    );

    return (
        <Content title="404 | Page not found">
            <p>
                <code>{pathname || 'The page'}</code> does not exist.
            </p>
            <p>
                <Link href="/">Go to Home</Link>
            </p>
        </Content>
    );
};
