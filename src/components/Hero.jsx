import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import TextType from './Text/TextType';
import './Hero.css';

const Hero = () => {
    return (
        <header id="home" className="hero">
            <motion.div
                className="hero-content"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.645, 0.045, 0.355, 1] }}
            >
                <p className="hero__subtitle">Computer Science Undergraduate @ UniLag</p>

                <h1 className="hero__title">
                    Balogun <span className="highlight">Oyinkansola</span>
                </h1>

                <h2 className="hero__role">
                    <TextType
                        text={[
                            'Backend Engineering',
                            'FastAPI & PostgreSQL',
                            'Full-Stack Web Dev',
                            'Data Structures & Algorithms',
                        ]}
                        typingSpeed={120}
                        deletingSpeed={30}
                        pauseDuration={2000}
                        showCursor
                        cursorCharacter="_"
                        cursorBlinkDuration={0.5}
                    />
                </h2>

                <p className="hero__description">
                    Focused on building high-performance asynchronous APIs, optimized relational database schemas, and responsive web applications with Python (FastAPI), PostgreSQL, and React/Next.js.
                </p>

                <div className="hero__buttons">
                    <a href="#projects" className="hero__btn-primary">View My Work</a>
                    <a href="#contact" className="hero__btn-secondary">Let's Talk</a>
                </div>

                <div className="hero__socials">
                    <a href="https://github.com/okbalogs" target="_blank" rel="noopener noreferrer">
                        <FaGithub />
                    </a>
                    <a href="https://linkedin.com/in/balogunoyinkansola" target="_blank" rel="noopener noreferrer">
                        <FaLinkedin />
                    </a>
                    <a href="https://x.com/" target="_blank" rel="noopener noreferrer">
                        <FaTwitter />
                    </a>
                </div>
            </motion.div>

            <motion.div
                className="hero-visual"
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.645, 0.045, 0.355, 1] }}
            >
                <div className="code-block-visual">
                    <span className="code-keyword">@app.get</span>(<span className="code-string">"/api/v1/users/{'{user_id}'}"</span>){'\n'}
                    <span className="code-keyword">async def</span> <span className="code-func">get_user_profile</span>(user_id: <span className="code-class">int</span>, db: <span className="code-class">AsyncSession</span>):{'\n'}
                    {'    '}query = <span className="code-func">select</span>(<span className="code-class">User</span>).<span className="code-func">where</span>(<span className="code-class">User</span>.id == user_id){'\n'}
                    {'    '}result = <span className="code-keyword">await</span> db.<span className="code-func">execute</span>(query){'\n'}
                    {'    '}user = result.<span className="code-func">scalar_one_or_none</span>(){'\n'}
                    {'    '}<span className="code-keyword">if not</span> user:{'\n'}
                    {'        '}<span className="code-keyword">raise</span> <span className="code-class">HTTPException</span>(status_code=<span className="code-self">404</span>){'\n'}
                    {'    '}<span className="code-return">return</span> user
                </div>
            </motion.div>
        </header>
    );
};

export default Hero;