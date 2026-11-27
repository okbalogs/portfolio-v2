// UniCopilot request flow, drawn as ink on paper.

function Node({ x, y, w = 150, title, sub, accent }) {
    return (
        <g transform={`translate(${x} ${y})`}>
            <rect width={w} height="58" className={accent ? 'arch-node arch-node--accent' : 'arch-node'} />
            <text x="12" y="25" className="arch-title">{title}</text>
            <text x="12" y="43" className="arch-sub">{sub}</text>
        </g>
    );
}

export default function ArchDiagram() {
    return (
        <svg className="arch" viewBox="0 0 620 230" role="img" aria-labelledby="arch-title arch-desc">
            <title id="arch-title">UniCopilot architecture</title>
            <desc id="arch-desc">
                The Next.js client posts a question to FastAPI. FastAPI fetches the most relevant course chunks from
                PostgreSQL with pgvector, sends the prompt and context to Gemini or Groq, and streams tokens back to the
                client over server-sent events.
            </desc>
            <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M0 0 L10 5 L0 10 z" className="arch-arrowhead" />
                </marker>
            </defs>

            <Node x={0} y={20} title="Next.js client" sub="streams the reply" />
            <Node x={235} y={20} title="FastAPI" sub="async, SSE" accent />
            <Node x={470} y={20} title="Gemini / Groq" sub="hosted inference" />
            <Node x={235} y={160} title="PostgreSQL" sub="pgvector search" />

            <line x1="152" y1="40" x2="231" y2="40" className="arch-edge" markerEnd="url(#arrow)" />
            <line x1="231" y1="60" x2="152" y2="60" className="arch-edge arch-edge--stream" markerEnd="url(#arrow)" />
            <text x="191" y="32" className="arch-label" textAnchor="middle">POST</text>
            <text x="191" y="76" className="arch-label" textAnchor="middle">tokens</text>

            <line x1="387" y1="40" x2="466" y2="40" className="arch-edge" markerEnd="url(#arrow)" />
            <line x1="466" y1="60" x2="387" y2="60" className="arch-edge arch-edge--stream" markerEnd="url(#arrow)" />
            <text x="426" y="32" className="arch-label" textAnchor="middle">prompt</text>
            <text x="426" y="76" className="arch-label" textAnchor="middle">stream</text>

            <line x1="300" y1="80" x2="300" y2="156" className="arch-edge" markerEnd="url(#arrow)" />
            <line x1="320" y1="156" x2="320" y2="80" className="arch-edge" markerEnd="url(#arrow)" />
            <text x="292" y="123" className="arch-label" textAnchor="end">query embedding</text>
            <text x="328" y="123" className="arch-label">top-k chunks</text>
        </svg>
    );
}
