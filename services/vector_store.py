from langchain_chroma import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings
from config import CHROMA_DB_PATH, COLLECTION_NAME
from langchain_community.retrievers import BM25Retriever
from langchain_classic.retrievers import EnsembleRetriever
_embeddings = None
_vector_store = None


def get_embeddings():
    global _embeddings
    if _embeddings is None:
        _embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    return _embeddings


def get_vector_store():
    global _vector_store
    if _vector_store is None:
        _vector_store = Chroma(
            collection_name=COLLECTION_NAME,
            embedding_function=get_embeddings(),
            persist_directory=CHROMA_DB_PATH,
        )
    return _vector_store


def get_retriever(k: int = 4, bm25_weight: float = 0.4, vector_weight: float = 0.6):
    vs = get_vector_store()

    # Pull all stored docs for BM25
    data = vs.get()
    from langchain_core.documents import Document
    docs = [
        Document(page_content=text, metadata=meta)
        for text, meta in zip(data["documents"], data["metadatas"])
    ]

    bm25_retriever = BM25Retriever.from_documents(docs)
    bm25_retriever.k = k

    vector_retriever = vs.as_retriever(search_kwargs={"k": k})

    return EnsembleRetriever(
        retrievers=[bm25_retriever, vector_retriever],
        weights=[bm25_weight, vector_weight],
    )