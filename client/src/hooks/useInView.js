import { useEffect, useRef, useState } from 'react';

/** Reports whether the element is on screen. With `once`, stays true after the first hit. */
export function useInView({ once = false, threshold = 0.15, rootMargin = '0px' } = {}) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;
        const observer = new IntersectionObserver(
            ([entry]) => {
                setInView(entry.isIntersecting);
                if (entry.isIntersecting && once) observer.disconnect();
            },
            { threshold, rootMargin },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [once, threshold, rootMargin]);

    return [ref, inView];
}
