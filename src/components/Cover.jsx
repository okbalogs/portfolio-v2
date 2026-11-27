import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { PenCircle } from './Pen';
import { profile } from '../data/content';

const [first, last] = profile.name.split(' ');

export default function Cover({ ready }) {
    const root = useRef(null);

    useEffect(() => {
        if (!ready || prefersReducedMotion()) return;
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
            tl.from('.cover__word > span', { yPercent: 110, duration: 1.3, stagger: 0.12 })
                .from('.cover__meta, .cover__field, .cover__foot > *', { opacity: 0, y: 16, duration: 0.8, stagger: 0.05 }, '-=0.9');
        }, root);
        return () => ctx.revert();
    }, [ready]);

    return (
        <header className="cover" ref={root} id="top">
            <div className="cover__meta">
                <span>University of Lagos</span>
                <span>Department of Computer Science</span>
                <span>Portfolio examination · {new Date().getFullYear()}</span>
            </div>

            <h1 className="cover__name" aria-label={profile.name}>
                <span className="cover__word"><span>{first}</span></span>{' '}
                <span className="cover__word cover__word--italic"><span>{last}</span></span>
            </h1>

            <dl className="cover__fields">
                <div className="cover__field">
                    <dt>Candidate</dt>
                    <dd>{profile.name}</dd>
                </div>
                <div className="cover__field">
                    <dt>Paper</dt>
                    <dd>{profile.role}</dd>
                </div>
                <div className="cover__field">
                    <dt>Status</dt>
                    <dd data-pen-now="1.2">
                        {ready ? <PenCircle>{profile.status}</PenCircle> : profile.status}
                    </dd>
                </div>
                <div className="cover__field">
                    <dt>Centre</dt>
                    <dd>{profile.location}</dd>
                </div>
            </dl>

            <div className="cover__foot">
                <p>
                    <strong>Instructions:</strong> answer all questions. Scroll to begin.
                </p>
                <p>Time allowed: 2 minutes</p>
            </div>
        </header>
    );
}
