import Reveal from './Reveal';

export default function SectionHead({ id, label, title, children }) {
    return (
        <Reveal className="head">
            <p className="eyebrow">
                <span className="buddy" aria-hidden="true" />
                {label}
            </p>
            <div className="head__row">
                <h2 id={id} className="head__title">{title}</h2>
                {children && <p className="head__note">{children}</p>}
            </div>
        </Reveal>
    );
}
