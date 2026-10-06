import { motion } from 'framer-motion';
import { FaUserAstronaut } from 'react-icons/fa';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section section">
            <h2 className="section-title">About Me</h2>

            <div className="about-container">
                <motion.div
                    className="about-image"
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.6, ease: [0.645, 0.045, 0.355, 1] }}
                >
                    <div className="about-image__frame">
                        <FaUserAstronaut />
                    </div>
                </motion.div>

                <motion.div
                    className="about-text"
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.6, delay: 0.15, ease: [0.645, 0.045, 0.355, 1] }}
                >
                    <h3>Engineering Systems Under the Hood</h3>
                    <p>
                        As a Computer Science student at the University of Lagos, my curiosity lies in how software systems work under the hood—from database queries and API design down to data structure efficiency.
                    </p>
                    <p>
                        Currently, I am actively building practical projects across the web stack using Python (FastAPI), PostgreSQL, and modern frontend tools like React and Next.js. Alongside coursework, I dedicate regular time to Data Structures and Algorithms in Python to hone my problem-solving logic and write cleaner code.
                    </p>
                    <p>
                        My long-term trajectory is centered on backend engineering and intelligent data-driven systems. I believe the best way to master engineering is by building real tools, learning through failure, and reviewing code with experienced peers.
                    </p>

                    <div className="about-stats">
                        <div className="about-stat">
                            <span className="about-stat__number">UniLag</span>
                            <span className="about-stat__label">B.Sc. CS Student</span>
                        </div>
                        <div className="about-stat">
                            <span className="about-stat__number">Backend</span>
                            <span className="about-stat__label">FastAPI &amp; PostgreSQL</span>
                        </div>
                        <div className="about-stat">
                            <span className="about-stat__number">DSA</span>
                            <span className="about-stat__label">Python Problem Solving</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
