/**
 * One illustrated world that rearranges itself for each chapter.
 * The same browser window grows into a full stack, gets boxed and shipped, then redesigned.
 * Positions per chapter live in styles/story.css.
 */
import { useEffect, useState } from 'react';
import portraitDay from '../assets/portrait-day-480.webp';
import portraitNight from '../assets/portrait-night-480.webp';

const stars = [[70, 60], [160, 130], [260, 40], [330, 110], [470, 55], [560, 220], [690, 40], [745, 180], [45, 230], [420, 160]];
const pipeline = ['audit', 'build', 'scan', 'deploy'];

export default function StoryScene({ chapter, still = false, label }) {
    // In the shipping chapter the container leaves the ground once the checks have passed.
    const [cleared, setCleared] = useState(false);

    useEffect(() => {
        if (chapter !== 3) {
            setCleared(false);
            return undefined;
        }
        const timer = setTimeout(() => setCleared(true), still ? 0 : 2200);
        return () => clearTimeout(timer);
    }, [chapter, still]);

    return (
        <svg
            className="scene"
            data-ch={chapter}
            data-lift={(chapter === 3 && cleared) || undefined}
            viewBox="0 0 800 600"
            role="img"
            aria-label={label}
        >
            <rect className="scene__sky" width="800" height="600" />

            <g className="stars">
                {stars.map(([x, y], i) => (
                    <circle key={`${x}-${y}`} cx={x} cy={y} r={i % 3 ? 2 : 3} style={{ '--i': i }} />
                ))}
            </g>

            <g className="sun">
                <circle className="sun__glow" r="70" />
                <circle className="sun__disc" r="44" />
            </g>

            <path className="hill hill--far" d="M0 470 C140 400 250 480 390 455 S650 390 800 450 V600 H0Z" />

            <g className="cloud">
                <path d="M558 176h156a38 38 0 0 0 6-75 56 56 0 0 0-103-18 42 42 0 0 0-63 36 29 29 0 0 0 4 57z" />
                <text x="640" y="146">cloud</text>
            </g>

            {/* Everything that gets shipped travels together. */}
            <g className="cargo">
                <g className="crate">
                    <rect x="48" y="305" width="374" height="168" rx="14" />
                </g>

                <g className="wires">
                    <path d="M298 285H362" pathLength="1" />
                    <path d="M470 285C515 285 515 300 560 300" pathLength="1" />
                    {!still && chapter === 2 && (
                        <>
                            <circle className="packet" r="7">
                                <animateMotion dur="1.4s" repeatCount="indefinite" path="M298 285H362" />
                            </circle>
                            <circle className="packet" r="7">
                                <animateMotion dur="1.4s" begin="0.7s" repeatCount="indefinite" path="M560 300C515 300 515 285 470 285" />
                            </circle>
                        </>
                    )}
                </g>

                <g className="win">
                    <rect className="win__frame" width="360" height="250" rx="16" />
                    <path className="win__bar" d="M0 38H360" />
                    <circle cx="22" cy="19" r="5" />
                    <circle cx="40" cy="19" r="5" />
                    <circle cx="58" cy="19" r="5" />
                    <g className="win__ask">
                        <text className="win__mark" x="180" y="178">?</text>
                        <text className="win__code" x="180" y="218">&lt;how&gt;</text>
                    </g>
                    <g className="win__page">
                        <rect className="bit bit--head" x="20" y="56" width="320" height="34" rx="7" style={{ '--i': 0 }} />
                        <rect className="bit bit--art" x="20" y="104" width="150" height="124" rx="10" style={{ '--i': 1 }} />
                        <rect className="bit bit--line" x="188" y="110" width="150" height="13" rx="6" style={{ '--i': 2 }} />
                        <rect className="bit bit--line" x="188" y="135" width="124" height="13" rx="6" style={{ '--i': 3 }} />
                        <rect className="bit bit--line" x="188" y="160" width="140" height="13" rx="6" style={{ '--i': 4 }} />
                        <rect className="bit bit--button" x="188" y="190" width="112" height="38" rx="19" style={{ '--i': 5 }} />
                        <path className="bit bit--peak" d="M34 212l42-52 30 32 20-22 30 42z" style={{ '--i': 6 }} />
                    </g>
                </g>

                <g className="server">
                    <rect className="server__case" x="362" y="190" width="108" height="190" rx="14" />
                    {[214, 254, 294, 334].map((y, i) => (
                        <g key={y}>
                            <rect className="server__slot" x="378" y={y} width="76" height="26" rx="6" />
                            <circle className="server__led" cx="438" cy={y + 13} r="4.5" style={{ '--i': i }} />
                        </g>
                    ))}
                    <text x="416" y="408">server</text>
                </g>

                <g className="base">
                    <path className="base__body" d="M560 258v84c0 12 22 21 50 21s50-9 50-21v-84" />
                    <path className="base__ring" d="M560 286c0 12 22 21 50 21s50-9 50-21M560 314c0 12 22 21 50 21s50-9 50-21" />
                    <ellipse className="base__top" cx="610" cy="258" rx="50" ry="21" />
                    <text x="610" y="408">data</text>
                </g>

                <g className="crate crate--ribs">
                    {[100, 160, 220, 280, 340].map((x) => (
                        <path key={x} d={`M${x} 318v142`} />
                    ))}
                </g>
            </g>

            <g className="design">
                <rect className="design__select" x="173" y="98" width="438" height="312" />
                {[[173, 98], [611, 98], [173, 410], [611, 410]].map(([x, y]) => (
                    <rect key={`${x}-${y}`} className="design__handle" x={x - 8} y={y - 8} width="16" height="16" />
                ))}
                {[0, 1, 2, 3].map((i) => (
                    <circle key={i} className={`swatch swatch--${i}`} cx={320 + i * 54} cy="448" r="19" style={{ '--i': i }} />
                ))}
                <g className="cursor">
                    <path d="M0 0l8 30 7-11 13-2z" />
                    <rect x="24" y="24" width="98" height="30" rx="8" />
                    <text x="73" y="45">Aradhya</text>
                </g>
            </g>

            <g className="hero-shot">
                <image className="hero-shot__day" href={portraitDay} x="283" y="96" width="233" height="440" />
                <image className="hero-shot__night" href={portraitNight} x="283" y="96" width="233" height="440" />
            </g>

            <path className="hill hill--near" d="M0 505 C170 468 300 520 450 500 S690 475 800 505 V600 H0Z" />

            <g className="pipe">
                <path d="M130 548H670" />
                {pipeline.map((stage, i) => (
                    <g key={stage} className="pipe__stage" style={{ '--i': i }}>
                        <circle cx={130 + i * 180} cy="548" r="17" />
                        <path d={`M${122 + i * 180} 548l6 6 11-12`} />
                        <text x={130 + i * 180} y="589">{stage}</text>
                    </g>
                ))}
            </g>

            {/* The narrator: the dot from the end of the name. */}
            <g className="guide">
                <g className="guide__body">
                    <circle className="guide__skin" r="24" />
                    <g className="guide__eyes">
                        <circle cx="-8" cy="-5" r="6.5" />
                        <circle cx="9" cy="-5" r="6.5" />
                        <circle className="guide__pupil" cx="-6.5" cy="-4" r="3" />
                        <circle className="guide__pupil" cx="10.5" cy="-4" r="3" />
                    </g>
                    <path className="guide__smile" d="M-8 8q8 8 17 0" />
                </g>
            </g>
        </svg>
    );
}
