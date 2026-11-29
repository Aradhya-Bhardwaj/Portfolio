import { useCallback, useEffect, useRef, useState } from 'react';
import { chapters } from '../data/story';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useMedia';
import StoryScene from './StoryScene';

const COUNT = chapters.length;
const HOLD = 4600; // time each chapter stays up during playback
const SETTLE = 140; // how long a scrolled-to chapter must last before it is shown

/** "A *question*" becomes text with the starred word in the accent serif. */
const rich = (text) => text.split('*').map((part, i) => (i % 2 ? <em key={part}>{part}</em> : part));
const plain = (text) => text.replaceAll('*', '');
const pad = (n) => String(n).padStart(2, '0');

function Words({ chapter, index }) {
    return (
        <>
            <p className="chapter__count">
                Chapter {pad(index + 1)} <span>of {pad(COUNT)}</span>
            </p>
            <h3 className="chapter__title">{rich(chapter.title)}</h3>
            <p className="chapter__text">{chapter.text}</p>
            {chapter.tags.length > 0 && (
                <ul className="chapter__tags">
                    {chapter.tags.map((tag, i) => (
                        <li key={tag} style={{ '--i': i }}>{tag}</li>
                    ))}
                </ul>
            )}
            {chapter.link && (
                <a href={chapter.link.href} target="_blank" rel="noreferrer" className="link chapter__link">
                    {chapter.link.label} ↗
                </a>
            )}
            {chapter.finale && (
                <div className="chapter__actions">
                    <a href="#projects" className="btn btn--solid btn--small">See what I built</a>
                    <a href="#contact" className="btn btn--ghost btn--small">
                        {profile.resume ? 'Contact me' : 'Be part of it'}
                    </a>
                </div>
            )}
        </>
    );
}

export default function Story({ playRequest }) {
    const reduced = useReducedMotion();
    const sectionRef = useRef(null);
    const stageRef = useRef(null);
    const [current, setCurrent] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [step, setStep] = useState(0);

    // The chapter the scroll position points at, shown once it has held still for a moment.
    const pending = useRef({ chapter: 0, timer: 0 });

    // How far the reader must scroll to get from the first chapter to the end of the last.
    const travel = () => sectionRef.current.offsetHeight - stageRef.current.offsetHeight;

    useEffect(() => {
        if (reduced) return undefined;
        let frame = 0;
        const measure = () => {
            frame = 0;
            // how far the stuck stage has moved down inside its section
            const offset = stageRef.current.getBoundingClientRect().top - sectionRef.current.getBoundingClientRect().top;
            const progress = Math.min(1, Math.max(0, offset / Math.max(1, travel())));
            sectionRef.current.style.setProperty('--progress', progress.toFixed(4));
            const next = Math.min(COUNT - 1, Math.floor(progress * COUNT));
            if (next !== pending.current.chapter) {
                clearTimeout(pending.current.timer);
                pending.current = { chapter: next, timer: setTimeout(() => setCurrent(next), SETTLE) };
            }
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(measure);
        };
        measure();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        return () => {
            clearTimeout(pending.current.timer);
            pending.current = { chapter: -1, timer: 0 };
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, [reduced]);

    const go = useCallback((index) => {
        const navHeight = parseFloat(getComputedStyle(stageRef.current).top) || 0;
        const box = sectionRef.current.getBoundingClientRect();
        const start = box.top + window.scrollY - navHeight;
        // While the stage is stuck, scrolling it is invisible: move at once and animate only the scene.
        const stuck = box.top <= navHeight + 1 && box.bottom >= window.innerHeight - 1;
        if (stuck) {
            clearTimeout(pending.current.timer);
            pending.current = { chapter: index, timer: 0 };
            setCurrent(index);
        }
        window.scrollTo({ top: start + travel() * ((index + 0.4) / COUNT), behavior: stuck ? 'instant' : 'smooth' });
    }, []);

    const play = useCallback(() => {
        setStep(0);
        setPlaying(true);
    }, []);

    // The hero's "Watch my story" button.
    useEffect(() => {
        if (!playRequest) return;
        if (reduced) sectionRef.current.scrollIntoView();
        else play();
    }, [playRequest, reduced, play]);

    // Playback scrolls chapter by chapter, and hands control back as soon as the reader acts.
    useEffect(() => {
        if (!playing) return undefined;
        go(step);
        const timer = setTimeout(() => (step < COUNT - 1 ? setStep(step + 1) : setPlaying(false)), HOLD);
        return () => clearTimeout(timer);
    }, [playing, step, go]);

    useEffect(() => {
        if (!playing) return undefined;
        const stop = (event) => {
            if (event.target.closest?.('.player')) return;
            setPlaying(false);
        };
        const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
        events.forEach((name) => window.addEventListener(name, stop, { passive: true }));
        return () => events.forEach((name) => window.removeEventListener(name, stop));
    }, [playing]);

    const jump = (index) => {
        setPlaying(false);
        go(index);
    };

    // Without motion the story is an ordinary illustrated list.
    if (reduced) {
        return (
            <section id="story" ref={sectionRef} className="story story--still section" aria-labelledby="story-title">
                <div className="shell">
                    <h2 id="story-title" className="story__title">My story</h2>
                    <ol className="story__list">
                        {chapters.map((chapter, i) => (
                            <li key={chapter.title} className="story__item">
                                <StoryScene chapter={i} still label={`Illustration: ${plain(chapter.title)}`} />
                                <div>
                                    <Words chapter={chapter} index={i} />
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
        );
    }

    return (
        <section id="story" ref={sectionRef} className="story" style={{ '--chapters': COUNT }} aria-labelledby="story-title">
            <div ref={stageRef} className="story__stage">
                <div className="shell story__layout">
                    <div className="story__side">
                        <div className="story__head">
                            <h2 id="story-title" className="story__title">My story</h2>
                            <a href="#skills" className="link story__skip">Skip ↓</a>
                        </div>
                        <div className="story__chapters">
                            {chapters.map((chapter, i) => (
                                <article
                                    key={chapter.title}
                                    className={`chapter ${i === current ? 'chapter--on' : ''} ${i < current ? 'chapter--past' : ''}`}
                                    // keyboard users who tab into a hidden chapter are taken to it
                                    onFocus={() => i !== current && jump(i)}
                                >
                                    <Words chapter={chapter} index={i} />
                                </article>
                            ))}
                        </div>
                    </div>

                    <div className="story__screen">
                        <StoryScene chapter={current} label={`Animated illustration: ${plain(chapters[current].title)}`} />
                        <div className="player">
                            <button
                                type="button"
                                className="player__play"
                                onClick={() => (playing ? setPlaying(false) : play())}
                                aria-label={playing ? 'Pause the story' : 'Play the story'}
                            >
                                {playing ? '❚❚' : '▶'}
                            </button>
                            <ol className="player__track">
                                {chapters.map((chapter, i) => (
                                    <li key={chapter.title}>
                                        <button
                                            type="button"
                                            onClick={() => jump(i)}
                                            aria-current={i === current ? 'step' : undefined}
                                            aria-label={`Chapter ${i + 1}: ${plain(chapter.title)}`}
                                        >
                                            <span style={{ '--i': i }} />
                                        </button>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
