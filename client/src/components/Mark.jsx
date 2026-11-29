/** Brand mark: three stacked layers, the top one lit. */
export default function Mark({ className = '' }) {
    return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
            <path d="M32 8 58 21 32 34 6 21Z" className="fill-accent" />
            <path d="M6 33l26 13 26-13M6 44l26 13 26-13" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
        </svg>
    );
}
