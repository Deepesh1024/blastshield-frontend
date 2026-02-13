import useInView from '../hooks/useInView'

const steps = [
    {
        num: '01',
        title: 'Scan entire project',
        desc: 'Senior-SRE style analysis across files and configs.',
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
        title: 'Generate Blast Report',
        desc: 'Consolidated failure map + test-impact list.',
        icon: (
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#ff5c00" strokeWidth="2">
                <rect x="6" y="4" width="24" height="28" rx="3" />
                <path d="M12 12h12M12 18h8M12 24h10" strokeLinecap="round" opacity="0.6" />
                <circle cx="26" cy="26" r="6" fill="#0b0b0b" stroke="#22c55e" />
                <path d="M23.5 26l1.5 1.5 3-3" stroke="#22c55e" strokeLinecap="round" />
            </svg>
        ),
        featured: true,
    },
    {
        num: '03',
        title: 'Apply safe patches',
        desc: 'Per-issue or Fix All; re-scan shows risk drop.',
        icon: (
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="#ff5c00" strokeWidth="2">
                <path d="M8 18l8 8L28 10" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
                <path d="M4 28h28" strokeLinecap="round" opacity="0.3" />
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
