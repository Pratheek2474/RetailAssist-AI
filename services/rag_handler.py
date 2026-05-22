from langchain_core.prompts import PromptTemplate
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough
from langchain_community.retrievers import BM25Retriever
from langchain_core.documents import Document
from services.llm import get_llm
from services.vector_store import get_retriever

_BASE_PROMPT = PromptTemplate(
    input_variables=["context", "question"],
    template="""Use the following context to answer the question.
If the answer is not in the context, say you don't know.

Context:
{context}

Question: {question}

Answer:""",
)

def _format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)


def handle_query(prompt: str, k: int = 4) -> str:

    chain = (
        {"context": get_retriever(k=k) | _format_docs, "question": RunnablePassthrough()}
        | _BASE_PROMPT
        | get_llm()
        | StrOutputParser()
    )
    return chain.invoke(prompt)