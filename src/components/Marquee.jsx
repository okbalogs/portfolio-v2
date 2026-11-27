const ITEMS = ['Answer all questions', 'Applied AI', 'FastAPI', 'Retrieval on Postgres', 'Server-sent events', 'Show all working', 'Backend systems', 'CI/CD'];

export default function Marquee() {
    const row = ITEMS.map((t) => (
        <span key={t}>
            {t} <i>✳</i>
        </span>
    ));
    return (
        <div className="marquee" aria-hidden="true">
            <div className="marquee__track">
                {row}
                {row}
            </div>
        </div>
    );
}
