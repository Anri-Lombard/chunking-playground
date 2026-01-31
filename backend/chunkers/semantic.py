from functools import lru_cache
import numpy as np
from sentence_transformers import SentenceTransformer

from .models import Chunk
from .sentence import detect_sentences


@lru_cache(maxsize=4)
def _get_model(model_name: str) -> SentenceTransformer:
    """Load and cache sentence transformer model."""
    return SentenceTransformer(model_name)


def _cosine_similarity(a: np.ndarray, b: np.ndarray) -> float:
    """Compute cosine similarity between two vectors."""
    norm_a = np.linalg.norm(a)
    norm_b = np.linalg.norm(b)
    if norm_a == 0 or norm_b == 0:
        return 0.0
    return float(np.dot(a, b) / (norm_a * norm_b))


def chunk(
    text: str,
    model_name: str = "all-MiniLM-L6-v2",
    similarity_threshold: float = 0.5,
    min_sentences: int = 1,
    max_sentences: int = 10,
) -> list[Chunk]:
    """Split text into semantically coherent chunks using embeddings.

    Groups consecutive sentences while their embeddings remain similar
    to the group's centroid embedding.

    Args:
        text: Input text to chunk
        model_name: Sentence transformer model to use
        similarity_threshold: Minimum cosine similarity to continue grouping
        min_sentences: Minimum sentences per chunk before allowing a break
        max_sentences: Maximum sentences per chunk

    Returns:
        List of Chunk objects
    """
    if not text:
        return []

    sentences = detect_sentences(text)
    if not sentences:
        return [Chunk(text=text, start=0, end=len(text))]

    if len(sentences) == 1:
        start, end = sentences[0]
        return [Chunk(text=text[start:end], start=start, end=end)]

    model = _get_model(model_name)
    sentence_texts = [text[start:end] for start, end in sentences]
    embeddings = model.encode(sentence_texts, convert_to_numpy=True)

    chunks: list[Chunk] = []
    group_start_idx = 0
    centroid = embeddings[0].copy()

    for i in range(1, len(sentences)):
        group_size = i - group_start_idx

        # Check if we should break
        should_break = False

        if group_size >= max_sentences:
            should_break = True
        elif group_size >= min_sentences:
            sim = _cosine_similarity(centroid, embeddings[i])
            if sim < similarity_threshold:
                should_break = True

        if should_break:
            # Create chunk from group
            group_start = sentences[group_start_idx][0]
            group_end = sentences[i - 1][1]
            chunks.append(Chunk(
                text=text[group_start:group_end],
                start=group_start,
                end=group_end,
            ))
            group_start_idx = i
            centroid = embeddings[i].copy()
        else:
            # Update centroid with running average
            centroid = (centroid * group_size + embeddings[i]) / (group_size + 1)

    # Add final group
    group_start = sentences[group_start_idx][0]
    group_end = sentences[-1][1]
    chunks.append(Chunk(
        text=text[group_start:group_end],
        start=group_start,
        end=group_end,
    ))

    return chunks
