import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ChunkVisualizer } from './ChunkVisualizer'
import type { ChunkerResult, ChunkerType } from '../types'

describe('ChunkVisualizer', () => {
  it('shows placeholder when no text', () => {
    render(<ChunkVisualizer text="" results={[]} activeChunkers={new Set()} />)
    expect(screen.getByText(/upload a file/i)).toBeInTheDocument()
  })

  it('renders plain text when no results', () => {
    render(
      <ChunkVisualizer text="Hello world" results={[]} activeChunkers={new Set()} />
    )
    expect(screen.getByText('Hello world')).toBeInTheDocument()
  })

  it('renders chunked text with highlighting', () => {
    const results: ChunkerResult[] = [
      {
        chunker: 'fixed_size',
        chunks: [
          { start: 0, end: 5, text: 'Hello' },
          { start: 6, end: 11, text: 'world' },
        ],
        processingTimeMs: 10,
      },
    ]
    render(
      <ChunkVisualizer
        text="Hello world"
        results={results}
        activeChunkers={new Set<ChunkerType>(['fixed_size'])}
      />
    )
    expect(screen.getByText('Hello')).toBeInTheDocument()
    expect(screen.getByText('world')).toBeInTheDocument()
  })

  it('handles unicode text correctly', () => {
    const text = '你好世界 🌍'
    const results: ChunkerResult[] = [
      {
        chunker: 'sentence',
        chunks: [{ start: 0, end: text.length, text }],
        processingTimeMs: 5,
      },
    ]
    render(
      <ChunkVisualizer
        text={text}
        results={results}
        activeChunkers={new Set<ChunkerType>(['sentence'])}
      />
    )
    expect(screen.getByText(text)).toBeInTheDocument()
  })

  it('handles empty chunks gracefully', () => {
    const results: ChunkerResult[] = [
      { chunker: 'fixed_size', chunks: [], processingTimeMs: 1 },
    ]
    render(
      <ChunkVisualizer
        text="Some text"
        results={results}
        activeChunkers={new Set<ChunkerType>(['fixed_size'])}
      />
    )
    expect(screen.getByText('Some text')).toBeInTheDocument()
  })
})
