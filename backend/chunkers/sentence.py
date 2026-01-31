import re
from .models import Chunk

ABBREVIATIONS = frozenset([
    'dr', 'mr', 'mrs', 'ms', 'prof', 'sr', 'jr', 'vs', 'etc', 'inc', 'ltd',
    'i.e', 'e.g', 'cf', 'al', 'vol', 'rev', 'est', 'approx', 'dept', 'govt',
    'no', 'nos', 'fig', 'figs', 'st', 'ave', 'blvd', 'rd', 'ft', 'mt',
])

SENTENCE_END_PATTERN = re.compile(
    r'([.!?])'
    r'(?:'
    r'\s+(?=[A-Z\u00C0-\u00DC\u0410-\u042F])'  # whitespace + capital (Latin, Cyrillic)
    r'|'
    r'\s*$'  # end of string
    r'|'
    r'(?=\s*[\u4E00-\u9FFF\u3040-\u309F\u30A0-\u30FF])'  # CJK/Japanese
    r')'
)


def detect_sentences(text: str) -> list[tuple[int, int]]:
    """Detect sentence boundaries in text.

    Returns list of (start, end) tuples for each sentence.
    """
    if not text:
        return []

    sentences: list[tuple[int, int]] = []
    start = 0

    for match in SENTENCE_END_PATTERN.finditer(text):
        end_pos = match.end()

        # Check for abbreviation
        before_punct = text[:match.start()].rstrip()
        word_match = re.search(r'(\w+\.?\w*)$', before_punct, re.UNICODE)
        if word_match:
            word = word_match.group(1).lower().rstrip('.')
            if word in ABBREVIATIONS:
                continue

        # Check for single letter initial (e.g., "J. Smith")
        if match.start() > 0:
            char_before = text[match.start() - 1:match.start()]
            if char_before.isupper() and (match.start() < 2 or not text[match.start() - 2].isalpha()):
                continue

        sentence_text = text[start:end_pos].strip()
        if sentence_text:
            # Find actual start (skip leading whitespace)
            actual_start = start
            while actual_start < end_pos and text[actual_start].isspace():
                actual_start += 1
            sentences.append((actual_start, end_pos))

        start = end_pos

    # Handle remaining text
    if start < len(text):
        remaining = text[start:].strip()
        if remaining:
            actual_start = start
            while actual_start < len(text) and text[actual_start].isspace():
                actual_start += 1
            sentences.append((actual_start, len(text)))

    return sentences


def chunk(text: str, target_size: int = 500, min_size: int = 100) -> list[Chunk]:
    """Split text into chunks at sentence boundaries.

    Args:
        text: Input text to chunk
        target_size: Target size for each chunk (will try to stay under)
        min_size: Minimum chunk size before allowing a break

    Returns:
        List of Chunk objects
    """
    if not text:
        return []

    sentences = detect_sentences(text)
    if not sentences:
        return [Chunk(text=text, start=0, end=len(text))]

    chunks: list[Chunk] = []
    current_start = sentences[0][0]
    current_end = sentences[0][1]

    for i, (sent_start, sent_end) in enumerate(sentences[1:], 1):
        potential_end = sent_end
        potential_size = potential_end - current_start

        if potential_size > target_size and (current_end - current_start) >= min_size:
            # Current chunk is big enough, start new one
            chunks.append(Chunk(
                text=text[current_start:current_end],
                start=current_start,
                end=current_end,
            ))
            current_start = sent_start

        current_end = sent_end

    # Add final chunk
    if current_start < len(text):
        chunks.append(Chunk(
            text=text[current_start:current_end],
            start=current_start,
            end=current_end,
        ))

    return chunks
