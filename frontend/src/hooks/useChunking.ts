import { useState, useMemo, useCallback } from 'react'
import type { ChunkerType, ChunkerResult, ChunkStats } from '../types'
import { chunkText, extractText } from '../api/client'
import { ALL_CHUNKERS } from '../utils/colors'

export function useChunking() {
  const [file, setFile] = useState<File | null>(null)
  const [text, setText] = useState('')
  const [selectedChunkers, setSelectedChunkers] = useState<Set<ChunkerType>>(
    () => new Set(ALL_CHUNKERS)
  )
  const [results, setResults] = useState<ChunkerResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const stats = useMemo<ChunkStats[]>(() => {
    return results.map(r => {
      const sizes = r.chunks.map(c => c.end - c.start)
      return {
        chunker: r.chunker,
        count: r.chunks.length,
        avgSize: sizes.length ? Math.round(sizes.reduce((a, b) => a + b, 0) / sizes.length) : 0,
        minSize: sizes.length ? Math.min(...sizes) : 0,
        maxSize: sizes.length ? Math.max(...sizes) : 0,
      }
    })
  }, [results])

  const handleFileSelect = useCallback(async (newFile: File) => {
    setFile(newFile)
    setError(null)
    setIsLoading(true)
    setResults([])

    try {
      const extracted = await extractText(newFile)
      setText(extracted)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to extract text')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const handleChunk = useCallback(async () => {
    if (!text || selectedChunkers.size === 0) return

    setError(null)
    setIsLoading(true)

    try {
      const response = await chunkText(text, Array.from(selectedChunkers))
      setResults(response.results)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to chunk text')
    } finally {
      setIsLoading(false)
    }
  }, [text, selectedChunkers])

  const toggleChunker = useCallback((chunker: ChunkerType) => {
    setSelectedChunkers(prev => {
      const next = new Set(prev)
      if (next.has(chunker)) {
        next.delete(chunker)
      } else {
        next.add(chunker)
      }
      return next
    })
  }, [])

  return {
    file,
    text,
    selectedChunkers,
    results,
    stats,
    isLoading,
    error,
    handleFileSelect,
    handleChunk,
    toggleChunker,
  }
}
