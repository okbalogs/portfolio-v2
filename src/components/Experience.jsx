import Question from './Question';
import { experience } from '../data/content';

export default function Experience() {
    return (
        <Question id="experience" n={4} prompt="State your relevant experience." marks={10}>
            <ol className="ledger">
                {experience.map((e) => (
                    <li key={e.role} data-reveal>
                        <span className="ledger__date">{e.period}</span>
                        <span className="ledger__role">{e.role}</span>
                        <span className="ledger__org">{e.org}</span>
                    </li>
                ))}
            </ol>
        </Question>
    );
}
