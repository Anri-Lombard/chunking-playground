export interface Chunk {
  start: number
  end: number
  text: string
}

export type ChunkerType = 'fixed_size' | 'sentence' | 'paragraph' | 'semantic' | 'recursive'

export interface ChunkerResult {
  chunker: ChunkerType
  chunks: Chunk[]
  processingTimeMs: number
}

export interface ChunkingResponse {
  originalText: string
  results: ChunkerResult[]
}

export interface ChunkStats {
  chunker: ChunkerType
  count: number
  avgSize: number
  minSize: number
  maxSize: number
}
