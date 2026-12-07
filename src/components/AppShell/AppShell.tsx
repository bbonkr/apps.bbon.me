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
import { useHalfmoon, useServiceWorker } from '../../hooks';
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

    useHalfmoon();
    useServiceWorker();

    useEffect(() => {
        console.info('🌈 App started. 🌠');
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
