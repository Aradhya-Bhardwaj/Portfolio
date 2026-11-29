import { useEffect, useRef, useState } from 'react';
import { profile, sections } from '../data/profile';
import { useScrollSpy } from '../hooks/useScrollSpy';
import Mark from './Mark';
import ThemeToggle from './ThemeToggle';

const ids = sections.map((section) => section.id);

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const { active, progress, scrolled } = useScrollSpy(ids);
    const toggleRef = useRef(null);
    const listRef = useRef(null);
    const [pill, setPill] = useState({ left: 0, width: 0 });

    // Slide the highlight under the active desktop link.
    useEffect(() => {
        const place = () => {
            const link = listRef.current?.querySelector(`[data-id="${active}"]`);
            if (link) setPill({ left: link.offsetLeft, width: link.offsetWidth });
        };
        place();
        document.fonts?.ready.then(place);
        window.addEventListener('resize', place);
        return () => window.removeEventListener('resize', place);
    }, [active]);

    // The mobile menu behaves like a dialog: locks scroll, closes on Escape or when the viewport grows.
    useEffect(() => {
        if (!open) return undefined;
        const desktop = window.matchMedia('(min-width: 1024px)');
        const close = () => setOpen(false);
        const onKey = (event) => {
            if (event.key === 'Escape') {
                close();
                toggleRef.current?.focus();
            }
        };
        document.body.style.overflow = 'hidden';
        document.querySelectorAll('main, footer').forEach((node) => node.setAttribute('inert', ''));
        window.addEventListener('keydown', onKey);
        desktop.addEventListener('change', close);
        return () => {
            document.body.style.overflow = '';
            document.querySelectorAll('main, footer').forEach((node) => node.removeAttribute('inert'));
            window.removeEventListener('keydown', onKey);
            desktop.removeEventListener('change', close);
        };
    }, [open]);

    return (
        <header className={`nav ${scrolled || open ? 'nav--solid' : ''} ${open ? 'nav--open' : ''}`}>
            <div className="shell flex h-[var(--nav-h)] items-center justify-between gap-4">
                <a href="#home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
                    <Mark className="h-8 w-8 transition-transform duration-500 group-hover:-translate-y-0.5" />
                    <span className="text-lg font-bold tracking-tight">
                        {profile.firstName}
                        <span className="text-accent">.</span>
                    </span>
                </a>

                <nav aria-label="Primary" className="hidden lg:block">
                    <ul ref={listRef} className="relative flex rounded-full border border-fg/15 bg-surface/70 p-1">
                        <li aria-hidden="true" className="nav__pill" style={{ width: pill.width, transform: `translateX(${pill.left}px)` }} />
                        {sections.map(({ id, label }) => (
                            <li key={id}>
                                <a
                                    href={`#${id}`}
                                    data-id={id}
                                    aria-current={active === id ? 'location' : undefined}
                                    className={`relative z-10 block rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300 ${active === id ? 'text-bg' : 'text-muted hover:text-fg'}`}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-2 sm:gap-3">
                    <ThemeToggle />
                    <a href="#contact" className="btn btn--solid btn--small hidden sm:inline-flex">
                        Say hello
                    </a>
                    <button
                        ref={toggleRef}
                        type="button"
                        className="burger lg:hidden"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        onClick={() => setOpen((value) => !value)}
                    >
                        <span />
                        <span />
                    </button>
                </div>
            </div>

            <div className="nav__progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

            <nav id="mobile-menu" aria-label="Mobile" className="menu lg:hidden" hidden={!open}>
                <ul className="shell">
                    {sections.map(({ id, label }, index) => (
                        <li key={id} style={{ '--i': index }} className="menu__item">
                            <a href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined}>
                                <span>{label}</span>
                                <span className="font-mono text-xs">{String(index + 1).padStart(2, '0')}</span>
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="shell mt-auto flex gap-6 pb-8 font-mono text-sm">
                    <a href={profile.github} target="_blank" rel="noreferrer" className="link">GitHub</a>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link">LinkedIn</a>
                </div>
            </nav>
        </header>
    );
}
