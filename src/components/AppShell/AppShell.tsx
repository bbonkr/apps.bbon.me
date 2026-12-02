'use client';

import React, { PropsWithChildren, useEffect, useState } from 'react';
import {
    MainLayout,
    ContentWrapper,
    Footer,
    Header,
    Sidebar,
    GoogleAnalyticsProvider,
} from '../Layouts';
import { Position } from '../../models';
import { initHalfmoon } from '../../lib/halfmoon';
import { config } from '../../config';

export const AppShell = ({ children }: PropsWithChildren) => {
    const [scrollPosition, setScrollPosition] = useState<Position>({
        top: 0,
        left: 0,
    });

    const handleClickScrollTop = () => {
        setScrollPosition((prevState) => ({
            ...prevState,
            top: 0,
            left: 0,
        }));
    };

    useEffect(() => {
        initHalfmoon();

        const registerServiceWorker = () => {
            navigator.serviceWorker
                .getRegistrations()
                .then((registrations) => {
                    if (!registrations || registrations.length === 0) {
                        return navigator.serviceWorker.register(
                            '/service-worker.js',
                        );
                    }
                    registrations.forEach((r) => r.update());
                })
                .then((registration) => {
                    if (registration) {
                        console.info(
                            `SW registered: ${registration}, scope: ${registration.scope} `,
                        );
                    }
                })
                .catch((err) => {
                    console.info('SW registration failed: ', err);
                });
        };

        if (
            process.env.NODE_ENV === 'production' &&
            'serviceWorker' in navigator
        ) {
            if (document.readyState === 'complete') {
                registerServiceWorker();
            } else {
                window.addEventListener('load', registerServiceWorker, {
                    once: true,
                });
            }
        }

        console.info('🌈 App started. 🌠');

        return () => {
            window.removeEventListener('load', registerServiceWorker);
        };
    }, []);

    return (
        <GoogleAnalyticsProvider
            googleAnalyticsId={config.googleAnalyticsTraceId}
        >
            <MainLayout
                withNavbar
                withNavbarFixedBottom
                withSidebar
                sidebarType={['overlayed-all']}
            >
                <Sidebar />
                <Header />

                <ContentWrapper scrollPosition={scrollPosition}>
                    {children}
                </ContentWrapper>

                <Footer onClickScrollToTop={handleClickScrollTop} />
            </MainLayout>
        </GoogleAnalyticsProvider>
    );
};
