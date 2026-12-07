import type { Metadata } from 'next';
import { GuidGeneratorApp } from '../../src/components/GuidGenertatorApp/GuidGeneratorApp';
import { appInfo } from '../../src/components/GuidGenertatorApp/appInfo';

export const metadata: Metadata = { title: appInfo.title };

export default function Page() {
    return <GuidGeneratorApp />;
}
