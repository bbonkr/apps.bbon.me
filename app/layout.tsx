import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import 'halfmoon/css/halfmoon.min.css';
import { AppShell } from '../src/components/AppShell';
import { siteInfo } from '../src/siteInfo';

const { title, version } = siteInfo;

export const metadata: Metadata = {
    metadataBase: new URL('https://apps.bbon.me'),
    title: {
        default: 'Home',
        template: `%s | ${title} ${version}`,
    },
    description: 'Provides some features',
    authors: [{ name: 'bbon' }],
    manifest: '/app.webmanifest',
    icons: {
        icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
        shortcut: '/favicon.ico',
        apple: [
            { url: '/bbon-icon-144.png', sizes: '144x144' },
            { url: '/bbon-icon-114.png', sizes: '114x114' },
            { url: '/bbon-icon-72.png', sizes: '72x72' },
            { url: '/bbon-icon-57.png' },
        ],
    },
    openGraph: {
        title: 'apps.bbon.me',
        type: 'website',
        url: 'https://apps.bbon.me',
        images: ['/bbon-icon.png'],
        description: 'Provides some features.',
        siteName: 'apps.bbon.me',
    },
};

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    themeColor: '#FF0000',
};

// Applies the saved (or system) dark mode before the first paint, so a page
// reload does not flash the light theme. Mirrors halfmoon's own cookie logic.
// It has to run inside <body> because halfmoon styles `body.dark-mode`.
const darkModeScript = `try{var m=document.cookie.match(/(?:^|; )halfmoon_preferredMode=([^;]*)/);var d=m?m[1]==='dark-mode':!!(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.body.classList.add('dark-mode')}}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body
                className="with-custom-webkit-scrollbars with-custom-css-scrollbars"
                data-set-preferred-mode-onload="true"
                data-dm-shortcut-enabled="true"
                data-sidebar-shortcut-enabled="true"
                suppressHydrationWarning
            >
                <script dangerouslySetInnerHTML={{ __html: darkModeScript }} />
                <noscript>
                    Please Enable JavaScript. This app needs Javascript to run
                    this app.
                </noscript>
                <AppShell>{children}</AppShell>
            </body>
        </html>
    );
}
