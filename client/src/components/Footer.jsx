import { profile, sections } from '../data/profile';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="shell">
                <div className="footer__top">
                    <p className="footer__line">
                        To be <em>continued…</em>
                    </p>
                    <nav aria-label="Footer">
                        <ul className="footer__links">
                            {sections.map(({ id, label }) => (
                                <li key={id}>
                                    <a href={`#${id}`}>{label}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <ul className="footer__links">
                        <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></li>
                        <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
                        {profile.email && <li><a href={`mailto:${profile.email}`}>Email</a></li>}
                    </ul>
                </div>

                {/* Decorative wordmark, scaled to the full width by the SVG viewBox. */}
                <svg className="footer__word" viewBox="0 0 1000 215" aria-hidden="true">
                    <text x="0" y="168" textLength="1000" lengthAdjust="spacingAndGlyphs">{profile.firstName}</text>
                </svg>

                <div className="footer__bottom">
                    <p>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</p>
                    <a href="#home" className="link inline-block pt-2">Back to top ↑</a>
                </div>
            </div>
        </footer>
    );
}
