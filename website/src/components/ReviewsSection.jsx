import useInView from '../hooks/useInView'

const reviews = [
    {
        quote: 'Found a race condition in our checkout flow that always slipped CI. BlastShield caught it in seconds.',
        role: 'Senior Backend Engineer',
        industry: 'Payments infra',
        initials: 'RK',
    },
    {
        quote: 'We ship 40+ PRs a day. The merge guard alone has blocked three incidents this quarter.',
        role: 'Staff SRE',
        industry: 'Fintech',
        initials: 'AP',
    },
    {
        quote: 'The Blast Report is the single artifact I share with leadership before any release.',
        role: 'Engineering Manager',
        industry: 'Healthcare SaaS',
        initials: 'MJ',
    },
]

export default function ReviewsSection() {
    const [ref, inView] = useInView(0.15)

    return (
        <section ref={ref} id="reviews" className="section-pad">
            <div className="max-w-5xl mx-auto">
                <h2
                    className={`text-center text-[32px] md:text-[42px] font-bold tracking-tight transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                >
                    Trusted by <span className="gradient-text">production engineers</span>
                </h2>

                <div className={`mt-[42px] grid md:grid-cols-3 gap-6 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    {reviews.map((r, i) => (
                        <div key={i} className="glass-card glow-border p-6 flex flex-col justify-between">
                            <div>
                                <div className="flex gap-1 mb-4 text-accent text-[14px]">
                                    {'★★★★★'.split('').map((s, j) => <span key={j}>{s}</span>)}
                                </div>
                                <p className="text-[15px] text-text-secondary leading-relaxed italic">
                                    "{r.quote}"
                                </p>
                            </div>
                            <div className="mt-6 flex items-center gap-3 pt-4 border-t border-border">
                                <div className="w-9 h-9 rounded-full bg-accent/15 flex items-center justify-center">
                                    <span className="text-[12px] font-bold text-accent">{r.initials}</span>
                                </div>
                                <div>
                                    <p className="text-[13px] font-semibold text-text-primary">{r.role}</p>
                                    <p className="text-[11px] text-text-muted">{r.industry}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
