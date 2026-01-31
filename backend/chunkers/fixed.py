from .models import Chunk


def chunk(text: str, chunk_size: int = 500, overlap: int = 0) -> list[Chunk]:
    """Split text into fixed-size chunks with optional overlap.

    Args:
        text: Input text to chunk
        chunk_size: Maximum size of each chunk
        overlap: Number of characters to overlap between chunks

    Returns:
        List of Chunk objects with text and position info

    Raises:
        ValueError: If overlap >= chunk_size
    """
    if not text:
        return []

    if overlap >= chunk_size:
        raise ValueError('overlap must be less than chunk_size')

    chunks: list[Chunk] = []
    step = chunk_size - overlap
    pos = 0

    while pos < len(text):
        end = min(pos + chunk_size, len(text))
        chunks.append(Chunk(
            text=text[pos:end],
            start=pos,
            end=end,
        ))
        pos += step

    return chunks
