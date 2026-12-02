import React from 'react';
import { FaMoon } from 'react-icons/fa';
import { getHalfmoon } from '../../lib/halfmoon';
import { gtag } from '../../lib/gtag';
import { config } from '../../config';

export const ThemeButton = () => {
    const handleToggleDarkmode = async () => {
        const halfmoon = await getHalfmoon();
        halfmoon.toggleDarkMode();
        halfmoon.deactivateAllDropdownToggles();

        const theme = halfmoon.readCookie('halfmoon_preferredMode');

        if (config.googleAnalyticsTraceId) {
            gtag('event', 'set_theme', {
                theme: theme ?? 'light-mode',
                debug_mode: process.env.NODE_ENV !== 'production',
            });
        }
    };

    return (
        <button
            className="btn"
            onClick={handleToggleDarkmode}
            aria-label="Toggle site theme"
        >
            <FaMoon />
        </button>
    );
};
