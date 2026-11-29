import { useEffect, useState } from 'react';

/** The section crossing the upper third of the viewport, plus overall scroll progress. */
export function useScrollSpy(ids) {
    const [state, setState] = useState({ active: ids[0], progress: 0, scrolled: false });

    useEffect(() => {
        let frame = 0;
        const measure = () => {
            frame = 0;
            const line = window.innerHeight * 0.35;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            let active = ids[0];
            ids.forEach((id) => {
                const node = document.getElementById(id);
                if (node && node.getBoundingClientRect().top <= line) active = id;
            });
            if (max > 0 && window.scrollY >= max - 2) active = ids[ids.length - 1];
            setState({ active, progress: max > 0 ? window.scrollY / max : 0, scrolled: window.scrollY > 8 });
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(measure);
        };
        measure();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, [ids]);

    return state;
}
