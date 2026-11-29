import { useState } from 'react';
import { FaEnvelope, FaFileAlt, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { profile } from '../data/profile';
import Reveal from './Reveal';

const API_BASE = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000' : '');
const empty = { name: '', email: '', message: '' };

const channels = [
    profile.resume && { label: 'Résumé', value: 'PDF', href: profile.resume, Icon: FaFileAlt },
    profile.email && { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: FaEnvelope },
    { label: 'LinkedIn', value: 'in/aradhya-bhardwaj', href: profile.linkedin, Icon: FaLinkedinIn },
    { label: 'GitHub', value: '@Aradhya-Bhardwaj', href: profile.github, Icon: FaGithub },
].filter(Boolean);

export default function Contact() {
    const [form, setForm] = useState(empty);
    const [status, setStatus] = useState('idle');

    const change = (event) => {
        const { name, value } = event.target;
        event.target.setCustomValidity('');
        setForm((current) => ({ ...current, [name]: value }));
        if (status !== 'sending') setStatus('idle');
    };

    const submit = async (event) => {
        event.preventDefault();
        const element = event.currentTarget;
        const data = Object.fromEntries(Object.entries(form).map(([key, value]) => [key, value.trim()]));

        // `required` lets whitespace through, so check the trimmed values too.
        const blank = Object.keys(data).find((key) => !data[key]);
        if (blank) {
            element.elements[blank].setCustomValidity('Please fill in this field.');
            element.reportValidity();
            return;
        }

        setStatus('sending');
        try {
            const response = await fetch(`${API_BASE}/api/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
                signal: AbortSignal.timeout(12000),
            });
            const body = await response.json();
            if (!response.ok || !body.success) throw new Error(body.message || body.error || 'Request failed');
            setForm(empty);
            setStatus('sent');
        } catch (error) {
            console.warn('Contact form:', error.message);
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="section section--contact" aria-labelledby="contact-title">
            <div className="shell contact">
                <Reveal className="contact__intro">
                    <p className="eyebrow">
                        <span className="buddy buddy--contact" aria-hidden="true" />
                        The next chapter
                    </p>
                    <h2 id="contact-title" className="contact__title">
                        Be my next <em>chapter.</em>
                    </h2>
                    <p className="contact__lede">
                        I’m looking for a full-stack developer role. If you’re hiring, or have a question about my work, send a note.
                    </p>

                    <ul className="channels">
                        {channels.map(({ label, value, href, Icon }) => (
                            <li key={label}>
                                <a href={href} {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noreferrer' })}>
                                    <Icon aria-hidden="true" />
                                    <span className="channels__label">{label}</span>
                                    <span className="channels__value">{value}</span>
                                    <span aria-hidden="true">↗</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </Reveal>

                <Reveal delay={120}>
                    <form onSubmit={submit} className="form" aria-busy={status === 'sending'}>
                        <label>
                            <span>Your name</span>
                            <input name="name" type="text" autoComplete="name" required maxLength={100} value={form.name} onChange={change} />
                        </label>
                        <label>
                            <span>Your email</span>
                            <input name="email" type="email" autoComplete="email" required maxLength={200} value={form.email} onChange={change} />
                        </label>
                        <label>
                            <span>Message</span>
                            <textarea name="message" rows={5} required maxLength={4000} value={form.message} onChange={change} />
                        </label>

                        <button type="submit" className="btn btn--screen w-full" disabled={status === 'sending'}>
                            {status === 'sending' ? 'Sending…' : 'Send message'}
                            {status !== 'sending' && <span aria-hidden="true">→</span>}
                        </button>

                        <p className={`form__status form__status--${status}`} role="status">
                            {status === 'sent' && 'Thanks, your message has been sent.'}
                            {status === 'error' && (
                                <>
                                    The message could not be sent just now. Your text is still here, so try again, or reach me on{' '}
                                    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link">LinkedIn</a>.
                                </>
                            )}
                        </p>
                    </form>
                </Reveal>
            </div>
        </section>
    );
}
