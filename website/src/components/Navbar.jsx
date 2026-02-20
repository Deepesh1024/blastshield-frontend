import { useState } from 'react'

const NAV_LINKS = [
    { label: 'Download', href: 'https://marketplace.visualstudio.com/items?itemName=blastshield.blastshield' },
    { label: 'Demo', href: 'https://youtu.be/jvDNXNoZN6c' },
    { label: 'GitHub', href: 'https://github.com/Deepesh1024/blastshield', badge: 'MIT' },
    { label: 'Docs', href: 'https://github.com/Deepesh1024/blastshield/blob/main/README.md' },
    { label: 'Try It Live', href: '#try' },
]

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <nav className="sticky top-0 z-50 bg-[#0b0b0b]/95 backdrop-blur-md border-b border-border text-text-primary">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2 group">
                    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" className="text-accent">
                        <path d="M16 2L4 8v8c0 7.73 5.12 14.95 12 16 6.88-1.05 12-8.27 12-16V8L16 2z" stroke="currentColor" strokeWidth="2" fill="none" />
                        <path d="M16 8l-6 3.5v5c0 4.42 2.56 8.54 6 9.5 3.44-.96 6-5.08 6-9.5v-5L16 8z" fill="currentColor" opacity="0.25" />
                    </svg>
                    <span className="text-lg font-bold tracking-tight">
                        BLAST<span className="text-accent">SHIELD</span>
                    </span>
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map(link => (
                        <div key={link.label} className="relative">
                            <a
                                href={link.href}
                                target={link.href.startsWith('http') ? '_blank' : undefined}
                                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                            >
                                {link.label}
                            </a>
                            {link.badge && (
                                <span className="absolute -top-3 -right-8 text-[9px] font-mono px-1.5 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30">
                                    {link.badge}
                                </span>
                            )}
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="hidden md:flex items-center gap-4">
                    <a
                        href="https://youtu.be/jvDNXNoZN6c"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-full transition-all hover:shadow-lg hover:shadow-accent/25"
                    >
                        Watch 90-Second Demo
                    </a>
                </div>

                {/* Mobile menu button */}
                <button
                    className="md:hidden p-2 text-text-secondary hover:text-text-primary"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        {menuOpen ? (
                            <path d="M18 6L6 18M6 6l12 12" />
                        ) : (
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div className="md:hidden border-t border-border bg-[#0b0b0b]/98 backdrop-blur-md">
                    <div className="flex flex-col gap-1 px-6 py-4">
                        {NAV_LINKS.map(link => (
                            <a
                                key={link.label}
                                href={link.href}
                                target={link.href.startsWith('http') ? '_blank' : undefined}
                                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                className="py-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
                                onClick={() => setMenuOpen(false)}
                            >
                                {link.label}
                            </a>
                        ))}
                        <a
                            href="https://youtu.be/jvDNXNoZN6c"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 px-6 py-2.5 bg-accent text-white text-sm font-semibold rounded-full text-center"
                            onClick={() => setMenuOpen(false)}
                        >
                            Watch 90-Second Demo
                        </a>
                    </div>
                </div>
            )}
        </nav>
    )
}
