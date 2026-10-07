import ProjectCard from './ProjectCard';
import home from '../assets/images/home.png';
import vault from '../assets/images/vault.png';

const projectsData = [
    {
        title: 'Developer Webhook Relay & Replay Platform',
        description:
            'Self-hosted developer infrastructure for webhook testing and reliability. Built with async FastAPI for high-throughput ingestion and HMAC-SHA256 signature verification, PostgreSQL log partitioning with partial indexes on (status, next_retry_at) for efficient retries, background workers with exponential backoff, and a Next.js dashboard with SSE log streaming.',
        tags: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'SSE / WebSockets', 'HMAC'],
        bgGradient: 'linear-gradient(135deg, #181824 0%, #8b5cf6 100%)',
        demoUrl: '#',
        repoUrl: 'https://github.com/okbalogs/Webhook-Relay',
    },
    {
        title: 'Vault Manager',
        description:
            'Asynchronous file management backend built with Python (Flask/FastAPI) and PostgreSQL. Features connection pooling, indexed metadata lookups for sub-millisecond query execution, and stream processing for multi-file uploads.',
        tags: ['Python', 'Flask', 'PostgreSQL', 'JavaScript', 'REST API'],
        image: vault,
        bgGradient: 'linear-gradient(135deg, #1e1e2f 0%, #4facfe 100%)',
        demoUrl: 'https://vault-9xvg.onrender.com/',
    },
    {
        title: '4H Devotional',
        description:
            'Full-stack devotional platform built with Next.js and React featuring offline-first client storage sync, dynamic content render pipelines, and responsive layout architecture.',
        tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
        bgGradient: 'linear-gradient(135deg, #1e1e2f 0%, #4facfe 100%)',
        demoUrl: 'https://4h-devotional.vercel.app',
    },
    {
        title: 'Chuks Kitchen',
        description:
            'Performant food ordering web app built from Figma design specifications. Implemented client-side state management for cart operations, dynamic menu filtering, and mobile-optimized touch interactions.',
        tags: ['React', 'JavaScript', 'CSS3', 'State Management'],
        image: home,
        demoUrl: 'https://chuks-kitchen.vercel.app',
    },
    {
        title: 'Dula Lerona - Frozen Store',
        description:
            'E-commerce store in active development. Designing an asynchronous FastAPI microservice architecture with PostgreSQL compound indexes for real-time inventory tracking and order processing.',
        badge: 'In Development',
        tags: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js'],
        bgGradient: 'linear-gradient(135deg, #1e1e2f 0%, #4facfe 100%)',
        demoUrl: '#',
    },
];

const Projects = () => {
    return (
        <section id="projects" className="section">
            <h2 className="section-title">Featured Projects</h2>
            <div className="projects-grid">
                {projectsData.map((project) => (
                    <ProjectCard key={project.title} {...project} />
                ))}
            </div>
        </section>
    );
};

export default Projects;
