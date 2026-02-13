import os
from dotenv import load_dotenv

from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.chat_history import InMemoryChatMessageHistory
from langchain_core.runnables.history import RunnableWithMessageHistory
from langchain_community.cache import InMemoryCache
from langchain_core.globals import set_llm_cache

load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), "..", ".env"))

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise EnvironmentError("GROQ_API_KEY not found in .env file.")

set_llm_cache(InMemoryCache())

llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=GROQ_API_KEY,
    temperature=0.7,
    max_tokens=1024,
)

prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "You are DeepeshBot, a highly intelligent and friendly AI assistant "
            "built by Deepesh Kumar Jha. You are knowledgeable, concise, and always "
            "helpful. You remember the full conversation and use context to give "
            "better answers. Keep your tone professional yet approachable.",
        ),
        MessagesPlaceholder(variable_name="chat_history"),
        ("human", "{input}"),
    ]
)

chain = prompt | llm

_message_stores: dict[str, InMemoryChatMessageHistory] = {}


def _get_session_history(session_id: str) -> InMemoryChatMessageHistory:
    if session_id not in _message_stores:
        _message_stores[session_id] = InMemoryChatMessageHistory()
    return _message_stores[session_id]


chain_with_history = RunnableWithMessageHistory(
    chain,
    _get_session_history,
    input_messages_key="input",
    history_messages_key="chat_history",
)


def chat_deepesh():
    print("\n🤖  DeepeshBot (powered by Groq + LangChain)")
    print("   Type 'quit' or 'exit' to end the session.\n")

    session_id = "default"
    config = {"configurable": {"session_id": session_id}}

    while True:
        user_input = input("You ➜  ")
        if user_input.strip().lower() in ("quit", "exit", "q"):
            print("\n👋  Goodbye! See you next time.\n")
            break

        response = chain_with_history.invoke({"input": user_input}, config=config)
        print(f"\nDeepeshBot ➜  {response.content}\n")


if __name__ == "__main__":
    chat_deepesh()
