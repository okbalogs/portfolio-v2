import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';

const SEEN_KEY = 'paper-opened';

// "Do not turn over until told." Counts to 100, then lifts the cover.
// Shown once per browser session; skipped for reduced motion.
export default function Preloader({ onDone }) {
    const root = useRef(null);
    const [count, setCount] = useState(0);
    const [skip] = useState(
        () => prefersReducedMotion() || sessionStorage.getItem(SEEN_KEY) === '1',
    );

    useEffect(() => {
        if (skip) {
            onDone();
            return;
        }
        const counter = { v: 0 };
        const tl = gsap.timeline({
            onComplete: () => {
                sessionStorage.setItem(SEEN_KEY, '1');
                onDone();
            },
        });
        tl.to(counter, {
            v: 100,
            duration: 1.4,
            ease: 'power2.inOut',
            onUpdate: () => setCount(Math.round(counter.v)),
        })
            .to('.preloader__line--wait', { yPercent: -100, duration: 0.35, ease: 'power2.in' }, '+=0.05')
            .from('.preloader__line--go', { yPercent: 100, duration: 0.35, ease: 'power2.out' }, '<0.1')
            .to(root.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '+=0.35');
        return () => tl.kill();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (skip) return null;

    return (
        <div className="preloader" ref={root} aria-hidden="true">
            <div className="preloader__msg">
                <span className="preloader__line preloader__line--wait">Do not turn over until told</span>
                <span className="preloader__line preloader__line--go">You may begin</span>
            </div>
            <span className="preloader__count">{String(count).padStart(3, '0')}</span>
        </div>
    );
}
