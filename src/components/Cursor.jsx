import { useEffect, useRef } from 'react';
import { gsap } from '../lib/motion';

// Ink-dot cursor that grows with a label over [data-cursor] elements.
// Only mounts on devices with a precise pointer.
export default function Cursor() {
    const dot = useRef(null);
    const label = useRef(null);

    useEffect(() => {
        if (!window.matchMedia('(pointer: fine)').matches) return;
        document.documentElement.classList.add('has-cursor');
        const el = dot.current;
        const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });

        const move = (e) => {
            xTo(e.clientX);
            yTo(e.clientY);
        };
        const over = (e) => {
            const target = e.target.closest('[data-cursor], a, button');
            if (!target) {
                el.classList.remove('is-hover', 'is-label');
                return;
            }
            const text = target.dataset.cursor;
            label.current.textContent = text || '';
            el.classList.add('is-hover');
            el.classList.toggle('is-label', Boolean(text));
        };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerover', over);
        return () => {
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerover', over);
            document.documentElement.classList.remove('has-cursor');
        };
    }, []);

    return (
        <div className="cursor" ref={dot} aria-hidden="true">
            <span ref={label} />
        </div>
    );
}
