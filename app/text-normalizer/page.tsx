import type { Metadata } from 'next';
import { TextNormalizerApp } from '../../src/components/TextNormalizerApp/TextNormalizerApp';
import { appInfo } from '../../src/components/TextNormalizerApp/appInfo';

export const metadata: Metadata = {
    title: appInfo.title,
    alternates: { canonical: '/text-normalizer' },
};

export default function Page() {
    return <TextNormalizerApp />;
}
