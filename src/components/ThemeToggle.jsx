import { useEffect, useSyncExternalStore } from 'react';

const KEY = 'theme';
const LIGHT = '#ebe8e0';
const DARK = '#121110';

function apply(theme) {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? DARK : LIGHT);
}

function storedTheme() {
    try {
        return localStorage.getItem(KEY);
    } catch {
        return null; // storage blocked
    }
}

// The theme lives on <html data-theme>, set before first paint by an inline
// script in index.html. Subscribe to that attribute so React stays in sync.
function subscribe(callback) {
    const observer = new MutationObserver(callback);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
}
const getSnapshot = () => document.documentElement.dataset.theme === 'dark';
const getServerSnapshot = () => null; // unknown while prerendering

export default function ThemeToggle() {
    const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    // Follow the system setting until the visitor picks a theme themselves.
    useEffect(() => {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const onChange = (e) => {
            if (!storedTheme()) apply(e.matches ? 'dark' : 'light');
        };
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    const toggle = () => {
        const next = getSnapshot() ? 'light' : 'dark';
        apply(next);
        try {
            localStorage.setItem(KEY, next);
        } catch {
            /* storage blocked */
        }
    };

    // Labels swap via CSS on [data-theme] so prerendered markup always matches.
    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={toggle}
            aria-label="Dark mode"
            aria-pressed={dark ?? undefined}
            data-cursor=""
        >
            <span className="theme-toggle__dot" aria-hidden="true" />
            <span className="theme-toggle__label--dark" aria-hidden="true">Lights off</span>
            <span className="theme-toggle__label--light" aria-hidden="true">Lights on</span>
        </button>
    );
}
