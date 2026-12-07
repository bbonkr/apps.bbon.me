import type { Metadata } from 'next';
import { About, aboutTitle } from '../../src/components/About/About';

export const metadata: Metadata = { title: aboutTitle };

export default function Page() {
    return <About />;
}
