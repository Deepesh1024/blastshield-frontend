import useInView from '../hooks/useInView'

const problems = [
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#ef4444" strokeWidth="2">
                <circle cx="16" cy="16" r="12" />
                <path d="M16 10v6M12 20h8" strokeLinecap="round" />
            </svg>
        ),
        title: 'Race conditions',
        desc: 'Concurrency fails under scale.',
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#f59e0b" strokeWidth="2">
                <path d="M6 16c0-5.52 4.48-10 10-10s10 4.48 10 10" strokeLinecap="round" />
                <path d="M10 22l2-2M20 22l2-2" strokeLinecap="round" />
                <line x1="12" y1="18" x2="20" y2="18" />
            </svg>
        ),
        title: 'Silent failures',
        desc: 'Errors swallowed, systems degrade.',
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#3b82f6" strokeWidth="2">
                <path d="M8 12l8-6 8 6" />
                <path d="M8 20l8 6 8-6" />
                <circle cx="16" cy="16" r="3" />
            </svg>
        ),
        title: 'Async misuse',
        desc: 'Seemingly correct, unsafe at runtime.',
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#a855f7" strokeWidth="2">
                <rect x="6" y="6" width="20" height="20" rx="4" />
                <path d="M6 16h20M16 6v20" />
                <path d="M11 11l10 10M21 11L11 21" strokeOpacity="0.3" />
            </svg>
        ),
        title: 'State corruption',
        desc: 'Partial writes that never recover.',
    },
]

export default function ProblemSection() {
    const [ref, inView] = useInView(0.15)

    return (
        <section ref={ref} id="problem" className="section-pad">
            <div className="max-w-5xl mx-auto text-center">
                <h2
                    className={`text-[32px] md:text-[42px] font-bold tracking-tight transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                >
                    Blind deployments cause <span className="text-danger">real incidents.</span>
                </h2>
                <p className={`mt-4 text-[16px] text-text-secondary max-w-xl mx-auto transition-all duration-700 delay-100 ${inView ? 'opacity-100' : 'opacity-0'}`}>
                    Most outages start as invisible changes that pass tests but fail under load.
                </p>
            </div>

            <div className={`mt-[42px] max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                {problems.map((p, i) => (
                    <div
                        key={i}
                        className="glass-card glow-border p-6 flex flex-col gap-3"
                    >
                        <div className="w-12 h-12 rounded-xl bg-surface-light flex items-center justify-center">
                            {p.icon}
                        </div>
                        <h3 className="text-[16px] font-semibold text-text-primary">{p.title}</h3>
                        <p className="text-[14px] text-text-secondary leading-relaxed">{p.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
