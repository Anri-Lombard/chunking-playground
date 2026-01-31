import importlib
import json
from typing import Any

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from extractors import pdf as pdf_extractor
from chunkers.models import Chunk


class ChunkResult(BaseModel):
    text: str
    start: int
    end: int


class ChunkResponse(BaseModel):
    text: str
    results: dict[str, list[ChunkResult]]


app = FastAPI(title="Chunking Playground")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_chunker(strategy: str):
    """Dynamically import a chunker module by strategy name."""
    try:
        module = importlib.import_module(f"chunkers.{strategy}")
        return module.chunk
    except ModuleNotFoundError:
        raise HTTPException(
            status_code=400,
            detail=f"Unknown chunking strategy: {strategy}"
        )
    except AttributeError:
        raise HTTPException(
            status_code=500,
            detail=f"Chunker '{strategy}' does not have a 'chunk' function"
        )


def extract_text(file: UploadFile, content: bytes) -> str:
    """Extract text from uploaded file based on type."""
    filename = file.filename or ""
    content_type = file.content_type or ""

    if filename.lower().endswith(".pdf") or content_type == "application/pdf":
        return pdf_extractor.extract(content)
    elif filename.lower().endswith(".txt") or content_type.startswith("text/"):
        return content.decode("utf-8")
    else:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file type: {filename}"
        )


@app.post("/api/chunk", response_model=ChunkResponse)
async def chunk_file(
    file: UploadFile = File(...),
    strategies: str = Form("[]"),
) -> ChunkResponse:
    """
    Chunk an uploaded file using specified strategies.

    Args:
        file: PDF or text file to chunk
        strategies: JSON array of strategy names (e.g., '["fixed", "sentence"]')

    Returns:
        Extracted text and chunking results per strategy
    """
    try:
        strategy_list: list[str] = json.loads(strategies)
    except json.JSONDecodeError:
        raise HTTPException(status_code=400, detail="Invalid strategies JSON")

    content = await file.read()
    text = extract_text(file, content)

    results: dict[str, list[ChunkResult]] = {}

    for strategy in strategy_list:
        chunker = get_chunker(strategy)
        chunks: list[Chunk] = chunker(text)
        results[strategy] = [
            ChunkResult(text=c.text, start=c.start, end=c.end)
            for c in chunks
        ]

    return ChunkResponse(text=text, results=results)
