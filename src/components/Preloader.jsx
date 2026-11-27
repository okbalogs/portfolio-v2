import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/motion';

const SEEN_KEY = 'paper-opened';

// "Do not turn over until told." Counts to 100, then lifts the cover.
// Rendered identically on the server and client so prerendered HTML hydrates
// cleanly. An inline script in index.html adds `.no-preloader` to <html>
// before first paint for repeat visits and reduced-motion users.
export default function Preloader({ onDone }) {
    const root = useRef(null);
    const [count, setCount] = useState(0);
    const [gone, setGone] = useState(false);

    useEffect(() => {
        const finish = () => {
            setGone(true);
            onDone();
        };
        if (document.documentElement.classList.contains('no-preloader')) {
            finish();
            return;
        }
        const counter = { v: 0 };
        const tl = gsap.timeline({
            onComplete: () => {
                try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* private mode */ }
                finish();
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

    if (gone) return null;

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
