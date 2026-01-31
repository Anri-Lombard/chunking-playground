import fitz  # PyMuPDF


def extract(file_bytes: bytes) -> str:
    """Extract text from PDF bytes, preserving reading order."""
    doc = fitz.open(stream=file_bytes, filetype="pdf")
    text_parts = []
    for page in doc:
        text_parts.append(page.get_text())
    doc.close()
    return "\n".join(text_parts)
