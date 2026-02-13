import { useState } from 'react'
import useInView from '../hooks/useInView'

export default function GitHubMergeGuardSection() {
    const [ref, inView] = useInView(0.15)
    const [fixed, setFixed] = useState(false)
    const [merged, setMerged] = useState(false)

    return (
        <section ref={ref} id="github" className="section-pad">
            <div className="max-w-5xl mx-auto">
                <div className={`text-center mb-[42px] transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight">
                        Block risky merges <span className="gradient-text">automatically</span>
                    </h2>
                    <p className="mt-4 text-[16px] text-text-secondary max-w-xl mx-auto">
                        Run BlastShield in CI: scan PRs, attach an audit report, and block merges when critical risks are present.
                    </p>
                </div>

                {/* PR Mock — centered, golden width */}
                <div className={`max-w-3xl mx-auto transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    <div className="glass-card overflow-hidden">
                        {/* PR Header */}
                        <div className="px-6 py-4 border-b border-border">
                            <div className="flex items-center gap-3">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M6 3v10M14 7v10" stroke="#f5f5f5" strokeWidth="1.5" strokeLinecap="round" />
                                    <circle cx="6" cy="15" r="2" stroke="#f5f5f5" strokeWidth="1.5" />
                                    <circle cx="14" cy="5" r="2" stroke="#f5f5f5" strokeWidth="1.5" />
                                    <path d="M6 13c0-2 2-4 4-4h2" stroke="#f5f5f5" strokeWidth="1.5" />
                                </svg>
                                <div>
                                    <p className="text-[14px] font-semibold">feat: add user preference caching</p>
                                    <p className="text-[12px] text-text-muted font-mono">#247 opened by deepesh-jha · <span className="text-text-secondary">3 files changed</span></p>
                                </div>
                                <div className="ml-auto flex items-center gap-2">
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${merged ? 'bg-purple-500/20 text-purple-400' : fixed ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'}`}>
                                        {merged ? '🟣 Merged' : fixed ? '✅ Open' : '🔴 Open'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Status checks */}
                        <div className={`px-6 py-3 border-b border-border transition-colors duration-500 ${fixed ? 'bg-success/5' : 'bg-danger/5'}`}>
                            <div className="flex items-center gap-3 mb-2">
                                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${fixed ? 'bg-success' : 'bg-danger'}`}>
                                    {fixed ? (
                                        <svg width="12" height="12" fill="none" stroke="white" strokeWidth="2"><path d="M2 6l3 3 5-5" strokeLinecap="round" /></svg>
                                    ) : (
                                        <svg width="12" height="12" fill="none" stroke="white" strokeWidth="2"><path d="M3 3l6 6M9 3l-6 6" strokeLinecap="round" /></svg>
                                    )}
                                </div>
                                <div>
                                    <p className={`text-[13px] font-semibold ${fixed ? 'text-success' : 'text-danger'}`}>
                                        {fixed ? 'All checks passed' : 'Merge blocked — critical risks detected'}
                                    </p>
                                    <p className="text-[12px] text-text-muted">
                                        {fixed ? 'BlastShield Risk Gate — Score: 12% (safe)' : 'BlastShield Risk Gate — Score: 82% (threshold: 30%)'}
                                    </p>
                                </div>
                            </div>
                            {/* extra checks */}
                            <div className="ml-8 space-y-1">
                                <div className="flex items-center gap-2 text-[11px] text-text-muted">
                                    <div className="w-3.5 h-3.5 rounded-full bg-success flex items-center justify-center">
                                        <svg width="8" height="8" fill="none" stroke="white" strokeWidth="2"><path d="M1 4l2 2 4-4" strokeLinecap="round" /></svg>
                                    </div>
                                    CI / Build — passed
                                </div>
                                <div className="flex items-center gap-2 text-[11px] text-text-muted">
                                    <div className="w-3.5 h-3.5 rounded-full bg-success flex items-center justify-center">
                                        <svg width="8" height="8" fill="none" stroke="white" strokeWidth="2"><path d="M1 4l2 2 4-4" strokeLinecap="round" /></svg>
                                    </div>
                                    CI / Tests (41 passed) — passed
                                </div>
                                <div className="flex items-center gap-2 text-[11px] text-text-muted">
                                    <div className={`w-3.5 h-3.5 rounded-full ${fixed ? 'bg-success' : 'bg-danger'} flex items-center justify-center`}>
                                        {fixed ? (
                                            <svg width="8" height="8" fill="none" stroke="white" strokeWidth="2"><path d="M1 4l2 2 4-4" strokeLinecap="round" /></svg>
                                        ) : (
                                            <svg width="8" height="8" fill="none" stroke="white" strokeWidth="2"><path d="M2 2l4 4M6 2l-4 4" strokeLinecap="round" /></svg>
                                        )}
                                    </div>
                                    <span className={fixed ? '' : 'text-danger'}>BlastShield / Risk Gate — {fixed ? 'passed' : 'failed'}</span>
                                </div>
                            </div>
                        </div>

                        {/* Bot Comment Thread */}
                        <div className="px-6 py-4 space-y-4">
                            {/* BlastShield bot comment */}
                            <div className="flex items-start gap-3">
                                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                                    <span className="text-[11px] font-bold text-accent">BS</span>
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-[12px] text-text-muted">
                                        <span className="font-semibold text-text-secondary">blastshield-bot</span>
                                        {' '}commented 2 min ago
                                    </p>
                                    <div className="mt-2 p-3 rounded-lg bg-surface-light border border-border text-[13px]">
                                        {fixed ? (
                                            <div className="space-y-1">
                                                <p className="text-success font-semibold">✅ BlastShield Scan — Passed</p>
                                                <p className="text-text-secondary">Risk score: <span className="font-mono text-success">12%</span> · All 4 issues resolved.</p>
                                                <p className="text-text-muted mt-2">📄 Attached: <span className="font-mono text-accent underline cursor-pointer">blast-report.json</span></p>
                                            </div>
                                        ) : (
                                            <div className="space-y-2">
                                                <p className="text-danger font-semibold">⛔ BlastShield Scan — 4 issues found</p>
                                                <p className="text-text-secondary">Risk score: <span className="font-mono text-danger">82%</span> · 1 critical, 1 high, 1 medium, 1 low.</p>
                                                {/* File annotations */}
                                                <div className="mt-3 space-y-2">
                                                    <div className="flex items-start gap-2 pl-2 border-l-2 border-danger/40">
                                                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-danger text-white shrink-0 mt-0.5">CRITICAL</span>
                                                        <div>
                                                            <p className="text-[12px] text-text-secondary font-mono">src/cache.ts:47</p>
                                                            <p className="text-[11px] text-text-muted">Race condition in shared cache write — concurrent requests may corrupt data</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-start gap-2 pl-2 border-l-2 border-warning/40">
                                                        <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-warning text-white shrink-0 mt-0.5">HIGH</span>
                                                        <div>
                                                            <p className="text-[12px] text-text-secondary font-mono">src/prefs.ts:12</p>
                                                            <p className="text-[11px] text-text-muted">User input passed directly to cache key without sanitization</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <p className="text-text-muted mt-2">📄 Attached: <span className="font-mono text-accent underline cursor-pointer">blast-report.json</span></p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Developer reply (shown after fix) */}
                            {fixed && (
                                <div className="flex items-start gap-3 animate-fade-in-up">
                                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                                        <span className="text-[11px] font-bold text-blue-400">DJ</span>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-[12px] text-text-muted">
                                            <span className="font-semibold text-text-secondary">deepesh-jha</span>
                                            {' '}commented just now
                                        </p>
                                        <div className="mt-2 p-3 rounded-lg bg-surface-light border border-border text-[13px] text-text-secondary">
                                            Applied all patches from BlastShield. Race condition fixed with mutex lock, input sanitization added. Re-scan looks clean 🚀
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Action bar */}
                        <div className="px-6 py-4 border-t border-border flex items-center justify-between">
                            <p className="text-[12px] text-text-muted">
                                {merged ? '🟣 Merged into main by deepesh-jha' : fixed ? '✅ Ready to merge' : '🚫 Merge blocked by BlastShield'}
                            </p>
                            {!fixed && !merged && (
                                <button
                                    onClick={() => setFixed(true)}
                                    className="px-5 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-[13px] font-semibold transition-all"
                                >
                                    Apply Fixes &amp; Re-Check
                                </button>
                            )}
                            {fixed && !merged && (
                                <button
                                    onClick={() => setMerged(true)}
                                    className="px-5 py-2 rounded-lg bg-success hover:bg-green-500 text-white text-[13px] font-semibold transition-all"
                                >
                                    ✓ Merge Pull Request
                                </button>
                            )}
                            {merged && (
                                <span className="px-5 py-2 rounded-lg bg-purple-500/20 text-purple-400 text-[13px] font-semibold">
                                    🎉 Merged
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
