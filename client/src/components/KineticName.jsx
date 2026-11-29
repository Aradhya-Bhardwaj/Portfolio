import { useEffect, useRef } from 'react';
import { useMedia, useReducedMotion } from '../hooks/useMedia';

const REST = 800;
const LIGHT = 220;
const RADIUS = 260;

/**
 * The name as interactive typography: each letter thins out as the pointer approaches.
 * Letters only ever get lighter (and so narrower) than at rest, so lines never overflow.
 */
export default function KineticName({ lines }) {
    const ref = useRef(null);
    const finePointer = useMedia('(pointer: fine)');
    const reduced = useReducedMotion();

    useEffect(() => {
        if (!finePointer || reduced) return undefined;
        const letters = Array.from(ref.current.querySelectorAll('[data-letter]'));
        let frame = 0;
        let pointer = null;

        const paint = () => {
            frame = 0;
            // Read every position first, then write, to avoid layout thrash.
            const weights = letters.map((letter) => {
                if (!pointer) return REST;
                const box = letter.getBoundingClientRect();
                const distance = Math.hypot(pointer.x - (box.left + box.width / 2), pointer.y - (box.top + box.height / 2));
                const pull = Math.max(0, 1 - distance / RADIUS);
                return Math.round(REST - (REST - LIGHT) * pull);
            });
            letters.forEach((letter, i) => letter.style.setProperty('--wght', weights[i]));
            if (pointer) {
                const eyes = ref.current.querySelector('.buddy');
                const box = eyes.getBoundingClientRect();
                const angle = Math.atan2(pointer.y - (box.top + box.height / 2), pointer.x - (box.left + box.width / 2));
                eyes.style.setProperty('--look-x', `${(Math.cos(angle) * 18).toFixed(1)}%`);
                eyes.style.setProperty('--look-y', `${(Math.sin(angle) * 14).toFixed(1)}%`);
            }
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(paint);
        };
        const onMove = (event) => {
            pointer = { x: event.clientX, y: event.clientY };
            schedule();
        };
        const onLeave = () => {
            pointer = null;
            schedule();
        };

        const area = ref.current.closest('section');
        area.addEventListener('pointermove', onMove);
        area.addEventListener('pointerleave', onLeave);
        return () => {
            cancelAnimationFrame(frame);
            area.removeEventListener('pointermove', onMove);
            area.removeEventListener('pointerleave', onLeave);
            letters.forEach((letter) => letter.style.removeProperty('--wght'));
        };
    }, [finePointer, reduced]);

    let index = 0;
    return (
        <h1 ref={ref} className="name" aria-label={lines.join(' ')}>
            {lines.map((line, lineIndex) => (
                <span key={line} className="name__line" aria-hidden="true">
                    {line.split('').map((char, i) => (
                        <span key={`${char}-${i}`} className="name__slot" style={{ '--i': index++ }}>
                            <span data-letter className="name__letter">{char}</span>
                        </span>
                    ))}
                    {lineIndex === lines.length - 1 && <span className="name__dot" style={{ '--i': index++ }}>
                            <span className="buddy" />
                        </span>}
                </span>
            ))}
        </h1>
    );
}
