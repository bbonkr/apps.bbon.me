import React, { useEffect, useRef, PropsWithChildren } from 'react';
import { Position } from '../../models';

interface ContentWrapperProps {
    scrollPosition: Position;
    onScroll?: (left: number, top: number) => void;
}

export const ContentWrapper = ({
    children,
    scrollPosition,
    onScroll,
}: PropsWithChildren<ContentWrapperProps>) => {
    const contentWrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = contentWrapperRef.current;
        if (!element) {
            return;
        }

        const handleScroll = () => {
            onScroll?.(element.scrollLeft, element.scrollTop);
        };

        element.addEventListener('scroll', handleScroll);
        return () => {
            element.removeEventListener('scroll', handleScroll);
        };
    }, [onScroll]);

    useEffect(() => {
        if (scrollPosition.top + scrollPosition.left === 0) {
            if (contentWrapperRef.current) {
                contentWrapperRef.current.scrollTo({
                    left: 0,
                    top: 0,
                    behavior: 'smooth',
                });
            }
        }
    }, [scrollPosition]);

    return (
        <div className="content-wrapper" ref={contentWrapperRef}>
            {children}
        </div>
    );
};
