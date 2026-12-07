import type { Metadata } from 'next';
import UriApp from '../../src/components/UriApp/UriApp';
import { appInfo } from '../../src/components/UriApp/appInfo';

export const metadata: Metadata = { title: appInfo.title };

export default function Page() {
    return <UriApp />;
}
