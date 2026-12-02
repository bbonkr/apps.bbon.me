'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Content } from '../Layouts';

export const PageNotFound = () => {
    const pathname = usePathname();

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
