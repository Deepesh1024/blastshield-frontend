import { useState, useEffect, useRef, useCallback } from 'react'

/* ─────────────── CONFIG ─────────────── */

const BACKEND_URL = 'http://localhost:5000'

const AVATARS = {
    anushka: {
        name: 'Anushka',
        role: 'SRE & DevOps Engineer',
        img: '/anushka-avatar.png',
        side: 'left',
        endpoint: '/api/chat/anushka',
        color: '#34d399',        // emerald
        greeting: 'Hey there! Ask me about CI/CD, infrastructure, or deployment safety.',
    },
    deepesh: {
        name: 'Deepesh',
        role: 'Developer & AI Engineer',
        img: '/deepesh-avatar.png',
        side: 'right',
        endpoint: '/api/chat/deepesh',
        color: '#ff5c00',        // accent orange
        greeting: 'Hey! I built BlastShield\'s AI engine. Ask me anything about how it works.',
    },
}

/* welcome lines that auto-cycle above their heads on page load */
const WELCOME_LINES = {
    anushka: [
        "Hey! I'm Anushka — your SRE guide. Try our live demo! 👇",
        "I make sure nothing breaks in production. Click me to chat! 💬",
        "Scroll down to see how we block risky PRs automatically 🛡️",
    ],
    deepesh: [
        "I built BlastShield's AI engine. Click me to chat! 🧠",
        "Fun fact — our scanner found 10 bugs in this demo code 🔍",
        "Scroll to 'Try It Live' and scan some vulnerable code!",
    ],
}

/* contextual one-liners triggered by section visibility */
const SECTION_LINES = {
    // sectionId → { who, line }
    hero: { who: 'deepesh', line: "This is what we built. An AI that thinks like an SRE." },
    problem: { who: 'anushka', line: "Seen all of these in prod. Not fun. 😬" },
    howitworks: { who: 'deepesh', line: "Three steps. That's it. Scan → Report → Patch." },
    report: { who: 'anushka', line: "This report saved us from a 2 AM page once." },
    github: { who: 'anushka', line: "This is my favorite part. Auto-blocked PRs. 🚫" },
    opensource: { who: 'deepesh', line: "Fully open source. Read every line of the engine." },
    reviews: { who: 'anushka', line: "Real feedback from engineers who use it daily." },
    try: { who: 'deepesh', line: "Go on, click Scan — I dare you 😏" },
    arch: { who: 'deepesh', line: "VS Code → FastAPI → AI → Patches. Clean pipeline." },
}

/* ─────────────── SPEECH BUBBLE ─────────────── */

function SpeechBubble({ text, side, visible }) {
    if (!visible || !text) return null

    const isLeft = side === 'left'
    return (
        <div
            className={`absolute bottom-full mb-3 ${isLeft ? 'left-0' : 'right-0'} z-50
        animate-fade-in-up pointer-events-none max-w-[220px]`}
        >
            <div className="relative bg-[#1a1a1a]/95 backdrop-blur-md border border-border rounded-xl px-3 py-2.5 shadow-xl">
                <p className="text-[12px] text-text-secondary leading-snug">{text}</p>
                {/* tail */}
                <div className={`absolute -bottom-1.5 ${isLeft ? 'left-5' : 'right-5'}
          w-3 h-3 bg-[#1a1a1a]/95 border-b border-r border-border rotate-45`}
                />
            </div>
        </div>
    )
}

/* ─────────────── CHAT WINDOW ─────────────── */

function ChatWindow({ avatar, onClose }) {
    const [messages, setMessages] = useState([
        { role: 'assistant', text: avatar.greeting },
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
            const res = await fetch(`${BACKEND_URL}${avatar.endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: msg, session_id: sessionId }),
            })
            const data = await res.json()
            setMessages(prev => [...prev, { role: 'assistant', text: data.response || data.error || 'No response.' }])
        } catch {
            setMessages(prev => [...prev, { role: 'assistant', text: '⚠ Could not reach the chat server. Make sure the backend is running on port 5000.' }])
        } finally {
            setLoading(false)
        }
    }

    const isLeft = avatar.side === 'left'

    return (
        <div
            className={`fixed bottom-[200px] ${isLeft ? 'left-5' : 'right-5'} z-[60]
        w-[320px] max-h-[420px] flex flex-col
        bg-[#111]/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl
        animate-fade-in-up overflow-hidden`}
        >
            {/* header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border"
                style={{ borderTopColor: avatar.color }}>
                <div className="flex items-center gap-2.5">
                    <img src={avatar.img} alt={avatar.name} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                        <p className="text-[13px] font-semibold text-text-primary">{avatar.name}</p>
                        <p className="text-[10px] text-text-muted">{avatar.role}</p>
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
                    placeholder={`Ask ${avatar.name}...`}
                    className="flex-1 bg-transparent text-[12px] text-text-primary placeholder:text-text-muted outline-none"
                />
                <button
                    onClick={send}
                    disabled={loading || !input.trim()}
                    className="px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all disabled:opacity-30"
                    style={{ backgroundColor: avatar.color, color: '#fff' }}
                >
                    Send
                </button>
            </div>
        </div>
    )
}

/* ─────────────── MAIN OVERLAY ─────────────── */

export default function AvatarOverlay() {
    const [bubbles, setBubbles] = useState({ anushka: '', deepesh: '' })
    const [chatOpen, setChatOpen] = useState({ anushka: false, deepesh: false })
    const [bubbleVisible, setBubbleVisible] = useState({ anushka: true, deepesh: true })
    const welcomeIdx = useRef({ anushka: 0, deepesh: 0 })
    const sectionTriggered = useRef(new Set())

    /* ── welcome cycle ── */
    useEffect(() => {
        // show first line immediately
        setBubbles({
            anushka: WELCOME_LINES.anushka[0],
            deepesh: WELCOME_LINES.deepesh[0],
        })

        const interval = setInterval(() => {
            welcomeIdx.current.anushka = (welcomeIdx.current.anushka + 1) % WELCOME_LINES.anushka.length
            welcomeIdx.current.deepesh = (welcomeIdx.current.deepesh + 1) % WELCOME_LINES.deepesh.length

            setBubbles({
                anushka: WELCOME_LINES.anushka[welcomeIdx.current.anushka],
                deepesh: WELCOME_LINES.deepesh[welcomeIdx.current.deepesh],
            })
        }, 8000)

        // after 30s, stop welcome cycle and let section triggers take over
        const timeout = setTimeout(() => {
            clearInterval(interval)
            setBubbleVisible({ anushka: false, deepesh: false })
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
                            const { who, line } = SECTION_LINES[id]
                            setBubbles(prev => ({ ...prev, [who]: line }))
                            setBubbleVisible(prev => ({ ...prev, [who]: true }))

                            // hide after 6s
                            setTimeout(() => {
                                setBubbleVisible(prev => ({ ...prev, [who]: false }))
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

    const toggleChat = useCallback((who) => {
        setChatOpen(prev => {
            const opening = !prev[who]
            // hide bubble when chat is open
            if (opening) {
                setBubbleVisible(p => ({ ...p, [who]: false }))
            }
            return { ...prev, [who]: opening }
        })
    }, [])

    return (
        <>
            {/* ── Anushka (bottom-left) ── */}
            <div className="fixed bottom-0 left-0 z-50 p-5 hidden md:block">
                <div className="relative">
                    <SpeechBubble
                        text={bubbles.anushka}
                        side="left"
                        visible={bubbleVisible.anushka && !chatOpen.anushka}
                    />
                    <img
                        src="/anushka-avatar.png"
                        alt="Anushka — SRE & DevOps"
                        className="w-[140px] lg:w-[160px] drop-shadow-2xl cursor-pointer
              hover:scale-105 transition-transform duration-200"
                        onClick={() => toggleChat('anushka')}
                        title="Click to chat with Anushka!"
                    />
                </div>
                {chatOpen.anushka && (
                    <ChatWindow
                        avatar={AVATARS.anushka}
                        onClose={() => toggleChat('anushka')}
                    />
                )}
            </div>

            {/* ── Deepesh (bottom-right) ── */}
            <div className="fixed bottom-0 right-0 z-50 p-5 hidden md:block">
                <div className="relative">
                    <SpeechBubble
                        text={bubbles.deepesh}
                        side="right"
                        visible={bubbleVisible.deepesh && !chatOpen.deepesh}
                    />
                    <img
                        src="/deepesh-avatar.png"
                        alt="Deepesh — Developer & AI Engineer"
                        className="w-[140px] lg:w-[160px] drop-shadow-2xl cursor-pointer
              hover:scale-105 transition-transform duration-200"
                        onClick={() => toggleChat('deepesh')}
                        title="Click to chat with Deepesh!"
                    />
                </div>
                {chatOpen.deepesh && (
                    <ChatWindow
                        avatar={AVATARS.deepesh}
                        onClose={() => toggleChat('deepesh')}
                    />
                )}
            </div>
        </>
    )
}
