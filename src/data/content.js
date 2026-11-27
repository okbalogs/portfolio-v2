// All site content lives here. Components only handle layout.

import chuksKitchen from '../assets/chuks-kitchen.webp';
import vaultManager from '../assets/vault-manager.webp';

export const profile = {
    name: 'Balogun Oyinkansola',
    role: 'Applied AI & Backend Engineer',
    pitch: 'I build the backend side of AI products: streaming APIs, retrieval pipelines and the CI/CD that ships them.',
    status: 'Open to remote internships',
    email: 'okbalogs@gmail.com',
    location: 'Lagos, Nigeria',
    socials: [
        { label: 'GitHub', href: 'https://github.com/okbalogs' },
        { label: 'LinkedIn', href: 'https://linkedin.com/in/balogunoyinkansola' },
    ],
};

export const about = [
    'I’m a third-year Computer Science student at the University of Lagos. I like the part of software most people never see: the API that has to stay fast under load, the schema that has to survive the next feature, the pipeline that ships without anyone touching a server.',
    'Right now I’m building UniCopilot, a study assistant for university students, one milestone a week: streaming responses with FastAPI, retrieval on PostgreSQL, then containers and CI/CD. Alongside it I’m working through system design and DevOps, and each concept ends up as a real decision in that codebase.',
    'Since February 2026 I’ve also been a frontend engineering intern at TrueMinds Innovations, shipping React interfaces with a product team.',
];

export const flagship = {
    name: 'UniCopilot',
    subtitle: 'An agentic study and past-question assistant for university students.',
    problem:
        'Students revise from scattered past questions and lecture notes. UniCopilot lets a student pick a course, then either have concepts explained or get quizzed, with answers grounded in that course’s own material.',
    // TODO: add the GitHub URL once the repo is public.
    repoUrl: null,
    demoUrl: null,
    decisions: [
        {
            title: 'SSE over WebSockets',
            body: 'Tokens only flow server to client. Server-sent events run over plain HTTP, pass through proxies and need no connection state on the server.',
        },
        {
            title: 'Hosted models, not local ones',
            body: 'Inference goes to Gemini and Groq, so the API stays fast and costs nothing to run without a GPU.',
        },
        {
            title: 'pgvector, not a separate vector DB',
            body: 'Embeddings sit next to relational data in one Postgres: one backup, one connection pool, and SQL joins between chunks and courses.',
        },
        {
            title: 'Build in CI, not on the laptop',
            body: 'GitHub Actions builds and ships the Docker image, so every deploy is reproducible and the dev machine stays light.',
        },
    ],
    // status: 'done' | 'active' | 'planned'
    roadmap: [
        { title: 'Streaming chat API', status: 'done' },
        { title: 'RAG on PostgreSQL', status: 'active' },
        // TODO: name weeks 3 and 5 once planned.
        { title: 'To be planned', status: 'planned' },
        { title: 'Docker + CI/CD', status: 'planned' },
        { title: 'To be planned', status: 'planned' },
    ],
    stack: ['Python', 'FastAPI', 'Pydantic', 'SSE', 'Gemini', 'Next.js', 'PostgreSQL', 'pgvector', 'Docker', 'GitHub Actions'],
};

export const experience = [
    {
        period: 'Feb 2026 – Present',
        role: 'Frontend Engineer Intern',
        org: 'TrueMinds Innovations',
        description: 'Building React interfaces as part of a product team.',
        tags: ['React', 'JavaScript', 'CSS'],
    },
    {
        period: 'Year 3, in progress',
        role: 'B.Sc. Computer Science',
        org: 'University of Lagos',
        description: '',
        tags: [],
    },
];

export const projects = [
    {
        title: 'Webhook Relay & Replay',
        kind: 'Backend infrastructure',
        description:
            'Self-hosted infrastructure for testing and replaying webhooks. Async FastAPI ingestion with HMAC-SHA256 verification, partitioned Postgres logs with partial indexes for retry scans, exponential-backoff workers, and a Next.js dashboard that streams logs over SSE.',
        tags: ['FastAPI', 'PostgreSQL', 'Next.js', 'SSE'],
        href: 'https://github.com/okbalogs/Webhook-Relay',
    },
    {
        title: 'Vault Manager',
        kind: 'Backend',
        image: vaultManager,
        description:
            'Async file-management backend with connection pooling, indexed metadata lookups and streamed multi-file uploads.',
        tags: ['Python', 'Flask', 'PostgreSQL'],
        href: 'https://vault-9xvg.onrender.com/',
    },
    {
        title: '4H Devotional',
        kind: 'Full-stack',
        description: 'Devotional platform with offline-first client storage sync and dynamic content rendering.',
        tags: ['Next.js', 'TypeScript', 'Tailwind'],
        href: 'https://4h-devotional.vercel.app',
    },
    {
        title: 'Chuks Kitchen',
        kind: 'Frontend',
        image: chuksKitchen,
        description: 'Food-ordering app built from Figma specs, with cart state, menu filtering and mobile-first interactions.',
        tags: ['React', 'JavaScript'],
        href: 'https://chuks-kitchen.vercel.app',
    },
];

// `current` = index of the phase in progress (-1 if not started).
export const learning = [
    { title: 'Applied AI engineering', current: 1, phases: ['FastAPI + streaming', 'RAG + pgvector', 'Agents & tools', 'Docker + CI/CD', 'Ship & polish'] },
    { title: 'System design', current: 0, phases: ['Networking & protocols', 'Scaling & rate limiting', 'Replication & sharding', 'Caching & queues', 'Distributed systems', 'Case studies'] },
    { title: 'DevOps', current: 0, phases: ['Linux & Bash', 'Git & Docker', 'Cloud & Terraform', 'CI/CD & Kubernetes'] },
];
