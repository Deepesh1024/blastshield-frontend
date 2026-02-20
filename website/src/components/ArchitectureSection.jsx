import useInView from '../hooks/useInView'

const pipeline = [
    { label: 'VS Code Extension', icon: '🧩', sub: 'Local scan, instant diagnostics' },
    { label: 'Deterministic Analysis Engine', icon: '⚙️', sub: 'AST parser, Rule engine' },
    { label: 'Test Impact Harness', icon: '🧪', sub: 'Edge-case stress tests' },
    { label: 'AI Explanation Layer', icon: '🧠', sub: 'Failure forecasting' },
    { label: 'GitHub Risk Gate', icon: '🛡️', sub: 'PR scanning, Merge blocking' },
    { label: 'Risk History Store', icon: '📊', sub: 'Logs failure patterns' },
]

export default function ArchitectureSection() {
    const [ref, inView] = useInView(0.15)

    return (
        <section ref={ref} id="arch" className="section-pad">
            <div className="max-w-5xl mx-auto">
                <div className={`text-center mb-[42px] transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight">
                        Built for <span className="gradient-text">real workflows</span>
                    </h2>
                </div>

                {/* Pipeline diagram */}
                <div className={`flex flex-col md:flex-row items-center justify-center gap-0 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    {pipeline.map((node, i) => (
                        <div key={i} className="flex items-center">
                            <div className="glass-card px-5 py-4 text-center min-w-[130px] hover:border-accent/40 transition-colors">
                                <span className="text-[24px] block mb-1">{node.icon}</span>
                                <p className="text-[13px] font-semibold text-text-primary whitespace-nowrap">{node.label}</p>
                                <p className="text-[11px] text-text-muted mt-0.5">{node.sub}</p>
                            </div>
                            {i < pipeline.length - 1 && (
                                <svg width="32" height="16" viewBox="0 0 32 16" fill="none" className="text-accent mx-1 hidden md:block">
                                    <path d="M0 8h24M20 3l6 5-6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            )}
                            {i < pipeline.length - 1 && (
                                <svg width="16" height="32" viewBox="0 0 16 32" fill="none" className="text-accent my-1 md:hidden">
                                    <path d="M8 0v24M3 20l5 6 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            )}
                        </div>
                    ))}
                </div>

                {/* Determinism note */}
                <p className={`mt-[26px] text-center text-[14px] text-text-muted max-w-xl mx-auto transition-all duration-700 delay-300 ${inView ? 'opacity-100' : 'opacity-0'}`}>
                    Structured rule engine, JSON schema validation, patch safety guardrails — deterministic, explainable, reproducible.
                </p>
            </div>
        </section>
    )
}
