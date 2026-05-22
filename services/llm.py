from langchain_groq import ChatGroq
from config import GROQ_API_KEY

_llm = None


def get_llm():
    global _llm
    if _llm is None:
        _llm = ChatGroq(
            api_key=GROQ_API_KEY,
            model_name="llama-3.1-8b-instant",
            temperature=0.2,
            max_tokens=500,
        )
    return _llm