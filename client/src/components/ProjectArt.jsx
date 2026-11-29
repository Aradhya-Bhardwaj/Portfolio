/**
 * Hand-built, interactive sketches of how each featured project works.
 * They are illustrations, not screenshots, and each one says so.
 */
import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useMedia';

/** Steps through `length` items while on screen, until the visitor takes over. */
function useCycle(length, delay) {
    const [step, setStep] = useState(0);
    const [manual, setManual] = useState(false);
    const [ref, visible] = useInView({ threshold: 0.3 });
    const reduced = useReducedMotion();

    useEffect(() => {
        if (!visible || manual || reduced) return undefined;
        const timer = setInterval(() => setStep((value) => (value + 1) % length), delay);
        return () => clearInterval(timer);
    }, [visible, manual, reduced, length, delay]);

    const choose = (value) => {
        setManual(true);
        setStep(value);
    };

    return { ref, step, choose, setStep, setManual, visible, reduced };
}

const agents = [
    ['Query Generator', 'Turns a company and your constraints into targeted financial search terms.'],
    ['Web Researcher', 'Runs searches in parallel through Tavily for news, filings and earnings.'],
    ['Financial Analyst', 'Weighs moat, financials, growth, risks and ESG into a 17-point report.'],
    ['Investment Committee', 'Combines the findings into a verdict, a confidence rating and a thesis.'],
];

function AgentPipeline() {
    const { ref, step, choose } = useCycle(agents.length, 2600);

    return (
        <div ref={ref} className="art">
            <p className="art__caption">The four-agent pipeline</p>
            <ol className="agents">
                {agents.map(([name], i) => (
                    <li key={name} className={i <= step ? 'is-done' : ''}>
                        <button type="button" aria-pressed={i === step} onClick={() => choose(i)}>
                            <span className="agents__node">{i + 1}</span>
                            {name}
                        </button>
                    </li>
                ))}
            </ol>
            <p key={step} className="art__detail">{agents[step][1]}</p>
            <div className="verdicts" aria-label="Possible verdicts">
                {['Invest', 'Hold', 'Pass'].map((verdict) => (
                    <span key={verdict} className={step === agents.length - 1 ? 'is-ready' : ''}>{verdict}</span>
                ))}
            </div>
        </div>
    );
}

const stages = [
    'Source checkout',
    'npm security audit',
    'Docker image build',
    'Trivy security scan',
    'Push to Docker Hub',
    'Update and deploy manifests',
    'Rollout and health check',
];

function DeployPipeline() {
    // One extra step represents the finished run.
    const [ref, visible] = useInView({ threshold: 0.3 });
    const reduced = useReducedMotion();
    const [step, setStep] = useState(0);
    const done = reduced ? stages.length : step;

    useEffect(() => {
        if (!visible || reduced || step >= stages.length) return undefined;
        const timer = setTimeout(() => setStep((value) => value + 1), 850);
        return () => clearTimeout(timer);
    }, [visible, reduced, step]);

    return (
        <div ref={ref} className="art">
            <p className="art__caption">Stages from the Jenkinsfile, replayed</p>
            <ol className="stages">
                {stages.map((stage, i) => {
                    const state = i < done ? 'done' : i === done ? 'running' : 'waiting';
                    return (
                        <li key={stage} className={`is-${state}`}>
                            <span className="stages__mark" aria-hidden="true">{state === 'done' ? '✓' : ''}</span>
                            <span>{stage}</span>
                            <span className="sr-only">: {state}</span>
                        </li>
                    );
                })}
            </ol>
            <div className="art__row">
                <span>push → K3s on AWS EC2</span>
                {!reduced && (
                    <button type="button" className="art__button" onClick={() => setStep(0)}>
                        Run again
                    </button>
                )}
            </div>
        </div>
    );
}

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const times = ['09:00', '11:00', '14:00', '16:00'];

function Appointments() {
    const [role, setRole] = useState('patient');
    const [booked, setBooked] = useState(() => new Set(['Mon 11:00', 'Wed 09:00', 'Thu 16:00']));
    const [closed, setClosed] = useState(() => new Set(['Fri 14:00', 'Fri 16:00']));

    const flip = (set, key) => {
        const next = new Set(set);
        if (!next.delete(key)) next.add(key);
        return next;
    };

    const press = (key) => {
        if (role === 'patient') setBooked((set) => flip(set, key));
        else setClosed((set) => flip(set, key));
    };

    return (
        <div className="art">
            <div className="art__row">
                <p className="art__caption">One week, two roles</p>
                <div className="toggle" role="group" aria-label="View as">
                    {['patient', 'doctor'].map((name) => (
                        <button key={name} type="button" aria-pressed={role === name} onClick={() => setRole(name)}>
                            {name}
                        </button>
                    ))}
                </div>
            </div>
            <div className="week">
                {days.map((day) => (
                    <div key={day}>
                        <p>{day}</p>
                        {times.map((time) => {
                            const key = `${day} ${time}`;
                            const isBooked = booked.has(key);
                            const isClosed = closed.has(key);
                            const state = isBooked ? 'booked' : isClosed ? 'closed' : 'open';
                            // Patients cannot take closed slots; doctors cannot close booked ones.
                            const locked = role === 'patient' ? isClosed : isBooked;
                            return (
                                <button
                                    key={time}
                                    type="button"
                                    className={`slot slot--${state}`}
                                    disabled={locked}
                                    onClick={() => press(key)}
                                    aria-label={`${key}, ${state}`}
                                >
                                    {time}
                                </button>
                            );
                        })}
                    </div>
                ))}
            </div>
            <p className="art__detail">
                {role === 'patient'
                    ? 'Tap an open slot to book it, or tap your booking to cancel.'
                    : 'Booked slots are filled. Tap a free one to open or close it.'}
            </p>
        </div>
    );
}

const views = {
    School: ['School A', 'School B', 'School C', 'School D', 'School E'],
    Block: ['Block 1', 'Block 2', 'Block 3', 'Block 4', 'Block 5'],
    Age: ['Age 11', 'Age 12', 'Age 13', 'Age 14', 'Age 15'],
};
const classes = [6, 7, 8, 9, 10];

function HeatTable() {
    const names = Object.keys(views);
    const { ref, step, choose } = useCycle(names.length, 3400);
    const view = names[step];

    return (
        <div ref={ref} className="art">
            <div className="art__row">
                <p className="art__caption">Compare by class</p>
                <div className="toggle" role="group" aria-label="Group rows by">
                    {names.map((name, i) => (
                        <button key={name} type="button" aria-pressed={step === i} onClick={() => choose(i)}>
                            {name}
                        </button>
                    ))}
                </div>
            </div>
            <div className="heat" aria-hidden="true">
                <span />
                {classes.map((grade) => (
                    <span key={grade} className="heat__label">Cl {grade}</span>
                ))}
                {views[view].map((row, r) => [
                    <span key={`label-${r}`} className="heat__label">{row}</span>,
                    ...classes.map((grade, c) => {
                        // Deterministic made-up pattern, only to show how hotspots stand out.
                        const level = ((r * 7 + c * c * 3 + step * 5 + r * c) % 11) / 10;
                        return <span key={`${r}-${grade}`} className={`heat__cell ${level >= 0.9 ? 'is-hot' : ''}`} style={{ '--level': level }} />;
                    }),
                ])}
            </div>
            <p className="art__detail">Illustrative pattern only, not real data. Outlined cells mark hotspots.</p>
        </div>
    );
}

export const art = {
    vittaflow: AgentPipeline,
    studyhive: DeployPipeline,
    meditrack: Appointments,
    dropwatch: HeatTable,
};
