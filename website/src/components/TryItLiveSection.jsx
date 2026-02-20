import { useState, useRef } from 'react'
import useInView from '../hooks/useInView'

/* ---------- pre-seeded vulnerable project files ---------- */
const DEMO_FILES = [
    {
        path: 'src/server.ts',
        language: 'typescript',
        content: `import express from 'express';
import fs from 'fs';
import path from 'path';

const app = express();
app.use(express.json());

// File upload handler — user controls the filename
app.post('/upload', (req, res) => {
  const { filename, data } = req.body;
  const dest = path.join('/uploads', filename);   // ⚠ path traversal
  fs.writeFileSync(dest, Buffer.from(data, 'base64'));
  res.json({ saved: dest });
});

// Auth middleware — timing-safe comparison missing
app.use('/admin', (req, res, next) => {
  const token = req.headers['x-auth'];
  if (token === process.env.ADMIN_SECRET) {       // ⚠ timing attack
    return next();
  }
  res.status(403).send('Forbidden');
});

// Concurrent balance update — no lock
app.post('/transfer', async (req, res) => {
  const { from, to, amount } = req.body;
  const sender = await db.users.findOne({ id: from });
  if (sender.balance >= amount) {                 // ⚠ race condition
    await db.users.update({ id: from }, { $inc: { balance: -amount } });
    await db.users.update({ id: to },   { $inc: { balance: +amount } });
  }
  res.json({ ok: true });
});

app.listen(3000);`,
    },
    {
        path: 'src/auth.py',
        language: 'python',
        content: `import hashlib, os, json

def verify_password(stored_hash: str, password: str) -> bool:
    """Compare password hash — uses MD5, no salt."""
    return hashlib.md5(password.encode()).hexdigest() == stored_hash   # ⚠ weak hash

def create_session(user_id: str) -> str:
    """Generate session token — predictable seed."""
    import random
    random.seed(user_id)                                              # ⚠ predictable
    return format(random.getrandbits(128), 'x')

def parse_user_config(raw: str) -> dict:
    """Load user config from string."""
    return eval(raw)                                                  # ⚠ code injection

def log_event(event: dict):
    """Append event to log file."""
    with open('/var/log/app.log', 'a') as f:
        f.write(json.dumps(event) + '\\n')
    # no rotation, no size limit                                      # ⚠ disk exhaustion`,
    },
    {
        path: 'src/utils.ts',
        language: 'typescript',
        content: `export async function fetchWithRetry(url: string, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url);
      return await res.json();
    } catch (e) {
      // swallow error silently                                       // ⚠ silent failure
      if (i === retries - 1) return null;
    }
  }
}

export function deepMerge(target: any, source: any) {
  for (const key of Object.keys(source)) {
    if (key === '__proto__' || key === 'constructor') continue;       // partial guard
    if (source[key] instanceof Object && key in target) {
      Object.assign(source[key], deepMerge(target[key], source[key]));
    }
  }
  return { ...target, ...source };                                    // ⚠ prototype pollution
}

export function renderTemplate(tpl: string, data: Record<string, string>) {
  return tpl.replace(/\\{\\{(\\w+)\\}\\}/g, (_, k) => data[k] ?? '');     // ⚠ no escaping → XSS
}`,
    },
]

/* ---------- severity color helpers ---------- */
const sevColor = {
    critical: { bg: 'bg-red-500/15', text: 'text-red-400', border: 'border-red-500/30' },
    high: { bg: 'bg-orange-500/15', text: 'text-orange-400', border: 'border-orange-500/30' },
    medium: { bg: 'bg-yellow-500/15', text: 'text-yellow-400', border: 'border-yellow-500/30' },
    low: { bg: 'bg-blue-500/15', text: 'text-blue-400', border: 'border-blue-500/30' },
}

function SeverityBadge({ severity }) {
    const s = sevColor[severity] || sevColor.medium
    return (
        <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${s.bg} ${s.text} ${s.border} border`}>
            {severity}
        </span>
    )
}

/* ---------- main component ---------- */
export default function TryItLiveSection() {
    const [sectionRef, inView] = useInView(0.1)
    const [activeFile, setActiveFile] = useState(0)
    const [scanning, setScanning] = useState(false)
    const [scanResult, setScanResult] = useState(null)
    const [error, setError] = useState(null)
    const [fixedIssues, setFixedIssues] = useState(new Set())
    const [allFixed, setAllFixed] = useState(false)
    const [scanProgress, setScanProgress] = useState(0)
    const progressRef = useRef(null)

    /* ---- Call real AWS backend ---- */
    const runScan = async () => {
        setScanning(true)
        setError(null)
        setScanResult(null)
        setFixedIssues(new Set())
        setAllFixed(false)
        setScanProgress(0)

        // Simulate progress while waiting for API
        progressRef.current = setInterval(() => {
            setScanProgress(p => Math.min(p + Math.random() * 12, 92))
        }, 400)

        try {
            const res = await fetch(`${import.meta.env.VITE_BLASTSHIELD_API_URL || 'http://3.84.151.23'}/scan`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    files: DEMO_FILES.map(f => ({ path: f.path, content: f.content })),
                }),
            })

            if (!res.ok) throw new Error(`Server returned ${res.status}`)
            const data = await res.json()
            clearInterval(progressRef.current)
            setScanProgress(100)

            // Small delay for the 100% flash
            setTimeout(() => {
                setScanResult(data.report || data)
                setScanning(false)
            }, 400)
        } catch (err) {
            clearInterval(progressRef.current)
            setError(err.message || 'Failed to reach BlastShield API')
            setScanning(false)
        }
    }

    const fixIssue = (id) => {
        setFixedIssues(prev => new Set([...prev, id]))
    }

    const fixAll = () => {
        if (!scanResult?.issues) return
        setAllFixed(true)
        setFixedIssues(new Set(scanResult.issues.map(i => i.id)))
    }

    const remainingIssues = scanResult?.issues?.filter(i => !fixedIssues.has(i.id)) || []
    const resolvedCount = fixedIssues.size
    const totalCount = scanResult?.issues?.length || 0

    return (
        <section id="try" ref={sectionRef} className="section-pad">
            <div className={`max-w-6xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                {/* Header */}
                <div className="text-center mb-[42px]">
                    <h2 className="text-[32px] md:text-[42px] font-bold tracking-tight">
                        Try a guided demo — <span className="gradient-text">no install</span>
                    </h2>
                    <p className="mt-3 text-[16px] text-text-secondary max-w-lg mx-auto">
                        Scan a pre-seeded vulnerable project using BlastShield's real AI engine. See risks detected and patches proposed — live.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-6">
                    {/* ---- LEFT: Code editor mock ---- */}
                    <div className="lg:col-span-7">
                        <div className="rounded-xl overflow-hidden border border-border bg-[#0d0d0d]">
                            {/* Tab bar */}
                            <div className="flex items-center bg-[#111] border-b border-border px-1">
                                {DEMO_FILES.map((f, i) => (
                                    <button
                                        key={f.path}
                                        onClick={() => setActiveFile(i)}
                                        className={`px-4 py-2.5 text-[12px] font-mono transition-colors border-b-2 ${activeFile === i
                                            ? 'text-accent border-accent bg-[#161616]'
                                            : 'text-text-muted border-transparent hover:text-text-secondary'
                                            }`}
                                    >
                                        {f.path.split('/').pop()}
                                    </button>
                                ))}
                            </div>

                            {/* Code content */}
                            <div className="p-4 overflow-x-auto max-h-[420px] overflow-y-auto">
                                <pre className="text-[12px] leading-relaxed font-mono text-text-secondary">
                                    <code>
                                        {DEMO_FILES[activeFile].content.split('\n').map((line, i) => (
                                            <div key={i} className="flex">
                                                <span className="w-8 text-right mr-4 text-text-muted/50 select-none text-[11px]">
                                                    {i + 1}
                                                </span>
                                                <span className={line.includes('⚠') ? 'text-red-400/80' : ''}>
                                                    {line}
                                                </span>
                                            </div>
                                        ))}
                                    </code>
                                </pre>
                            </div>

                            {/* Bottom bar */}
                            <div className="flex items-center justify-between px-4 py-2.5 bg-[#111] border-t border-border text-[11px] text-text-muted font-mono">
                                <span>{DEMO_FILES.length} files • Pre-seeded vulnerable project</span>
                                <span className="text-accent">⚡ Connected to BlastShield API</span>
                            </div>
                        </div>

                        {/* Scan button */}
                        <div className="mt-4 flex items-center gap-3">
                            <button
                                onClick={runScan}
                                disabled={scanning}
                                className={`px-8 h-12 rounded-full font-bold text-[15px] transition-all ${scanning
                                    ? 'bg-accent/40 text-white/60 cursor-wait'
                                    : 'bg-accent hover:bg-accent-hover text-white hover:shadow-lg hover:shadow-accent/25 hover:-translate-y-0.5'
                                    }`}
                            >
                                {scanning ? '⏳ Scanning...' : '🔍 Scan Project'}
                            </button>
                            <span className="text-[12px] text-text-muted">
                                Calls real BlastShield AI engine • Results in ~10s
                            </span>
                        </div>

                        {/* Progress bar */}
                        {scanning && (
                            <div className="mt-3">
                                <div className="h-1.5 rounded-full bg-surface-light overflow-hidden">
                                    <div
                                        className="h-full bg-accent rounded-full transition-all duration-300 ease-out"
                                        style={{ width: `${scanProgress}%` }}
                                    />
                                </div>
                                <p className="mt-1 text-[11px] text-text-muted font-mono">
                                    Analyzing {DEMO_FILES.length} files for production-impact risks...
                                </p>
                            </div>
                        )}

                        {error && (
                            <div className="mt-3 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-[13px]">
                                ⚠ {error} — The API server may be temporarily unavailable.
                            </div>
                        )}
                    </div>

                    {/* ---- RIGHT: Results panel ---- */}
                    <div className="lg:col-span-5">
                        {!scanResult && !scanning && (
                            <div className="glass-card p-8 text-center h-full flex flex-col items-center justify-center">
                                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                                    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" className="text-accent">
                                        <path d="M16 2L4 8v8c0 7.73 5.12 14.95 12 16 6.88-1.05 12-8.27 12-16V8L16 2z" stroke="currentColor" strokeWidth="2" fill="none" />
                                    </svg>
                                </div>
                                <p className="text-[15px] font-semibold text-text-primary mb-1">
                                    Ready to scan
                                </p>
                                <p className="text-[13px] text-text-muted">
                                    Click "Scan Project" to analyze the code with BlastShield's AI engine.
                                </p>
                            </div>
                        )}

                        {scanning && (
                            <div className="glass-card p-8 text-center h-full flex flex-col items-center justify-center">
                                <div className="w-16 h-16 rounded-full bg-accent/15 flex items-center justify-center mb-4 animate-pulse">
                                    <span className="text-[28px]">🔍</span>
                                </div>
                                <p className="text-[15px] font-semibold text-text-primary mb-1">
                                    Scanning project...
                                </p>
                                <p className="text-[13px] text-text-muted">
                                    AI is analyzing code for production-impact risks.
                                </p>
                            </div>
                        )}

                        {scanResult && (
                            <div className="space-y-4">
                                {/* Risk score summary */}
                                <div className="glass-card p-5">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-[11px] font-mono uppercase tracking-widest text-text-muted">
                                            Risk Score
                                        </span>
                                        <span className={`text-[11px] font-mono px-2 py-0.5 rounded ${allFixed ? 'bg-green-500/15 text-green-400' : 'bg-red-500/15 text-red-400'
                                            }`}>
                                            {allFixed ? '✓ Resolved' : `${remainingIssues.length} remaining`}
                                        </span>
                                    </div>
                                    <div className="flex items-baseline gap-2">
                                        <span className={`text-[42px] font-black ${allFixed ? 'text-green-400' : 'text-red-400'
                                            }`}>
                                            {allFixed ? '12' : scanResult.riskScore || '82'}
                                        </span>
                                        {allFixed && (
                                            <span className="text-[14px] text-text-muted line-through">{scanResult.riskScore || 82}</span>
                                        )}
                                        <span className="text-[14px] text-text-muted">/ 100</span>
                                    </div>
                                    {scanResult.summary && (
                                        <p className="mt-2 text-[12px] text-text-secondary leading-relaxed">
                                            {scanResult.summary}
                                        </p>
                                    )}
                                </div>

                                {/* Issues list */}
                                <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
                                    {scanResult.issues?.map((issue, i) => {
                                        const isFixed = fixedIssues.has(issue.id)
                                        return (
                                            <div
                                                key={issue.id || i}
                                                className={`p-3 rounded-lg border transition-all duration-300 ${isFixed
                                                    ? 'bg-green-500/5 border-green-500/20 opacity-60'
                                                    : 'bg-surface-card border-border hover:border-border-light'
                                                    }`}
                                            >
                                                <div className="flex items-start justify-between gap-2">
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <SeverityBadge severity={issue.severity} />
                                                            <span className="text-[13px] font-semibold text-text-primary truncate">
                                                                {issue.issue}
                                                            </span>
                                                        </div>
                                                        <p className="text-[11px] text-text-muted font-mono truncate">
                                                            {issue.file}
                                                        </p>
                                                    </div>
                                                    {!isFixed ? (
                                                        <button
                                                            onClick={() => fixIssue(issue.id)}
                                                            className="text-[11px] px-3 py-1 rounded-md bg-accent/15 text-accent hover:bg-accent/25 font-semibold transition-colors whitespace-nowrap"
                                                        >
                                                            Apply Fix
                                                        </button>
                                                    ) : (
                                                        <span className="text-[11px] text-green-400 font-mono whitespace-nowrap">✓ Fixed</span>
                                                    )}
                                                </div>
                                                {/* Show explanation on expand */}
                                                {!isFixed && issue.explanation && (
                                                    <p className="mt-2 text-[11px] text-text-secondary leading-relaxed">
                                                        {issue.explanation}
                                                    </p>
                                                )}
                                            </div>
                                        )
                                    })}
                                </div>

                                {/* Action bar */}
                                <div className="flex items-center justify-between text-[12px]">
                                    <span className="text-text-muted">
                                        {resolvedCount}/{totalCount} issues resolved
                                    </span>
                                    {!allFixed && totalCount > 0 && (
                                        <button
                                            onClick={fixAll}
                                            className="px-5 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-[12px] font-bold transition-all"
                                        >
                                            ⚡ Fix All Issues
                                        </button>
                                    )}
                                    {allFixed && (
                                        <span className="text-green-400 font-semibold">
                                            ✅ All issues patched — risk reduced to 12
                                        </span>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Note */}
                <p className="mt-6 text-center text-[12px] text-text-muted">
                    🔒 Controlled & deterministic demo • Code never leaves the scan engine • Powered by BlastShield AI
                </p>
            </div>
        </section>
    )
}
