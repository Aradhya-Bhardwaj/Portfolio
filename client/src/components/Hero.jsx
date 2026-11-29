import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { profile } from '../data/profile';
import { featured } from '../data/projects';
import KineticName from './KineticName';
import HeroStage from './HeroStage';

export default function Hero({ onExplore, onPlay }) {
    return (
        <section id="home" className="hero" aria-label="Introduction">
            <div className="shell hero__grid">
                <div className="hero__copy">
                    <p className="eyebrow rise" style={{ '--d': '0ms' }}>
                        <span className="eyebrow__dot" />
                        {profile.status}
                    </p>

                    <KineticName lines={[profile.firstName, profile.lastName]} />

                    <p className="hero__lede rise" style={{ '--d': '520ms' }}>
                        I <em>design</em> the screens, <em>build</em> the full stack behind them, and <em>ship</em> it with DevOps.
                    </p>

                    <div className="rise flex flex-wrap items-center gap-3" style={{ '--d': '640ms' }}>
                        <a
                            href="#story"
                            className="btn btn--solid"
                            onClick={(event) => {
                                event.preventDefault();
                                onPlay();
                            }}
                        >
                            <span aria-hidden="true">▶</span> Watch my story
                        </a>
                        <a href="#projects" className="btn btn--ghost" onClick={() => onExplore('all')}>
                            See my work <span className="btn__arrow" aria-hidden="true">↓</span>
                        </a>
                        {profile.resume && (
                            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn--ghost">
                                Résumé <span aria-hidden="true">↗</span>
                            </a>
                        )}
                        <span className="flex gap-2 sm:ml-3">
                            <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub profile">
                                <FaGithub />
                            </a>
                            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn profile">
                                <FaLinkedinIn />
                            </a>
                        </span>
                    </div>
                </div>

                <div className="hero__visual">
                    <HeroStage onExplore={onExplore} />
                </div>
            </div>

            {/* A quick route into the main work, for visitors who scan. */}
            <nav className="index rise" style={{ '--d': '760ms' }} aria-label="Featured projects">
                <ol className="shell">
                    {featured.map((project, i) => (
                        <li key={project.id}>
                            <a href={`#project-${project.id}`} className={`tint tint--${project.id}`} onClick={() => onExplore('all')}>
                                <span className="index__num">{String(i + 1).padStart(2, '0')}</span>
                                <span className="index__text">
                                    <span className="index__title">{project.title}</span>
                                    <span className="index__kind">{project.kind}</span>
                                </span>
                            </a>
                        </li>
                    ))}
                </ol>
            </nav>
        </section>
    );
}
