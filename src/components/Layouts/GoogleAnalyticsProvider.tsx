import React, { PropsWithChildren, useEffect } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { gtag } from '../../lib/gtag';

interface GoogleAnalyticsProviderProps {
    googleAnalyticsId?: string;
}

export const GoogleAnalyticsProvider = ({
    googleAnalyticsId,
    children,
}: PropsWithChildren<GoogleAnalyticsProviderProps>) => {
    const pathname = usePathname();

    useEffect(() => {
        if (!googleAnalyticsId) {
            return;
        }

        gtag('js', new Date());
        // Page views are sent per route change below.
        gtag('config', googleAnalyticsId, {
            send_page_view: false,
            ...(process.env.NODE_ENV !== 'production'
                ? { debug_mode: true }
                : {}),
        });
        gtag('event', 'app_started');
    }, [googleAnalyticsId]);

    useEffect(() => {
        if (googleAnalyticsId && pathname) {
            gtag('event', 'page_view', { page_path: pathname });
        }
    }, [googleAnalyticsId, pathname]);

    return (
        <React.Fragment>
            {googleAnalyticsId && (
                <Script
                    id="script-ga-head"
                    strategy="afterInteractive"
                    src={`https://www.googletagmanager.com/gtag/js?id=${googleAnalyticsId}`}
                />
            )}
            {children}
        </React.Fragment>
    );
};
