// Red-pen annotations. Paths are drawn on scroll by lib/motion.js.

export function PenUnderline({ children }) {
    return (
        <span className="pen-underline" data-pen-trigger>
            {children}
            <svg viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
                <path data-pen="0.8" d="M2 8 C 60 3, 120 10, 180 5 S 270 4, 298 7" />
            </svg>
        </span>
    );
}

export function PenCircle({ children, delay }) {
    return (
        <span className="pen-circle" data-pen-trigger>
            {children}
            <svg viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
                <path
                    data-pen={delay ?? 1}
                    d="M30 8 C 90 -2, 190 4, 195 28 C 199 52, 110 58, 50 54 C 8 51, 2 30, 12 18 C 22 8, 60 4, 100 6"
                />
            </svg>
        </span>
    );
}

export function PenTick() {
    return (
        <svg className="pen-tick" viewBox="0 0 30 24" aria-hidden="true" data-pen-trigger>
            <path data-pen="0.5" d="M3 13 L11 20 L27 3" />
        </svg>
    );
}

export function PenStrike({ children }) {
    return (
        <span className="pen-strike" data-pen-trigger>
            {children}
            <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
                <path data-pen="0.6" d="M1 6 C 30 4, 70 7, 99 4" />
            </svg>
        </span>
    );
}
