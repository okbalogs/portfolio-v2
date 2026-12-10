import Question from './Question';
import { profile } from '../data/content';

export default function Contact() {
    return (
        <Question id="contact" n={6} prompt="How should the examiner reach the candidate?" marks={10}>
            <p className="answer answer--narrow" data-reveal>
                Hiring a remote intern for AI or backend work? I&apos;d like to hear about it.
            </p>
            <a href={`mailto:${profile.email}`} className="mail" data-cursor="Write" data-reveal>
                {profile.email}
            </a>
            <p className="cv-link" data-reveal>
                <a href="/cv.pdf" download="Balogun-Oyinkansola-CV.pdf" className="ink-link" data-cursor="Save">
                    Download CV (PDF) ↓
                </a>
            </p>
            <ul className="socials" data-reveal>
                {profile.socials.map((s) => (
                    <li key={s.label}>
                        <a href={s.href} target="_blank" rel="noopener noreferrer" className="ink-link">{s.label} ↗</a>
                    </li>
                ))}
            </ul>
        </Question>
    );
}
