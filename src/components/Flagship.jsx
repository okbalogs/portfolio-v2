import Question, { Part } from './Question';
import ArchDiagram from './ArchDiagram';
import { PenTick, PenCircle } from './Pen';
import More from './More';
import { flagship } from '../data/content';

const ROMAN = ['i', 'ii', 'iii', 'iv', 'v'];

export default function Flagship() {
    const f = flagship;
    return (
        <Question id="unicopilot" n={2} prompt="Describe a system you are building right now." marks={40}>
            <div className="answer" data-reveal>
                <h3 className="flagship__name">{f.name}</h3>
                <p className="flagship__sub">{f.subtitle}</p>
            </div>

            <Part label="a" prompt="State the problem it solves." marks={5}>
                <p className="answer answer--narrow">{f.problem}</p>
            </Part>

            <Part label="b" prompt="Draw the architecture, showing the request flow." marks={15}>
                <figure className="figure">
                    <ArchDiagram />
                    <figcaption>Fig. 1: dashed lines are streamed. CI builds the container and deploys it on push to main.</figcaption>
                </figure>
            </Part>

            <Part label="c" prompt="Justify four design decisions." marks={12}>
                <More label="Show reasoning" lessLabel="Hide reasoning" className="decisions__more">
                    <ol className="decisions">
                        {f.decisions.map((d, i) => (
                            <li key={d.title}>
                                <span className="decisions__n">({ROMAN[i]})</span>
                                <h4>{d.title}</h4>
                                <p>{d.body}</p>
                            </li>
                        ))}
                    </ol>
                </More>
            </Part>

            <Part label="d" prompt="Report progress to date." marks={8}>
                <ol className="weeks">
                    {f.roadmap.map((r, i) => (
                        <li key={i} className={`weeks__item weeks__item--${r.status}`}>
                            <span className="weeks__n">Week {i + 1}</span>
                            <span className="weeks__title">
                                {r.status === 'active' ? <PenCircle delay={0.8}>{r.title}</PenCircle> : r.title}
                            </span>
                            <span className="weeks__mark">
                                {r.status === 'done' && <PenTick />}
                                {r.status === 'active' && <em className="pen-note">in progress</em>}
                            </span>
                        </li>
                    ))}
                </ol>
                <p className="stack-line">
                    <span>Materials used:</span> {f.stack.join(', ')}.
                </p>
            </Part>
        </Question>
    );
}
