import type { Metadata } from 'next';
import { PageNotFound } from '../src/components/PageNotFound';

export const metadata: Metadata = { title: '404 | Page not found' };

export default function NotFound() {
    return <PageNotFound />;
}
