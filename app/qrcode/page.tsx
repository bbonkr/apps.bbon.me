import type { Metadata } from 'next';
import { QrCodeGenerator } from '../../src/components/QrCodeGenerator/QrCodeGenerator';

export const metadata: Metadata = { title: 'Qr code generator' };

export default function Page() {
    return <QrCodeGenerator />;
}
