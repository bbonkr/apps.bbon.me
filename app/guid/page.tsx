import type { Metadata } from 'next';
import { GuidGeneratorApp } from '../../src/components/GuidGenertatorApp/GuidGeneratorApp';

export const metadata: Metadata = { title: 'Guid Generator' };

export default function Page() {
    return <GuidGeneratorApp />;
}
