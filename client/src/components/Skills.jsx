import { useState } from 'react';
import {
    SiAmazonwebservices, SiAnsible, SiCplusplus, SiCss3, SiDjango, SiDocker, SiExpress, SiFigma, SiGithubactions,
    SiGrafana, SiHtml5, SiJavascript, SiJenkins, SiKubernetes, SiLaravel, SiMongodb, SiMysql,
    SiNginx, SiNodedotjs, SiPhp, SiPrometheus, SiPython, SiReact, SiSqlite, SiTailwindcss,
    SiTerraform, SiVite,
} from 'react-icons/si';
import { FaProjectDiagram, FaGithub } from 'react-icons/fa';
import { coursework, skillGroups } from '../data/skills';
import { allProjects, archive } from '../data/projects';
import { useMedia } from '../hooks/useMedia';
import StackModel from './StackModel';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

const icons = {
    React: SiReact, JavaScript: SiJavascript, HTML: SiHtml5, CSS: SiCss3, 'Tailwind CSS': SiTailwindcss, Vite: SiVite,
    'Node.js': SiNodedotjs, Express: SiExpress, Django: SiDjango, Laravel: SiLaravel,
    MongoDB: SiMongodb, MySQL: SiMysql, 'SQL.js': SiSqlite,
    Docker: SiDocker, Kubernetes: SiKubernetes, Jenkins: SiJenkins, 'GitHub Actions': SiGithubactions,
    Terraform: SiTerraform, Ansible: SiAnsible, AWS: SiAmazonwebservices, Nginx: SiNginx, Prometheus: SiPrometheus, Grafana: SiGrafana,
    Figma: SiFigma,
    Python: SiPython, 'C++': SiCplusplus, PHP: SiPhp, 'LangGraph.js': FaProjectDiagram,
};

const sources = new Map([...allProjects, ...archive, ...coursework].map((entry) => [entry.id, entry]));

function Evidence({ skill }) {
    const Icon = icons[skill.name];
    return (
        <div className="evidence">
            <div className="evidence__top">
                {Icon && <Icon aria-hidden="true" />}
                <h4>{skill.name}</h4>
            </div>
            <p className="evidence__label">Where I have used it</p>
            {skill.used.length === 0 && <p>{skill.note}</p>}
            <ul key={skill.name}>
                {skill.used.map((id, i) => {
                    const source = sources.get(id);
                    return (
                        <li key={id} style={{ '--i': i }}>
                            <a href={source.github} target="_blank" rel="noreferrer">
                                <span>{source.title}</span>
                                <FaGithub aria-hidden="true" />
                                <span className="sr-only">on GitHub</span>
                            </a>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default function Skills() {
    const [selected, setSelected] = useState(skillGroups[0].skills[0]);
    const wide = useMedia('(min-width: 1024px)');
    const hover = useMedia('(hover: hover) and (pointer: fine)');
    // The model lights the layer that the selected tool belongs to, if it belongs to one.
    const layerOf = (skill) => skillGroups.find((group) => group.skills.some((s) => s.name === skill.name)).name.toLowerCase();
    const selectLayer = (id) => setSelected(skillGroups.find((group) => group.name.toLowerCase() === id).skills[0]);

    return (
        <section id="skills" className="section section--raised" aria-labelledby="skills-title">
            <div className="shell">
                <SectionHead id="skills-title" label="The toolbox" title={<>Tools I <em>work</em> with</>}>
                    Full stack is my major and DevOps my minor. Pick a tool to see where I have used it.
                </SectionHead>

                <div className="skills">
                    <div>
                        {skillGroups.map((group, g) => (
                            <Reveal key={group.name} delay={g * 60} className="skillrow">
                                <div className="skillrow__head">
                                    <h3>
                                        {group.name}
                                        {group.tag && <span className="skillrow__tag">{group.tag}</span>}
                                    </h3>
                                    <p>{group.note}</p>
                                </div>
                                <ul className="skillrow__list">
                                    {group.skills.map((skill) => {
                                        const Icon = icons[skill.name];
                                        return (
                                            <li key={skill.name}>
                                                <button
                                                    type="button"
                                                    className="chip"
                                                    aria-pressed={selected.name === skill.name}
                                                    onClick={() => setSelected(skill)}
                                                    onPointerEnter={hover ? () => setSelected(skill) : undefined}
                                                >
                                                    {Icon && <Icon aria-hidden="true" />}
                                                    {skill.name}
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ul>
                                {!wide && group.skills.some((skill) => skill.name === selected.name) && (
                                    <div className="skillrow__evidence" aria-live="polite">
                                        <Evidence skill={selected} />
                                    </div>
                                )}
                            </Reveal>
                        ))}
                    </div>

                    {wide && (
                        <aside className="skills__aside">
                            <StackModel active={layerOf(selected)} onChoose={selectLayer} />
                            <div aria-live="polite">
                                <Evidence skill={selected} />
                            </div>
                        </aside>
                    )}
                </div>
            </div>
        </section>
    );
}
