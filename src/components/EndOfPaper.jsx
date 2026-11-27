import { profile } from '../data/content';

export default function EndOfPaper() {
    return (
        <footer className="end">
            <p className="end__title">End of paper</p>
            <p className="end__meta">
                <span>&copy; {new Date().getFullYear()} {profile.name} · okbalogs</span>
                <span>Set in Instrument Serif &amp; Instrument Sans</span>
                <span>Built with React, Vite &amp; GSAP</span>
                <a href="#top" className="ink-link">Back to cover ↑</a>
            </p>
        </footer>
    );
}
