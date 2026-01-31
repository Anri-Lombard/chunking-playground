import type { ChunkerResult, ChunkerType } from '../types'

export interface TextSegment {
  start: number
  end: number
  text: string
  chunkers: ChunkerType[]
}

export function computeSegments(
  text: string,
  results: ChunkerResult[],
  activeChunkers: Set<ChunkerType>
): TextSegment[] {
  const activeResults = results.filter(r => activeChunkers.has(r.chunker))
  if (activeResults.length === 0 || text.length === 0) {
    return [{ start: 0, end: text.length, text, chunkers: [] }]
  }

  const boundaries = new Set<number>([0, text.length])
  for (const result of activeResults) {
    for (const chunk of result.chunks) {
      boundaries.add(chunk.start)
      boundaries.add(chunk.end)
    }
  }

  const sortedBoundaries = Array.from(boundaries).sort((a, b) => a - b)
  const segments: TextSegment[] = []

  for (let i = 0; i < sortedBoundaries.length - 1; i++) {
    const start = sortedBoundaries[i]
    const end = sortedBoundaries[i + 1]
    const chunkers: ChunkerType[] = []

    for (const result of activeResults) {
      for (const chunk of result.chunks) {
        if (chunk.start <= start && chunk.end >= end) {
          chunkers.push(result.chunker)
          break
        }
      }
    }

    segments.push({
      start,
      end,
      text: text.slice(start, end),
      chunkers,
    })
  }

  return segments
}
