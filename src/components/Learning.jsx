import Question from './Question';
import { PenStrike, PenCircle } from './Pen';
import { learning } from '../data/content';

export default function Learning() {
    return (
        <Question id="learning" n={5} prompt="What are you studying, and why?" marks={10}>
            <p className="answer answer--narrow" data-reveal>
                Three tracks, worked through in order. Every concept gets used as a real decision in UniCopilot.
            </p>
            <div className="syllabus">
                {learning.map((t) => (
                    <div key={t.title} className="syllabus__col" data-reveal>
                        <h3>
                            {t.title}
                            <span className="syllabus__count">{Math.max(t.current, 0)}/{t.phases.length}</span>
                        </h3>
                        <ol>
                            {t.phases.map((p, i) => (
                                <li key={p} className={i < t.current ? 'is-done' : i === t.current ? 'is-active' : ''}>
                                    <span className="syllabus__n">{i + 1}.</span>
                                    {i < t.current ? <PenStrike>{p}</PenStrike> : i === t.current ? <PenCircle delay={0.7}>{p}</PenCircle> : p}
                                </li>
                            ))}
                        </ol>
                    </div>
                ))}
            </div>
        </Question>
    );
}
