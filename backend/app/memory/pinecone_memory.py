from functools import lru_cache
from app.config import get_settings


@lru_cache
def get_vector_store():
    settings = get_settings()
    if not settings.enable_pinecone_memory:
        return None
    if not settings.pinecone_api_key:
        raise RuntimeError("PINECONE_API_KEY is missing while Pinecone is enabled.")

    from langchain_huggingface import HuggingFaceEmbeddings
    from langchain_pinecone import PineconeVectorStore

    embeddings = HuggingFaceEmbeddings(
        model_name="sentence-transformers/all-MiniLM-L6-v2"
    )
    return PineconeVectorStore(
        index_name=settings.pinecone_index_name,
        embedding=embeddings,
        namespace=settings.pinecone_namespace,
    )


def save_memory(text: str, metadata: dict | None = None) -> bool:
    store = get_vector_store()
    if store is None:
        return False
    store.add_texts([text], metadatas=[metadata or {}])
    return True


def search_memory(query: str, limit: int = 4) -> list[str]:
    store = get_vector_store()
    if store is None:
        return []
    documents = store.similarity_search(query, k=limit)
    return [document.page_content for document in documents]
