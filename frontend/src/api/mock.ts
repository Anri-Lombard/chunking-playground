import type { ChunkerType, ChunkingResponse, Chunk } from '../types'

function generateMockChunks(text: string, chunker: ChunkerType): Chunk[] {
  const chunks: Chunk[] = []

  switch (chunker) {
    case 'fixed_size': {
      const size = 200
      for (let i = 0; i < text.length; i += size) {
        const end = Math.min(i + size, text.length)
        chunks.push({ start: i, end, text: text.slice(i, end) })
      }
      break
    }
    case 'sentence': {
      const regex = /[^.!?]+[.!?]+\s*/g
      let match
      while ((match = regex.exec(text)) !== null) {
        chunks.push({
          start: match.index,
          end: match.index + match[0].length,
          text: match[0],
        })
      }
      if (chunks.length === 0 && text.length > 0) {
        chunks.push({ start: 0, end: text.length, text })
      }
      break
    }
    case 'paragraph': {
      const paragraphs = text.split(/\n\n+/)
      let pos = 0
      for (const para of paragraphs) {
        if (para.trim()) {
          const start = text.indexOf(para, pos)
          chunks.push({ start, end: start + para.length, text: para })
          pos = start + para.length
        }
      }
      break
    }
    case 'semantic': {
      const size = 300 + Math.floor(Math.random() * 100)
      for (let i = 0; i < text.length; i += size) {
        const end = Math.min(i + size, text.length)
        chunks.push({ start: i, end, text: text.slice(i, end) })
      }
      break
    }
    case 'recursive': {
      const size = 150
      const overlap = 30
      for (let i = 0; i < text.length; i += size - overlap) {
        const end = Math.min(i + size, text.length)
        chunks.push({ start: i, end, text: text.slice(i, end) })
        if (end === text.length) break
      }
      break
    }
  }

  return chunks
}

export async function mockChunkText(
  text: string,
  chunkers: ChunkerType[]
): Promise<ChunkingResponse> {
  await new Promise(r => setTimeout(r, 300))
  return {
    originalText: text,
    results: chunkers.map(chunker => ({
      chunker,
      chunks: generateMockChunks(text, chunker),
      processingTimeMs: Math.random() * 50,
    })),
  }
}
