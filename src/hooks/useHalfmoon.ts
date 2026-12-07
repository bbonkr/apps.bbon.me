import { useEffect } from 'react';
import { initHalfmoon } from '../lib/halfmoon';

/** Initializes halfmoon once in the browser. */
export const useHalfmoon = () => {
    useEffect(() => {
        initHalfmoon();
    }, []);
};
