import type { Metadata } from 'next';
import UriApp from '../../src/components/UriApp/UriApp';

export const metadata: Metadata = { title: 'Uri Tools' };

export default function Page() {
    return <UriApp />;
}
