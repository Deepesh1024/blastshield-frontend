import useInView from '../hooks/useInView'

const steps = [
    {
        num: '01',
        title: 'Build Execution Graph',
        desc: 'Parse the entire project into a function-level call graph with state mutation and async boundary tracking.',
        icon: (
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#ff5c00" strokeWidth="2">
                <circle cx="15" cy="15" r="10" />
                <path d="M22 22l8 8" strokeLinecap="round" />
                <path d="M12 12h6M12 18h4" strokeLinecap="round" opacity="0.5" />
            </svg>
        ),
    },
    {
        num: '02',
        title: 'Apply Deterministic Failure Rules',
        desc: 'Run structural rules to detect race conditions, async misuse, contract violations, unsafe retries, and state corruption risks.',
        icon: (
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#ff5c00" strokeWidth="2">
                <rect x="6" y="4" width="24" height="28" rx="3" />
                <path d="M12 12h12M12 18h8M12 24h10" strokeLinecap="round" opacity="0.6" />
                <circle cx="26" cy="26" r="6" fill="#0b0b0b" stroke="#22c55e" />
                <path d="M23.5 26l1.5 1.5 3-3" stroke="#22c55e" strokeLinecap="round" />
            </svg>
        ),
    },
    {
        num: '03',
        title: 'Compute Blast Radius & Risk Score',
        desc: 'Quantify impact based on dependency depth, shared state exposure, and test surface.',
        icon: (
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#ff5c00" strokeWidth="2">
                <path d="M18 2a2 2 0 0 1 2 2v4a1 1 0 0 0 1 1h4a2 2 0 0 1 2 2v4a1 1 0 0 0 1 1h4a2 2 0 0 1 2 2v4a1 1 0 0 0 1 1h4" />
                <rect x="3" y="24" width="8" height="8" rx="1" />
                <rect x="25" y="24" width="8" height="8" rx="1" />
                <rect x="14" y="3" width="8" height="8" rx="1" />
            </svg>
        ),
        featured: true,
    },
    {
        num: '04',
        title: 'Forecast Consequences & Draft Fixes',
        desc: 'AI translates structural findings into clear failure scenarios and proposes minimal, safe patches.',
        icon: (
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#ff5c00" strokeWidth="2">
                <path d="M8 18l8 8L28 10" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                <path d="M4 28h28" strokeLinecap="round" opacity="0.3" />
            </svg>
        ),
    },
    {
        num: '05',
        title: 'Enforce Safe Merge',
        desc: 'Block high-risk changes in CI until resolved or acknowledged.',
        icon: (
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#ff5c00" strokeWidth="2">
                <path d="M12 22s8-4 14 0c0-9-5-16-14-16-9 0-14 7-14 16 6-4 14 0 14 0z" />
                <path d="M12 14v4" strokeLinecap="round" />
            </svg>
        ),
    },
]

export default function HowItWorksSection() {
    const [ref, inView] = useInView(0.15)

    return (
        <section ref={ref} id="howitworks" className="section-pad">
            <div className="max-w-5xl mx-auto">
                <h2
                    className={`text-center text-[32px] md:text-[42px] font-bold tracking-tight transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                >
                    How it <span className="gradient-text">works</span>
                </h2>

                <div className={`mt-[42px] flex flex-col md:flex-row items-start justify-center gap-6 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    {steps.map((step, i) => (
                        <div
                            key={i}
                            className={`flex-1 glass-card glow-border p-6 text-center transition-transform duration-300 hover:-translate-y-1 ${step.featured ? 'md:scale-[1.08] md:border-accent/30' : ''}`}
                        >
                            <div className="w-14 h-14 mx-auto rounded-2xl bg-surface-light flex items-center justify-center mb-4">
                                {step.icon}
                            </div>
                            <span className="text-[11px] font-mono text-accent tracking-widest uppercase">{step.num}</span>
                            <h3 className="mt-2 text-[18px] font-semibold text-text-primary">{step.title}</h3>
                            <p className="mt-2 text-[14px] text-text-secondary leading-relaxed">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
