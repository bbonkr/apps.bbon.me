import type { Metadata } from 'next';
import { TextNormalizerApp } from '../../src/components/TextNormalizerApp/TextNormalizerApp';

export const metadata: Metadata = {
    title: 'Text Normalizer',
    alternates: { canonical: '/text-normalizer' },
};

export default function Page() {
    return <TextNormalizerApp />;
}
