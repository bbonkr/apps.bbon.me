import type { Metadata } from 'next';
import { LegacyHashRedirect } from '../src/components/LegacyHashRedirect';
import { siteInfo } from '../src/siteInfo';
import { TextNormalizerApp } from '../src/components/TextNormalizerApp/TextNormalizerApp';
import { appInfo } from '../src/components/TextNormalizerApp/appInfo';

export const metadata: Metadata = {
    // The root page is in the same segment as the layout, so the layout's
    // title template is not applied to it.
    title: {
        absolute: `${appInfo.title} | ${siteInfo.title} ${siteInfo.version}`,
    },
    // `/` shows the same page as `/text-normalizer`.
    alternates: { canonical: '/text-normalizer' },
};

export default function Page() {
    return (
        <>
            <LegacyHashRedirect />
            <TextNormalizerApp />
        </>
    );
}
