"""Process-local Chroma index for the demo workspace."""

from hashlib import blake2b
import logging
import os
from pathlib import Path
import re
import sys
from threading import Lock

from ai.workspace import utc_now, workspace_documents


logger = logging.getLogger(__name__)
_lock = Lock()
_collection = None
_embed = None
_embedding_mode = None
_last_retrieval = None
_COMMON_WORDS = set(
    "a about and are can do for from have i in is me my of on the to what when where which with you".split()
)
_SOURCE_HINTS = {
    "email": "email inbox message correspondence",
    "calendar": "calendar meeting schedule appointment",
    "task": "task todo priority",
    "memory": "project note knowledge",
}


def _keyword_embeddings(texts: list[str]) -> list[list[float]]:
    """Use token overlap if MiniLM weights are unavailable during the demo."""
    vectors = []
    for text in texts:
        vector = [0.0] * 1024
        for token in set(re.findall(r"\w+", text.lower())) - _COMMON_WORDS:
            token = token.removesuffix("s") if len(token) > 3 else token
            digest = blake2b(token.encode(), digest_size=4).digest()
            vector[int.from_bytes(digest, "little") % len(vector)] = 1.0
        vectors.append(vector)
    return vectors


def _load_windows_runtime() -> None:
    # A newer app-local runtime keeps Chroma/ONNX off older Windows system DLLs.
    if sys.platform == "win32":
        from ctypes import WinDLL

        runtime = Path(sys.prefix) / "msvcp140.dll"
        if runtime.is_file():
            WinDLL(str(runtime))


def initialize_vector_store() -> None:
    global _collection, _embed, _embedding_mode
    with _lock:
        if _collection is not None:
            return

        _load_windows_runtime()
        import chromadb
        from chromadb.utils.embedding_functions import DefaultEmbeddingFunction

        documents = workspace_documents()
        indexed_text = [f'{doc["title"]}\n{doc["content"]}' for doc in documents]
        embed = _keyword_embeddings
        embedding_mode = "keyword"
        if os.getenv("MASS_OFFLINE_EMBEDDINGS") != "1":
            try:
                semantic_embed = DefaultEmbeddingFunction()
                embeddings = semantic_embed(indexed_text)
            except Exception as error:
                logger.warning("MiniLM unavailable (%s); using keyword retrieval.", type(error).__name__)
            else:
                embed = semantic_embed
                embedding_mode = "all-MiniLM-L6-v2"
        if embedding_mode == "keyword":
            embeddings = embed([
                f'{text}\n{_SOURCE_HINTS[doc["source"]]}'
                for doc, text in zip(documents, indexed_text)
            ])

        client = chromadb.EphemeralClient()
        collection = client.get_or_create_collection(
            "workspace_memories",
            configuration={"hnsw": {"space": "cosine"}},
            embedding_function=None,
        )
        collection.upsert(
            ids=[doc["id"] for doc in documents],
            documents=[doc["content"] for doc in documents],
            metadatas=[
                {key: doc[key] for key in ("id", "source", "title", "timestamp")}
                for doc in documents
            ],
            embeddings=embeddings,
        )
        _embed = embed
        _embedding_mode = embedding_mode
        _collection = collection


def retrieve_relevant_context(
    query: str,
    top_k: int = 3,
    *,
    source_types: list[str] | None = None,
) -> list[dict]:
    global _last_retrieval
    query = query.strip()
    if not query or top_k < 1:
        return []
    initialize_vector_store()
    with _lock:
        _last_retrieval = utc_now()
        count = _collection.count()
        if not count:
            return []
        embeddings = _embed([query])
        if _embedding_mode == "keyword" and not any(embeddings[0]):
            return []
        result = _collection.query(
            query_embeddings=embeddings,
            n_results=min(top_k, count),
            where={"source": {"$in": list(source_types)}} if source_types else None,
            include=["documents", "metadatas", "distances"],
        )
    return [
        {**metadata, "content": content, "score": round(min(1.0, 1.0 - distance), 4)}
        for metadata, content, distance in zip(
            result["metadatas"][0], result["documents"][0], result["distances"][0]
        )
        if distance < 1.0
    ]


def get_all_memories() -> list[dict]:
    initialize_vector_store()
    with _lock:
        result = _collection.get(include=["documents", "metadatas"])
    return [
        {**metadata, "content": content}
        for metadata, content in zip(result["metadatas"], result["documents"])
    ]


def delete_memory(memory_id: str) -> bool:
    initialize_vector_store()
    with _lock:
        if not _collection.get(ids=[memory_id], include=[])["ids"]:
            return False
        _collection.delete(ids=[memory_id])
        return True


def retrieval_status() -> dict:
    initialize_vector_store()
    with _lock:
        return {
            "enabled": True,
            "connected": True,
            "embeddingModel": _embedding_mode,
            "lastRetrievalAt": _last_retrieval,
        }
