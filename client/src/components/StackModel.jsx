import { layers } from '../data/profile';

/** A small drawing on the top face of each plate. */
function Face({ id }) {
    if (id === 'interface') {
        return (
            <svg viewBox="0 0 200 200">
                <rect x="20" y="20" width="160" height="22" rx="3" />
                <rect x="20" y="52" width="48" height="128" rx="3" />
                <rect x="78" y="52" width="102" height="60" rx="3" className="solid" />
                <rect x="78" y="122" width="46" height="58" rx="3" />
                <rect x="134" y="122" width="46" height="58" rx="3" />
            </svg>
        );
    }
    if (id === 'server') {
        return (
            <svg viewBox="0 0 200 200">
                {[40, 80, 120, 160].map((y, i) => (
                    <g key={y}>
                        <rect x="20" y={y - 10} width="34" height="20" rx="3" className={i === 1 ? 'solid' : ''} />
                        <path d={`M64 ${y}H${150 - i * 14}`} />
                        <circle cx="172" cy={y} r="6" />
                    </g>
                ))}
            </svg>
        );
    }
    if (id === 'data') {
        return (
            <svg viewBox="0 0 200 200">
                {Array.from({ length: 25 }, (_, i) => (
                    <rect
                        key={i}
                        x={22 + (i % 5) * 32}
                        y={22 + Math.floor(i / 5) * 32}
                        width="26"
                        height="26"
                        rx="3"
                        className={[1, 7, 12, 18, 20].includes(i) ? 'solid' : ''}
                    />
                ))}
            </svg>
        );
    }
    return (
        <svg viewBox="0 0 200 200">
            <path d="M35 60H100V140H165" />
            <path d="M100 100H165" />
            {[[35, 60], [100, 60], [100, 100], [165, 100], [100, 140], [165, 140]].map(([x, y], i) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="12" className={i === 5 ? 'solid' : ''} />
            ))}
        </svg>
    );
}

/**
 * The isometric layer model. The chosen layer is lit and the ones above it lift away.
 * It duplicates the skill chips beside it, so it is hidden from assistive technology.
 */
export default function StackModel({ active, onChoose }) {
    const activeIndex = layers.findIndex((layer) => layer.id === active);

    return (
        <div className="model" aria-hidden="true">
            <div className="model__scene">
                {layers.map((layer, i) => (
                    <div
                        key={layer.id}
                        className={`plate ${i === activeIndex ? 'plate--active' : ''} ${i < activeIndex ? 'plate--above' : ''}`}
                        style={{ '--level': layers.length - 1 - i }}
                        onClick={() => onChoose(layer.id)}
                    >
                        <div className="plate__face">
                            <Face id={layer.id} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
