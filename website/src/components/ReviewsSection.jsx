import useInView from '../hooks/useInView'

const reviews = [
    {
        quote: 'In e-commerce, even small checkout bugs are expensive. BlastShield flagged a race condition in our order confirmation flow that our tests never caught.',
        role: 'Senior Backend Engineer',
        industry: 'E-commerce Platform',
        initials: 'AR',
    },
    {
        quote: 'We run high-volume payment processing. It caught an unsafe retry loop that would\'ve caused duplicate transaction attempts under load.',
        role: 'Principal Engineer',
        industry: 'Payments Infrastructure',
        initials: 'DK',
    },
    {
        quote: 'We run microservices at scale. It highlighted a shared cache mutation that would\'ve caused subtle cross-request bugs.',
        role: 'Distributed Systems Engineer',
        industry: 'Cloud Infrastructure',
        initials: 'NP',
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
