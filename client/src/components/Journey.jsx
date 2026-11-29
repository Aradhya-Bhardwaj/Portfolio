import { education, experience, training } from '../data/journey';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

const groups = [
    { name: 'Work', entries: experience },
    { name: 'Education', entries: education },
    { name: 'Training & coursework', entries: training },
].filter((group) => group.entries.length > 0);

export default function Journey() {
    return (
        <section id="experience" className="section" aria-labelledby="experience-title">
            <div className="shell">
                <SectionHead id="experience-title" label="The road so far" title={<>The path <em>so far</em></>}>
                    Study and hands-on training, with the repositories that came out of it.
                </SectionHead>

                {groups.map((group) => (
                    <div key={group.name} className="journey">
                        <h3 className="journey__group">{group.name}</h3>
                        <ol className="journey__list">
                            {group.entries.map((entry, i) => (
                                <Reveal as="li" key={entry.title} delay={i * 80} className="entry">
                                    <div>
                                        <h4>{entry.title}</h4>
                                        {(entry.place || entry.period) && (
                                            <p className="entry__meta">{[entry.place, entry.period].filter(Boolean).join(' · ')}</p>
                                        )}
                                    </div>
                                    <div>
                                        <p>{entry.description}</p>
                                        {entry.link && (
                                            <a href={entry.link} target="_blank" rel="noreferrer" className="link mt-2 inline-block pt-2 font-mono text-xs">
                                                See the repository ↗<span className="sr-only"> for {entry.title}</span>
                                            </a>
                                        )}
                                    </div>
                                </Reveal>
                            ))}
                        </ol>
                    </div>
                ))}
            </div>
        </section>
    );
}
