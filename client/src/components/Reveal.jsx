import { useInView } from '../hooks/useInView';

/** Fades and lifts its content in the first time it scrolls into view. */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
    // The huge top margin counts anything already scrolled past, so jumps never leave blank gaps.
    const [ref, inView] = useInView({ once: true, threshold: 0, rootMargin: '100000px 0px -48px 0px' });

    return (
        <Tag
            ref={ref}
            className={`reveal ${inView ? 'reveal--in' : ''} ${className}`}
            style={{ '--d': `${delay}ms` }}
            {...rest}
        >
            {children}
        </Tag>
    );
}
