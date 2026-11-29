import { useTheme } from '../hooks/useTheme';

const rays = [0, 45, 90, 135, 180, 225, 270, 315];

/** A sun that closes into a crescent moon. */
export default function ThemeToggle() {
    const [theme, toggle] = useTheme();
    const next = theme === 'dark' ? 'light' : 'dark';

    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={(event) => toggle(event.currentTarget)}
            aria-label={`Switch to ${next} theme`}
            title={`Switch to ${next} theme`}
        >
            <svg viewBox="0 0 32 32" aria-hidden="true">
                <mask id="moon-bite">
                    <rect width="32" height="32" fill="#fff" />
                    <circle className="theme-toggle__bite" cx="31" cy="4" r="8" fill="#000" />
                </mask>
                <circle className="theme-toggle__orb" cx="16" cy="16" r="6" mask="url(#moon-bite)" />
                <g className="theme-toggle__rays">
                    {rays.map((angle) => (
                        <path key={angle} d="M16 4.5v3" transform={`rotate(${angle} 16 16)`} />
                    ))}
                </g>
            </svg>
        </button>
    );
}
