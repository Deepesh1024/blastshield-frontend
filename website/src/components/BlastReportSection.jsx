import { useState } from 'react'
import useInView from '../hooks/useInView'
import useAnimatedCounter from '../hooks/useAnimatedCounter'

const issues = [
    { sev: 'CRITICAL', sevColor: 'bg-danger', title: 'Unhandled Promise Rejection', file: 'src/services/payment.ts:47', desc: 'Promise chain missing .catch() — will crash under network failure.' },
    { sev: 'HIGH', sevColor: 'bg-warning', title: 'Race Condition in Auth Flow', file: 'src/store/userSlice.ts:23', desc: 'Concurrent dispatch without lock — will corrupt user session.' },
    { sev: 'MEDIUM', sevColor: 'bg-info', title: 'Missing Input Validation', file: 'src/api/endpoints.ts:112', desc: 'Request body bypasses schema validation on PATCH route.' },
    { sev: 'LOW', sevColor: 'bg-success', title: 'Deprecated API Usage', file: 'src/utils/crypto.ts:8', desc: 'Using crypto.createCipher — replaced by crypto.createCipheriv.' },
]

export default function BlastReportSection() {
    const [ref, inView] = useInView(0.1)
    const [fixedAll, setFixedAll] = useState(false)
    const [fixedIssues, setFixedIssues] = useState(new Set())
    const resolvedCount = fixedAll ? 4 : fixedIssues.size
    const score = useAnimatedCounter(fixedAll ? 12 : (82 - fixedIssues.size * 17), 800)

    const handleFix = (i) => {
        const s = new Set(fixedIssues)
        s.add(i)
        setFixedIssues(s)
        if (s.size === 4) setFixedAll(true)
    }

    const handleFixAll = () => {
        setFixedAll(true)
        setFixedIssues(new Set([0, 1, 2, 3]))
    }

    return (
        <section ref={ref} id="report" className="section-pad-lg">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className={`text-center mb-[42px] transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-accent mb-2 block">Centerpiece</span>
                    <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight">
                        The <span className="gradient-text">Blast Report</span> — your single source of truth
                    </h2>
                    <p className="mt-4 text-[16px] text-text-secondary max-w-lg mx-auto">
                        All risks. All consequences. One downloadable report.
                    </p>
                </div>

                {/* Golden split: 7/5 */}
                <div className={`grid lg:grid-cols-12 gap-8 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    {/* Left: Report mock (col-span-7) */}
                    <div className="lg:col-span-7">
                        <div className="glass-card overflow-hidden">
                            {/* Report header */}
                            <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 rounded-full bg-accent" />
                                    <span className="text-[16px] font-semibold">Blast Report</span>
                                    <span className="text-[12px] font-mono text-text-muted">myapp / main branch</span>
                                </div>
                                <div className="text-right">
                                    <p className="text-[11px] text-text-muted font-mono">Risk Score</p>
                                    <p className={`text-[28px] font-extrabold tabular-nums ${fixedAll ? 'text-success' : score > 50 ? 'text-danger' : score > 25 ? 'text-warning' : 'text-success'}`}>
                                        {score}%
                                    </p>
                                </div>
                            </div>

                            {/* Severity summary bar */}
                            <div className="flex items-center gap-4 px-6 py-3 border-b border-border text-[12px] text-text-muted">
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-danger" /> 1 Critical</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-warning" /> 1 High</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-info" /> 1 Medium</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success" /> 1 Low</span>
                                <span className="ml-auto">{4 - resolvedCount} issues remaining</span>
                            </div>

                            {/* Issue list */}
                            <div className="divide-y divide-border">
                                {issues.map((issue, i) => {
                                    const isFixed = fixedAll || fixedIssues.has(i)
                                    return (
                                        <div key={i} className={`flex items-center justify-between px-6 py-4 transition-opacity duration-300 ${isFixed ? 'opacity-40' : ''}`}>
                                            <div className="flex items-start gap-3 min-w-0">
                                                <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded mt-0.5 shrink-0 ${issue.sevColor} text-white`}>
                                                    {issue.sev}
                                                </span>
                                                <div className="min-w-0">
                                                    <p className="text-[14px] font-medium text-text-primary">{issue.title}</p>
                                                    <p className="text-[12px] font-mono text-text-muted mt-0.5 truncate">
                                                        {issue.file} · {issue.desc}
                                                    </p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => !isFixed && handleFix(i)}
                                                disabled={isFixed}
                                                className={`shrink-0 ml-4 px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all ${isFixed
                                                    ? 'bg-success/10 text-success border border-success/20'
                                                    : 'bg-accent/10 text-accent border border-accent/20 hover:bg-accent hover:text-white'
                                                    }`}
                                            >
                                                {isFixed ? '✓ Fixed' : 'Apply Fix'}
                                            </button>
                                        </div>
                                    )
                                })}
                            </div>

                            {/* Footer */}
                            <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-surface-light/30">
                                <span className="text-[13px] text-text-muted">
                                    {resolvedCount}/4 issues resolved
                                </span>
                                <div className="flex items-center gap-3">
                                    <button className="px-4 py-2 rounded-lg text-[12px] font-medium border border-border text-text-secondary hover:text-text-primary hover:border-border-light transition-all">
                                        📄 Download Report
                                    </button>
                                    {!fixedAll && (
                                        <button
                                            onClick={handleFixAll}
                                            className="px-5 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-[13px] font-semibold transition-all hover:shadow-lg hover:shadow-accent/25"
                                        >
                                            ⚡ Fix All Issues
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Highlights (col-span-5) */}
                    <div className="lg:col-span-5 flex flex-col justify-center gap-6">
                        {[
                            { label: 'Total risk score', value: '82 → 12', sub: 'after patches applied', color: 'text-success' },
                            { label: 'Top failure mode', value: 'Race condition in auth flow', sub: 'concurrent dispatch corrupts session', color: 'text-danger' },
                            { label: 'Likely affected tests', value: 'tests/test_auth.py::test_login', sub: '3 test files need attention', color: 'text-warning' },
                        ].map((item, i) => (
                            <div key={i} className="glass-card p-5">
                                <p className="text-[11px] font-mono uppercase tracking-widest text-text-muted mb-1">{item.label}</p>
                                <p className={`text-[16px] font-semibold ${item.color}`}>{item.value}</p>
                                <p className="text-[13px] text-text-secondary mt-1">{item.sub}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
