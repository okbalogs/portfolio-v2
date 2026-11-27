import Question from './Question';
import { PenUnderline } from './Pen';
import More from './More';
import { about } from '../data/content';

const KEY = 'the part of software most people never see';

export default function About() {
    const [first, ...rest] = about;
    const [before, after] = first.split(KEY);
    return (
        <Question id="about" n={1} prompt="Who is the candidate?" marks={10}>
            <div className="answer answer--lead" data-reveal>
                <p>
                    {before}
                    <PenUnderline>{KEY}</PenUnderline>
                    {after}
                </p>
            </div>
            <More label="More about me" className="about__more">
                <div className="answer answer--cols" data-reveal>
                    {rest.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
                </div>
            </More>
        </Question>
    );
}
