/**
 * Custom hook for window resize events
 */
import { useState, useEffect } from 'react';

export function useWindowSize() {
    const [windowSize, setWindowSize] = useState({
        width: undefined,
        height: undefined,
    });

    useEffect(() => {
        function handleResize() {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        }

        window.addEventListener('resize', handleResize);
        handleResize();

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return windowSize;
}

/**
 * Check if device is mobile based on window width
 */
export function useIsMobile(breakpoint = 768) {
    const { width } = useWindowSize();
    return width ? width < breakpoint : false;
}
