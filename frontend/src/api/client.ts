import type { ChunkerType, ChunkingResponse } from '../types'
import { mockChunkText } from './mock'

const USE_MOCK = true
const API_BASE = 'http://localhost:8000'

export async function chunkText(
  text: string,
  chunkers: ChunkerType[]
): Promise<ChunkingResponse> {
  if (USE_MOCK) {
    return mockChunkText(text, chunkers)
  }

  const response = await fetch(`${API_BASE}/chunk`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, chunkers }),
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`)
  }

  return response.json()
}

export async function extractText(file: File): Promise<string> {
  if (USE_MOCK) {
    return file.text()
  }

  const formData = new FormData()
  formData.append('file', file)

  const response = await fetch(`${API_BASE}/extract`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`)
  }

  const data = await response.json()
  return data.text
}
