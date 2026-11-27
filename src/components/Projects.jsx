import { useEffect, useRef, useState } from 'react';
import Question from './Question';
import { gsap } from '../lib/motion';
import { projects } from '../data/content';

export default function Projects() {
    const preview = useRef(null);
    const [active, setActive] = useState(null);

    useEffect(() => {
        const el = preview.current;
        if (!el || !window.matchMedia('(pointer: fine)').matches) return;
        const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
        const move = (e) => {
            xTo(e.clientX);
            yTo(e.clientY);
        };
        window.addEventListener('pointermove', move);
        return () => window.removeEventListener('pointermove', move);
    }, []);

    const current = active !== null ? projects[active] : null;

    return (
        <Question id="projects" n={3} prompt="List other systems you have built." marks={20}>
            <ol className="works" onPointerLeave={() => setActive(null)}>
                {projects.map((p, i) => (
                    <li key={p.title} className="works__item" data-reveal onPointerEnter={() => setActive(i)}>
                        <a href={p.href} target="_blank" rel="noopener noreferrer" className="works__link" data-cursor="Open">
                            <span className="works__n">{String(i + 1).padStart(2, '0')}</span>
                            <span className="works__title">{p.title}</span>
                            <span className="works__kind">{p.kind}</span>
                        </a>
                        <p className="works__desc">{p.description}</p>
                        <p className="works__tags">{p.tags.join(' / ')}</p>
                    </li>
                ))}
            </ol>
            <p className="works__more">
                <a href="https://github.com/okbalogs" target="_blank" rel="noopener noreferrer" className="ink-link">
                    Further working on GitHub ↗
                </a>
            </p>

            <div className={`preview${current ? ' is-visible' : ''}`} ref={preview} aria-hidden="true">
                <div className="preview__card">
                    {current?.image ? (
                        <img src={current.image} alt="" />
                    ) : (
                        <div className="preview__text">
                            <span>{current?.kind}</span>
                            <strong>{current?.title}</strong>
                        </div>
                    )}
                </div>
            </div>
        </Question>
    );
}
