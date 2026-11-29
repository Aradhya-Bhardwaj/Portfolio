import { FaGithub } from 'react-icons/fa';
import { allProjects, featured, others } from '../data/projects';
import { layers, profile } from '../data/profile';
import { art } from './ProjectArt';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

const filters = [{ id: 'all', name: 'All' }, ...layers];
const matches = (filter) => (project) => filter === 'all' || project.layers.includes(filter);

function Demo({ project }) {
    if (!project.demo) return null;
    return (
        <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn--ghost">
            Live demo <span aria-hidden="true">↗</span>
            <span className="sr-only">of {project.title}</span>
        </a>
    );
}

function Feature({ project, index }) {
    const Art = art[project.id];
    return (
        <article
            id={`project-${project.id}`}
            className={`feature tint tint--${project.id}`}
            style={{ '--n': index }}
            aria-labelledby={`${project.id}-title`}
        >
            <div className="feature__body">
                <p className="feature__kind">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {project.kind}
                </p>
                <h3 id={`${project.id}-title`} className="feature__title">{project.title}</h3>
                <p className="feature__summary">{project.summary}</p>
                <ul className="feature__points">
                    {project.points.map((point) => (
                        <li key={point}>{point}</li>
                    ))}
                </ul>
                <ul className="tags" aria-label="Technology stack">
                    {project.stack.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-2">
                    <a href={project.github} target="_blank" rel="noreferrer" className="btn btn--solid">
                        <FaGithub aria-hidden="true" /> View code
                        <span className="sr-only">for {project.title} on GitHub</span>
                    </a>
                    <Demo project={project} />
                </div>
            </div>
            <div className="feature__art">{Art && <Art />}</div>
        </article>
    );
}

export default function Projects({ filter, onFilter }) {
    const shownFeatured = featured.filter(matches(filter));
    const shownOthers = others.filter(matches(filter));
    const total = shownFeatured.length + shownOthers.length;

    return (
        <section id="projects" className="section section--band" aria-labelledby="projects-title">
            <div className="shell">
                <SectionHead id="projects-title" label="The things I built" title={<>Selected <em>work</em></>}>
                    From agent pipelines to deployment pipelines. Every project here links to its source.
                </SectionHead>

                <div className="filters" role="group" aria-label="Filter projects by stack layer">
                    {filters.map(({ id, name }) => (
                        <button key={id} type="button" aria-pressed={filter === id} onClick={() => onFilter(id)}>
                            {name}
                            <sup>{allProjects.filter(matches(id)).length}</sup>
                        </button>
                    ))}
                </div>
                <p className="sr-only" role="status">Showing {total} projects</p>

                <div className="features">
                    {shownFeatured.map((project) => (
                        <Feature key={project.id} project={project} index={featured.indexOf(project)} />
                    ))}
                </div>

                {shownOthers.length > 0 && (
                    <>
                        <h3 className="more__title">More from GitHub</h3>
                        <ul className="more">
                            {shownOthers.map((project) => (
                                <Reveal as="li" key={project.id}>
                                    <a href={project.demo || project.github} target="_blank" rel="noreferrer" className="more__row">
                                        <span className="more__name">{project.title}</span>
                                        <span className="more__summary">{project.summary}</span>
                                        <span className="more__stack">{project.stack.join(' · ')}</span>
                                        <span className="more__arrow" aria-hidden="true">↗</span>
                                    </a>
                                </Reveal>
                            ))}
                        </ul>
                    </>
                )}

                <p className="mt-12">
                    <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer" className="link inline-block pt-2 font-mono text-sm">
                        All repositories on GitHub ↗
                    </a>
                </p>
            </div>
        </section>
    );
}
