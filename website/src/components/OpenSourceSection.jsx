import useInView from '../hooks/useInView'

const features = [
    { emoji: '📄', text: 'MIT license — inspect everything.' },
    { emoji: '🏠', text: 'Local-first architecture — runs on your machine or CI.' },
    { emoji: '🧩', text: 'Prompt templates & validators included.' },
    { emoji: '🤝', text: 'Contributions welcome — GitHub repo linked.' },
]

export default function OpenSourceSection() {
    const [ref, inView] = useInView(0.15)

    return (
        <section ref={ref} id="opensource" className="section-pad">
            <div className="max-w-5xl mx-auto">
                <h2
                    className={`text-center text-[32px] md:text-[42px] font-bold tracking-tight transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                >
                    Open. Transparent. <span className="gradient-text">Developer-first.</span>
                </h2>

                <div className={`mt-[42px] max-w-3xl mx-auto grid lg:grid-cols-2 gap-8 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    {/* Features list */}
                    <div className="space-y-4">
                        {features.map((f, i) => (
                            <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-surface-light/50 border border-border hover:border-border-light transition-colors">
                                <span className="text-[20px]">{f.emoji}</span>
                                <p className="text-[15px] text-text-secondary">{f.text}</p>
                            </div>
                        ))}
                    </div>

                    {/* GitHub card */}
                    <div className="glass-card p-6 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-2 mb-3">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-text-secondary">
                                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                                </svg>
                                <span className="text-[15px] font-semibold">Deepesh1024 / blastshield</span>
                            </div>
                            <p className="text-[13px] text-text-secondary mb-4">
                                AI-powered deployment safety system. Scan, detect risks, and auto-patch before merge.
                            </p>
                            <div className="flex items-center gap-4 text-[12px] text-text-muted">
                                <span className="flex items-center gap-1">⭐ 2.4k</span>
                                <span className="flex items-center gap-1">🔱 245</span>
                                <span className="flex items-center gap-1">🐍 Python + TypeScript</span>
                            </div>
                        </div>
                        <a
                            href="https://github.com/Deepesh1024/blastshield"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center justify-center px-6 py-2.5 rounded-lg border border-border-light text-[13px] font-semibold text-text-secondary hover:text-text-primary hover:border-accent transition-all"
                        >
                            View Repository →
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}
