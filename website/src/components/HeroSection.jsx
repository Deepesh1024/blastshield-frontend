import { useState } from 'react'
import useInView from '../hooks/useInView'
import useAnimatedCounter from '../hooks/useAnimatedCounter'

export default function HeroSection() {
    const [ref, inView] = useInView(0.15)
    const [fixAll, setFixAll] = useState(false)
    const score = useAnimatedCounter(fixAll ? 12 : 82, 1200)

    return (
        <section
            ref={ref}
            id="hero"
            className="relative min-h-[90vh] flex items-center overflow-hidden grid-bg"
        >
            {/* Subtle radial glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center gap-[42px] px-6 py-[68px]">
                {/* ── Left 61.8% ── */}
                <div
                    className={`lg:basis-[61.8%] flex-shrink-0 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                >
                    <h1 className="text-[42px] md:text-[56px] lg:text-[68px] font-extrabold leading-[1.08] tracking-tight text-text-primary">
                        Know exactly what your code will do
                        <span className="text-accent"> — before it reaches production.</span>
                    </h1>

                    <p className="mt-[26px] text-[18px] md:text-[20px] text-text-secondary leading-relaxed max-w-[540px]">
                        Build freely. Deploy with full visibility.
                    </p>

                    {/* Micro-lines */}
                    <div className="mt-[26px] flex flex-col gap-2">
                        <p className="text-[13px] text-text-muted font-mono uppercase tracking-wider">
                            Developer: <span className="text-text-secondary">"Don't let me find out in production."</span>
                        </p>
                        <p className="text-[13px] text-text-muted font-mono uppercase tracking-wider">
                            SRE: <span className="text-text-secondary">"Prevention is cheaper than recovery."</span>
                        </p>
                    </div>

                    {/* CTAs */}
                    <div className="mt-[42px] flex flex-wrap items-center gap-4">
                        <a
                            href="#try"
                            className="inline-flex items-center px-8 h-12 bg-accent hover:bg-accent-hover text-white font-semibold rounded-full transition-all hover:shadow-lg hover:shadow-accent/25 text-[16px]"
                        >
                            Try It Live
                        </a>
                        <a
                            href="https://youtu.be/jvDNXNoZN6c"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-6 h-12 border border-border-light text-text-secondary hover:text-text-primary hover:border-text-muted rounded-full transition-all text-[16px]"
                        >
                            ▶ Watch 90-Second Demo
                        </a>
                    </div>

                    <p className="mt-[16px] text-[13px] text-text-muted">
                        🔓 Open Source • MIT Licensed
                    </p>
                </div>

                {/* ── Right 38.2% — Risk Mock ── */}
                <div
                    className={`lg:basis-[38.2%] w-full transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                >
                    <div className="glass-card p-6 animate-pulse-glow">
                        {/* Risk Score */}
                        <div className="text-center mb-6">
                            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-text-muted mb-2">Risk Score</p>
                            <div className="flex items-center justify-center gap-4">
                                <div className="text-center">
                                    <span className={`text-[52px] font-extrabold tabular-nums transition-colors duration-500 ${fixAll ? 'text-text-muted line-through' : 'text-danger'}`}>
                                        82%
                                    </span>
                                    <p className="text-[11px] text-text-muted mt-1">Before</p>
                                </div>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-text-muted">
                                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                                <div className="text-center">
                                    <span className={`text-[52px] font-extrabold tabular-nums transition-colors duration-500 ${fixAll ? 'text-success' : 'text-text-muted'}`}>
                                        {score}%
                                    </span>
                                    <p className="text-[11px] text-text-muted mt-1">After</p>
                                </div>
                            </div>
                            {/* Progress bar */}
                            <div className="mt-4 h-1.5 bg-surface-light rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all duration-1000 ${fixAll ? 'bg-success w-[88%]' : 'bg-danger w-[18%]'}`}
                                />
                            </div>
                        </div>

                        {/* Issue list (trimmed) */}
                        <div className="space-y-3">
                            {[
                                { sev: 'CRITICAL', color: 'bg-danger', label: 'Unhandled Promise Rejection' },
                                { sev: 'HIGH', color: 'bg-warning', label: 'Race Condition in State' },
                                { sev: 'MEDIUM', color: 'bg-info', label: 'Missing Input Validation' },
                            ].map((issue, i) => (
                                <div key={i} className={`flex items-center justify-between py-2 px-3 rounded-lg bg-surface-light/60 border border-border ${fixAll ? 'opacity-40' : ''} transition-opacity duration-500`}>
                                    <div className="flex items-center gap-2">
                                        <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${issue.color} text-white`}>
                                            {issue.sev}
                                        </span>
                                        <span className="text-[13px] text-text-secondary">{issue.label}</span>
                                    </div>
                                    <span className={`text-[11px] font-mono ${fixAll ? 'text-success' : 'text-accent'}`}>
                                        {fixAll ? '✓ Fixed' : 'Fix'}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Fix All button */}
                        <button
                            onClick={() => setFixAll(!fixAll)}
                            className={`mt-4 w-full py-2.5 rounded-lg text-sm font-semibold transition-all ${fixAll
                                ? 'bg-success/15 text-success border border-success/30'
                                : 'bg-accent hover:bg-accent-hover text-white'
                                }`}
                        >
                            {fixAll ? '✓ All Issues Resolved' : '⚡ Fix All Issues'}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
