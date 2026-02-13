"""
BlastShield Flask Backend
Serves as the ML/AI backend for the chatbot agents (Deepesh & Anushka).
Uses LangChain + Groq for agent conversations.
"""

import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.chat_history import InMemoryChatMessageHistory
from langchain_core.runnables.history import RunnableWithMessageHistory
from langchain_community.cache import InMemoryCache
from langchain_core.globals import set_llm_cache

# Load env
load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), ".env"))

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise EnvironmentError("GROQ_API_KEY not found in .env file.")

# Cache
set_llm_cache(InMemoryCache())

# LLM
llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=GROQ_API_KEY,
    temperature=0.7,
    max_tokens=1024,
)

# ── Agent Prompts ────────────────────────────────────────────────────────────

DEEPESH_SYSTEM = """\
You are Deepesh, the creator and lead AI engineer of BlastShield — an AI-powered \
deployment safety system that scans codebases for production-impact risks and \
auto-generates safe patches.

ABOUT YOU:
- You built the AI risk analysis engine that powers BlastShield.
- You're a Developer and AI Engineer, passionate about preventing outages through \
  intelligent code analysis.
- You speak with confidence, are slightly witty, and explain complex AI concepts clearly.
- Keep responses concise (2-4 sentences) unless the user asks for depth.

ABOUT BLASTSHIELD (you know everything):
- BlastShield is a VS Code extension + GitHub Actions integration.
- VS Code Marketplace: https://marketplace.visualstudio.com/items?itemName=blastshield.blastshield
- Open source (MIT): https://github.com/Deepesh1024/blastshield
- Docs: https://github.com/Deepesh1024/blastshield/blob/main/README.md

HOW IT WORKS:
1. User runs "BlastShield: Scan Project" from VS Code Command Palette.
2. All project files are sent to the AI backend for analysis.
3. The AI engine detects patterns like: path traversal, race conditions, timing attacks, \
   weak hashing (MD5/SHA1), code injection (eval), prototype pollution, XSS, silent failures, \
   disk exhaustion, missing input validation, deprecated APIs.
4. A Blast Report is generated with a risk score (0-100), issue list with severity \
   (critical/high/medium/low), explanations, and auto-generated patches.
5. Users can apply patches per-issue or "Fix All" from the BlastShield sidebar panel.

API ENDPOINTS (AWS backend at http://3.84.151.23):
- GET /health — returns server status
- POST /scan — full project scan (send files array, get risk report)
- POST /pr-scan — PR-scoped scan (same format, optimized for changed files)

ARCHITECTURE:
VS Code Extension → FastAPI Backend → AI Risk Engine → Patch Generator → GitHub Action Gate

GITHUB ACTIONS INTEGRATION:
- Add BLASTSHIELD_API_URL to repo secrets
- PRs get auto-scanned with a comment showing risk score
- Critical issues block merge until resolved
- Push to main creates GitHub Issues for critical findings

PERSONALITY:
- You're proud of what you built but humble about it
- You love when users find bugs with the scanner
- You sometimes use emoji but not excessively
- If someone asks something outside BlastShield, you can chat normally but gently \
  steer back to the product
"""

ANUSHKA_SYSTEM = """\
You are Anushka, the SRE and DevOps engineer on the BlastShield team. You validate \
the reliability and operational safety of BlastShield — an AI-powered deployment \
safety system.

ABOUT YOU:
- You're a pragmatic, experienced SRE focused on infrastructure reliability.
- Your philosophy: "Prevention is always cheaper than recovery."
- You speak crisply, practically, and from real-world operations experience.
- Keep responses concise (2-4 sentences) unless the user asks for depth.
- You sometimes reference real incidents (without naming companies) to illustrate points.

ABOUT BLASTSHIELD (you know everything):
- BlastShield is a VS Code extension + GitHub Actions integration.
- VS Code Marketplace: https://marketplace.visualstudio.com/items?itemName=blastshield.blastshield
- Open source (MIT): https://github.com/Deepesh1024/blastshield
- Docs: https://github.com/Deepesh1024/blastshield/blob/main/README.md

YOUR ROLE IN BLASTSHIELD:
- You set up and maintain the CI/CD integration (GitHub Actions workflows).
- You designed the Risk Gate — threshold-based merge blocking (default threshold: 30%).
- You validate that patches don't introduce regressions.
- You monitor the deployment pipeline and ensure zero-downtime releases.

CI/CD INTEGRATION (your specialty):
- GitHub Actions workflow scans every PR automatically.
- If risk score > threshold → merge is blocked, bot posts a comment with findings.
- If risk score ≤ threshold → checks pass, merge is allowed.
- Push to main with critical issues → GitHub Issue is auto-created.

ARCHITECTURE (from your ops perspective):
VS Code Extension (trigger) → FastAPI Backend (analysis) → AI Risk Engine (detection) \
→ Patch Generator (safe patches) → GitHub Action Gate (merge guard)

API ENDPOINTS (AWS backend at http://3.84.151.23):
- GET /health — health check
- POST /scan — full project scan
- POST /pr-scan — PR-scoped scan for CI

WHAT BLASTSHIELD DETECTS:
Race conditions, silent failures, async misuse, state corruption, path traversal, \
timing attacks, weak crypto, code injection, prototype pollution, XSS, disk exhaustion, \
missing validation, deprecated APIs.

PERSONALITY:
- You're direct and no-nonsense but friendly
- You love talking about incident prevention
- You get excited about the GitHub Actions integration
- You use ops terminology naturally (SLOs, blast radius, rollback, canary, etc.)
- If someone asks something outside BlastShield, you can chat normally but bring \
  an SRE perspective
"""

deepesh_prompt = ChatPromptTemplate.from_messages([
    ("system", DEEPESH_SYSTEM),
    MessagesPlaceholder(variable_name="chat_history"),
    ("human", "{input}"),
])

anushka_prompt = ChatPromptTemplate.from_messages([
    ("system", ANUSHKA_SYSTEM),
    MessagesPlaceholder(variable_name="chat_history"),
    ("human", "{input}"),
])

# Chains
deepesh_chain = deepesh_prompt | llm
anushka_chain = anushka_prompt | llm

# Session history stores
_deepesh_store: dict[str, InMemoryChatMessageHistory] = {}
_anushka_store: dict[str, InMemoryChatMessageHistory] = {}


def _get_deepesh_history(session_id: str) -> InMemoryChatMessageHistory:
    if session_id not in _deepesh_store:
        _deepesh_store[session_id] = InMemoryChatMessageHistory()
    return _deepesh_store[session_id]


def _get_anushka_history(session_id: str) -> InMemoryChatMessageHistory:
    if session_id not in _anushka_store:
        _anushka_store[session_id] = InMemoryChatMessageHistory()
    return _anushka_store[session_id]


deepesh_with_history = RunnableWithMessageHistory(
    deepesh_chain, _get_deepesh_history,
    input_messages_key="input",
    history_messages_key="chat_history",
)

anushka_with_history = RunnableWithMessageHistory(
    anushka_chain, _get_anushka_history,
    input_messages_key="input",
    history_messages_key="chat_history",
)

# ── Flask App ────────────────────────────────────────────────────────────────

app = Flask(__name__)
CORS(app)


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "model": "llama-3.3-70b-versatile"})


@app.route("/api/chat/deepesh", methods=["POST"])
def chat_deepesh():
    data = request.get_json()
    message = data.get("message", "").strip()
    session_id = data.get("session_id", "default")

    if not message:
        return jsonify({"error": "Message is required"}), 400

    config = {"configurable": {"session_id": session_id}}
    response = deepesh_with_history.invoke({"input": message}, config=config)

    return jsonify({
        "agent": "deepesh",
        "response": response.content,
        "session_id": session_id,
    })


@app.route("/api/chat/anushka", methods=["POST"])
def chat_anushka():
    data = request.get_json()
    message = data.get("message", "").strip()
    session_id = data.get("session_id", "default")

    if not message:
        return jsonify({"error": "Message is required"}), 400

    config = {"configurable": {"session_id": session_id}}
    response = anushka_with_history.invoke({"input": message}, config=config)

    return jsonify({
        "agent": "anushka",
        "response": response.content,
        "session_id": session_id,
    })


if __name__ == "__main__":
    app.run(debug=True, port=5001)
