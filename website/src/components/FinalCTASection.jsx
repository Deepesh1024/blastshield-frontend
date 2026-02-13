import useInView from '../hooks/useInView'

export default function FinalCTASection() {
    const [ref, inView] = useInView(0.15)

    return (
        <>
            {/* CTA Section */}
            <section ref={ref} className="py-[110px] px-6">
                <div className={`max-w-3xl mx-auto text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                    <h2 className="text-[38px] md:text-[52px] lg:text-[62px] font-extrabold tracking-tight leading-[1.08]">
                        Stop guessing. <br className="hidden sm:block" />
                        <span className="gradient-text">Start shipping safely.</span>
                    </h2>
                    <p className="mt-[26px] text-[18px] text-text-secondary max-w-md mx-auto">
                        Full project scans. One report. No blind deployments.
                    </p>
                    <div className="mt-[42px]">
                        <a
                            href="https://marketplace.visualstudio.com/items?itemName=blastshield.blastshield"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-10 h-14 bg-accent hover:bg-accent-hover text-white text-[18px] font-bold rounded-full transition-all hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5 animate-pulse-glow"
                        >
                            Try BlastShield Now
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border px-6 py-8">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-6 text-[13px] text-text-muted">
                        <a href="https://github.com/Deepesh1024/blastshield" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors">GitHub (MIT)</a>
                        <a href="https://marketplace.visualstudio.com/items?itemName=blastshield.blastshield" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors">VS Code Extension</a>
                        <a href="https://github.com/Deepesh1024/blastshield/blob/main/README.md" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors">Docs</a>
                        <a href="mailto:deepesh@blastshield.dev" className="hover:text-text-primary transition-colors">Contact</a>
                    </div>
                    <p className="text-[12px] text-text-muted text-center md:text-right">
                        Validated by engineers working on large-scale systems.
                    </p>
                </div>
                <div className="max-w-5xl mx-auto mt-4 pt-4 border-t border-border/50 text-center">
                    <p className="text-[11px] text-text-muted">
                        © 2025 BlastShield. Open source under MIT License.
                    </p>
                </div>
            </footer>
        </>
    )
}
