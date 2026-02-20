import { useState, useEffect, useRef, useCallback } from 'react'

/* ─────────────── CONFIG ─────────────── */

const BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001'

const BLASTIE = {
    name: 'Blastie',
    role: 'Your Deployment Bestie',
    img: '/blastie-avatar.png',
    side: 'right',
    endpoint: '/api/chat/blastie',
    color: '#ff5c00',        // accent orange
    greeting: "Hey! I'm Blastie — your deployment bestie 🛡️ Ask me anything about safe deployments, CI/CD, or how BlastShield works!",
}

/* welcome lines that auto-cycle above the avatar on page load */
const WELCOME_LINES = [
    "Hey! I'm Blastie — your deployment bestie. Try our live demo! 👇",
    "I make sure nothing breaks in production. Click me to chat! 💬",
    "Scroll down to see how we block risky PRs automatically 🛡️",
    "Fun fact — our scanner found 10 bugs in this demo code 🔍",
    "Scroll to 'Try It Live' and scan some vulnerable code!",
]

/* contextual one-liners triggered by section visibility */
const SECTION_LINES = {
    hero: "This is what we built. An AI that thinks like an SRE.",
    problem: "Seen all of these in prod. Not fun. 😬",
    howitworks: "Three steps. That's it. Scan → Report → Patch.",
    report: "This report saved us from a 2 AM page once.",
    github: "This is my favorite part. Auto-blocked PRs. 🚫",
    opensource: "Fully open source. Read every line of the engine.",
    reviews: "Real feedback from engineers who use it daily.",
    try: "Go on, click Scan — I dare you 😏",
    arch: "VS Code → FastAPI → AI → Patches. Clean pipeline.",
}

/* ─────────────── SPEECH BUBBLE ─────────────── */

function SpeechBubble({ text, visible }) {
    if (!visible || !text) return null

    return (
        <div
            className="absolute bottom-full mb-3 right-0 z-50
        animate-fade-in-up pointer-events-none max-w-[220px]"
        >
            <div className="relative bg-[#1a1a1a]/95 backdrop-blur-md border border-border rounded-xl px-3 py-2.5 shadow-xl">
                <p className="text-[15px] text-text-secondary leading-snug">{text}</p>
                {/* tail */}
                <div className="absolute -bottom-1.5 right-5
          w-3 h-3 bg-[#1a1a1a]/95 border-b border-r border-border rotate-45"
                />
            </div>
        </div>
    )
}

/* ─────────────── CHAT WINDOW ─────────────── */

function ChatWindow({ onClose }) {
    const [messages, setMessages] = useState([
        { role: 'assistant', text: BLASTIE.greeting },
    ])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const scrollRef = useRef(null)
    const inputRef = useRef(null)
    const sessionId = useRef(`web-${Date.now()}`).current

    useEffect(() => {
        inputRef.current?.focus()
    }, [])

    useEffect(() => {
        scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight)
    }, [messages])

    const send = async () => {
        const msg = input.trim()
        if (!msg || loading) return

        setMessages(prev => [...prev, { role: 'user', text: msg }])
        setInput('')
        setLoading(true)

        try {
            const res = await fetch(`${BACKEND_URL}${BLASTIE.endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: msg, session_id: sessionId }),
            })
            const data = await res.json()
            setMessages(prev => [...prev, { role: 'assistant', text: data.response || data.error || 'No response.' }])
        } catch {
            setMessages(prev => [...prev, { role: 'assistant', text: '⚠ Could not reach the chat server. Make sure the backend is running on port 5001.' }])
        } finally {
            setLoading(false)
        }
    }

    return (
        <div
            className="fixed bottom-[200px] right-5 z-[60]
        w-[320px] max-h-[420px] flex flex-col
        bg-[#111]/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl
        animate-fade-in-up overflow-hidden"
        >
            {/* header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border"
                style={{ borderTopColor: BLASTIE.color }}>
                <div className="flex items-center gap-2.5">
                    <img src={BLASTIE.img} alt={BLASTIE.name} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                        <p className="text-[13px] font-semibold text-text-primary">{BLASTIE.name}</p>
                        <p className="text-[10px] text-text-muted">{BLASTIE.role}</p>
                    </div>
                </div>
                <button onClick={onClose} className="text-text-muted hover:text-text-primary transition-colors p-1">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4l8 8M12 4l-8 8" />
                    </svg>
                </button>
            </div>

            {/* messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3 min-h-[200px] max-h-[280px]">
                {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] px-3 py-2 rounded-xl text-[12px] leading-relaxed ${m.role === 'user'
                            ? 'bg-accent/20 text-text-primary rounded-br-sm'
                            : 'bg-surface-light border border-border text-text-secondary rounded-bl-sm'
                            }`}>
                            {m.text}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-surface-light border border-border px-3 py-2 rounded-xl rounded-bl-sm">
                            <span className="text-[12px] text-text-muted animate-pulse">typing...</span>
                        </div>
                    </div>
                )}
            </div>

            {/* input */}
            <div className="border-t border-border px-3 py-2.5 flex items-center gap-2">
                <input
                    ref={inputRef}
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && send()}
                    placeholder="Ask Blastie..."
                    className="flex-1 bg-transparent text-[12px] text-text-primary placeholder:text-text-muted outline-none"
                />
                <button
                    onClick={send}
                    disabled={loading || !input.trim()}
                    className="px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all disabled:opacity-30"
                    style={{ backgroundColor: BLASTIE.color, color: '#fff' }}
                >
                    Send
                </button>
            </div>
        </div>
    )
}

/* ─────────────── MAIN OVERLAY ─────────────── */

export default function AvatarOverlay() {
    const [bubble, setBubble] = useState('')
    const [chatOpen, setChatOpen] = useState(false)
    const [bubbleVisible, setBubbleVisible] = useState(true)
    const welcomeIdx = useRef(0)
    const sectionTriggered = useRef(new Set())

    /* ── welcome cycle ── */
    useEffect(() => {
        // show first line immediately
        setBubble(WELCOME_LINES[0])

        const interval = setInterval(() => {
            welcomeIdx.current = (welcomeIdx.current + 1) % WELCOME_LINES.length
            setBubble(WELCOME_LINES[welcomeIdx.current])
        }, 8000)

        // after 30s, stop welcome cycle and let section triggers take over
        const timeout = setTimeout(() => {
            clearInterval(interval)
            setBubbleVisible(false)
        }, 30000)

        return () => { clearInterval(interval); clearTimeout(timeout) }
    }, [])

    /* ── section-aware one-liners ── */
    useEffect(() => {
        const sectionIds = Object.keys(SECTION_LINES)
        const observers = []

        // small delay to let the DOM render
        const timer = setTimeout(() => {
            sectionIds.forEach(id => {
                const el = document.getElementById(id)
                if (!el) return

                const observer = new IntersectionObserver(
                    ([entry]) => {
                        if (entry.isIntersecting && !sectionTriggered.current.has(id)) {
                            sectionTriggered.current.add(id)
                            setBubble(SECTION_LINES[id])
                            setBubbleVisible(true)

                            // hide after 6s
                            setTimeout(() => {
                                setBubbleVisible(false)
                            }, 6000)
                        }
                    },
                    { threshold: 0.3 }
                )
                observer.observe(el)
                observers.push(observer)
            })
        }, 500)

        return () => {
            clearTimeout(timer)
            observers.forEach(o => o.disconnect())
        }
    }, [])

    const toggleChat = useCallback(() => {
        setChatOpen(prev => {
            if (!prev) {
                // opening — hide bubble
                setBubbleVisible(false)
            }
            return !prev
        })
    }, [])

    return (
        <>
            {/* ── Blastie (bottom-right) ── */}
            <div className="fixed bottom-0 right-0 z-50 p-5 hidden md:block">
                <div className="relative">
                    <SpeechBubble
                        text={bubble}
                        visible={bubbleVisible && !chatOpen}
                    />
                    <img
                        src="/blastie-avatar.png"
                        alt="Blastie — Your Deployment Bestie"
                        className="w-[182px] lg:w-[208px] drop-shadow-2xl cursor-pointer
              hover:scale-105 transition-transform duration-200"
                        onClick={toggleChat}
                        title="Click to chat with Blastie!"
                    />
                </div>
                {chatOpen && (
                    <ChatWindow onClose={toggleChat} />
                )}
            </div>
        </>
    )
}
