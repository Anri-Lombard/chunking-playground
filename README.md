# Chunking Playground

Visualize and compare text chunking strategies side-by-side.

![Upload Screen](screenshots/screenshot-1.png)
![Results View](screenshots/screenshot-2.png)

## Features
- Upload PDF or text files
- Compare multiple chunking algorithms
- See exact chunk boundaries with color coding
- View statistics (count, avg size, min/max)

## Chunking Strategies
- **Fixed Size**: Split by character count with overlap
- **Sentence**: Split on sentence boundaries
- **Paragraph**: Split on paragraph boundaries
- **Recursive**: Hierarchical splitting by separators
- **Semantic**: Group by embedding similarity

## Quick Start
```bash
# Backend
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# Frontend
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Tech Stack
- **Backend**: FastAPI, PyMuPDF, sentence-transformers
- **Frontend**: React 18, TypeScript, Vite, Tailwind
