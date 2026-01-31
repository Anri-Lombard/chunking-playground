from .models import Chunk

DEFAULT_SEPARATORS = ["\n\n", "\n", ". ", " ", ""]


def chunk(
    text: str,
    chunk_size: int = 1000,
    separators: list[str] | None = None,
) -> list[Chunk]:
    """Recursively split text using a hierarchy of separators.

    Args:
        text: Input text to chunk
        chunk_size: Maximum size for each chunk
        separators: List of separators to try in order (defaults to paragraph/line/sentence/word/char)

    Returns:
        List of Chunk objects
    """
    if not text:
        return []

    if separators is None:
        separators = DEFAULT_SEPARATORS

    return _recursive_chunk(text, chunk_size, separators, 0, 0)


def _recursive_chunk(
    text: str,
    chunk_size: int,
    separators: list[str],
    sep_index: int,
    offset: int,
) -> list[Chunk]:
    """Internal recursive chunking with position tracking."""
    if len(text) <= chunk_size:
        return [Chunk(text=text, start=offset, end=offset + len(text))]

    if sep_index >= len(separators):
        return _force_split(text, chunk_size, offset)

    separator = separators[sep_index]

    if separator == "":
        return _force_split(text, chunk_size, offset)

    # Find all split points (positions after each separator)
    split_points = [0]
    pos = 0
    while True:
        idx = text.find(separator, pos)
        if idx == -1:
            break
        split_points.append(idx + len(separator))
        pos = idx + len(separator)
    split_points.append(len(text))

    if len(split_points) == 2:  # No separator found
        return _recursive_chunk(text, chunk_size, separators, sep_index + 1, offset)

    chunks: list[Chunk] = []
    current_start = 0

    for i in range(1, len(split_points)):
        end = split_points[i]
        segment = text[current_start:end]

        if len(segment) > chunk_size:
            # Need to flush what we have and handle oversized segment
            if i > 1 and current_start < split_points[i - 1]:
                # Flush accumulated content before this segment
                flush_end = split_points[i - 1]
                flush_text = text[current_start:flush_end]
                if flush_text:
                    chunks.append(Chunk(
                        text=flush_text,
                        start=offset + current_start,
                        end=offset + flush_end,
                    ))
                current_start = flush_end

            # Now handle the current part (from current_start to end)
            part_start = split_points[i - 1] if i > 1 else current_start
            part_text = text[part_start:end]

            if len(part_text) > chunk_size:
                # Part is too big, recurse with next separator
                sub_chunks = _recursive_chunk(
                    part_text, chunk_size, separators, sep_index + 1, offset + part_start
                )
                chunks.extend(sub_chunks)
            else:
                chunks.append(Chunk(
                    text=part_text,
                    start=offset + part_start,
                    end=offset + end,
                ))

            current_start = end

    # Flush remaining
    if current_start < len(text):
        remaining = text[current_start:]
        if remaining:
            chunks.append(Chunk(
                text=remaining,
                start=offset + current_start,
                end=offset + len(text),
            ))

    return chunks


def _force_split(text: str, chunk_size: int, offset: int) -> list[Chunk]:
    """Force split text into chunks of max chunk_size."""
    chunks: list[Chunk] = []
    pos = 0

    while pos < len(text):
        end = min(pos + chunk_size, len(text))
        chunks.append(Chunk(
            text=text[pos:end],
            start=offset + pos,
            end=offset + end,
        ))
        pos = end

    return chunks
