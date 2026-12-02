import type HalfmoonModule from 'halfmoon';

type Halfmoon = typeof HalfmoonModule;

let halfmoonPromise: Promise<Halfmoon> | undefined;
let initialized = false;

/**
 * halfmoon touches `Element.prototype` while its module is evaluated, so it
 * must never be imported on the server. Load it lazily in the browser.
 */
export const getHalfmoon = (): Promise<Halfmoon> => {
    if (!halfmoonPromise) {
        halfmoonPromise = import('halfmoon').then(
            (module) => module.default as Halfmoon,
        );
    }
    return halfmoonPromise;
};

export const initHalfmoon = async (): Promise<void> => {
    const halfmoon = await getHalfmoon();
    if (!initialized) {
        initialized = true;
        halfmoon.onDOMContentLoaded();
    }
};
