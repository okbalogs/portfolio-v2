export default function Question({ id, n, prompt, marks, children }) {
    return (
        <section id={id} className="q" aria-labelledby={`${id}-prompt`}>
            <div className="q__head" data-reveal>
                <span className="q__n">Q{n}</span>
                <h2 id={`${id}-prompt`} className="q__prompt">{prompt}</h2>
                <span className="q__marks">[{marks} marks]</span>
            </div>
            <div className="q__body">{children}</div>
        </section>
    );
}

export function Part({ label, prompt, marks, children }) {
    return (
        <div className="part" data-reveal>
            <p className="part__prompt">
                <span className="part__label">({label})</span> {prompt}
                {marks && <span className="part__marks">[{marks}]</span>}
            </p>
            {children}
        </div>
    );
}
