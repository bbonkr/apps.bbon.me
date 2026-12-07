import type { Metadata } from 'next';
import { JsonFormatterApp } from '../../src/components/JsonFormatterApp/JsonFormatterApp';
import { appInfo } from '../../src/components/JsonFormatterApp/appInfo';

export const metadata: Metadata = { title: appInfo.title };

export default function Page() {
    return <JsonFormatterApp />;
}
