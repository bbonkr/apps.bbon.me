import type { Metadata } from 'next';
import { JsonFormatterApp } from '../../src/components/JsonFormatterApp/JsonFormatterApp';

export const metadata: Metadata = { title: 'Json Formatter' };

export default function Page() {
    return <JsonFormatterApp />;
}
