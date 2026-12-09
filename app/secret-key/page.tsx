import type { Metadata } from 'next';
import { SecretKeyApp } from '../../src/components/SecretKeyApp/SecretKeyApp';
import { appInfo } from '../../src/components/SecretKeyApp/appInfo';

export const metadata: Metadata = { title: appInfo.title };

export default function Page() {
    return <SecretKeyApp />;
}
