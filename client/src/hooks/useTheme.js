import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

// The first paint is themed by the inline script in index.html; keep the two in step.
const KEY = 'theme';
const BROWSER_COLOUR = { light: '#EFE9DF', dark: '#0E1118' };

const isTheme = (value) => value === 'light' || value === 'dark';

function readSaved() {
    try {
        const value = localStorage.getItem(KEY);
        return isTheme(value) ? value : null;
    } catch {
        return null; // storage can be blocked
    }
}

function save(theme) {
    try {
        localStorage.setItem(KEY, theme);
    } catch {
        // The choice still applies for this visit.
    }
}

function apply(theme) {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BROWSER_COLOUR[theme]);
}

const systemQuery = () => window.matchMedia('(prefers-color-scheme: dark)');

export function useTheme() {
    const [theme, setTheme] = useState(() => (isTheme(document.documentElement.dataset.theme) ? document.documentElement.dataset.theme : 'light'));

    // Follow the operating system until the visitor chooses, and stay in step with other tabs.
    useEffect(() => {
        const media = systemQuery();
        const use = (next) => {
            apply(next);
            setTheme(next);
        };
        const onSystem = () => {
            if (!readSaved()) use(media.matches ? 'dark' : 'light');
        };
        const onStorage = (event) => {
            if (event.key !== KEY && event.key !== null) return;
            use(readSaved() ?? (media.matches ? 'dark' : 'light'));
        };
        media.addEventListener('change', onSystem);
        window.addEventListener('storage', onStorage);
        return () => {
            media.removeEventListener('change', onSystem);
            window.removeEventListener('storage', onStorage);
        };
    }, []);

    /** Switches theme; where supported, the new one spreads out from `origin`. */
    const toggle = useCallback((origin) => {
        const root = document.documentElement;
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        const commit = () => {
            apply(next);
            flushSync(() => setTheme(next));
        };
        save(next);

        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (still || !document.startViewTransition) {
            commit();
            return;
        }

        const box = origin?.getBoundingClientRect();
        root.style.setProperty('--vt-x', box ? `${box.left + box.width / 2}px` : '100%');
        root.style.setProperty('--vt-y', box ? `${box.top + box.height / 2}px` : '0px');
        // Element transitions are paused so the snapshot shows the finished colours.
        root.classList.add('theme-switching');
        const transition = document.startViewTransition(commit);
        // A skipped transition (hidden tab, rapid clicks) still applies the theme.
        transition.ready.catch(() => {});
        transition.finished.finally(() => root.classList.remove('theme-switching'));
    }, []);

    return [theme, toggle];
}
