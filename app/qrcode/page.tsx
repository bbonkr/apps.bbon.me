import type { Metadata } from 'next';
import { QrCodeGenerator } from '../../src/components/QrCodeGenerator/QrCodeGenerator';
import { appInfo } from '../../src/components/QrCodeGenerator/appInfo';

export const metadata: Metadata = { title: appInfo.title };

export default function Page() {
    return <QrCodeGenerator />;
}
