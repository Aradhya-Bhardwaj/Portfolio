import { layers, profile } from '../data/profile';
import { allProjects } from '../data/projects';
import { useMedia, useReducedMotion } from '../hooks/useMedia';
import daySmall from '../assets/portrait-day-480.webp';
import dayLarge from '../assets/portrait-day-820.webp';
import nightSmall from '../assets/portrait-night-480.webp';
import nightLarge from '../assets/portrait-night-820.webp';

const countFor = (id) => allProjects.filter((project) => project.layers.includes(id)).length;

// The same photograph, lit twice. CSS shows the one that matches the theme.
const looks = [
    { id: 'day', small: daySmall, large: dayLarge },
    { id: 'night', small: nightSmall, large: nightLarge },
];

/** Sun by day, moon by night; the portrait in front of it; the stack it stands on. */
export default function HeroStage({ onExplore }) {
    const finePointer = useMedia('(pointer: fine)');
    const reduced = useReducedMotion();

    // The sky drifts a little against the pointer, which separates it from the portrait.
    const drift = (event) => {
        if (!finePointer || reduced) return;
        const box = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--px', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
        event.currentTarget.style.setProperty('--py', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
    };
    const settle = (event) => {
        event.currentTarget.style.removeProperty('--px');
        event.currentTarget.style.removeProperty('--py');
    };

    return (
        <div className="stage" onPointerMove={drift} onPointerLeave={settle}>
            <div className="stage__scene">
                <div className="sky" aria-hidden="true">
                    <div className="sky__orbit">
                        <span />
                    </div>
                    <div className="sky__orb" />
                </div>

                <div className="figure" role="img" aria-label={`${profile.firstName} ${profile.lastName} in a navy suit and patterned tie`}>
                    {looks.map((look) => (
                        <img
                            key={look.id}
                            className={`figure__img figure__img--${look.id}`}
                            src={look.large}
                            srcSet={`${look.small} 480w, ${look.large} 820w`}
                            sizes="(min-width: 640px) 380px, 70vw"
                            width="820"
                            height="1550"
                            decoding="async"
                            alt=""
                        />
                    ))}
                </div>

                <a href="#contact" className="status">
                    <span className="status__dot" aria-hidden="true" />
                    Open to work
                </a>

                <p className="stage__note" aria-hidden="true">
                    that’s me
                    <svg viewBox="0 0 60 36">
                        <path d="M4 6c22-4 40 6 48 24M40 26l12 5 3-13" />
                    </svg>
                </p>
            </div>

            <ol className="plinth" aria-label="The stack I work in">
                {layers.map((layer, i) => (
                    <li key={layer.id} style={{ '--i': i }}>
                        <a href="#projects" onClick={() => onExplore(layer.id)}>
                            <span className="plinth__name">{layer.name}</span>
                            <span className="plinth__tools">{layer.tools.join(' · ')}</span>
                            <span className="plinth__count">
                                {countFor(layer.id)}
                                <span className="sr-only"> projects</span> <span aria-hidden="true">↘</span>
                            </span>
                        </a>
                    </li>
                ))}
            </ol>
        </div>
    );
}
