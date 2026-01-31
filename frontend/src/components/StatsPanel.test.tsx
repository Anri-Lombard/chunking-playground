import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { StatsPanel } from './StatsPanel'
import type { ChunkStats } from '../types'

describe('StatsPanel', () => {
  it('shows placeholder when no stats', () => {
    render(<StatsPanel stats={[]} />)
    expect(screen.getByText(/click "chunk text"/i)).toBeInTheDocument()
  })

  it('renders stats table', () => {
    const stats: ChunkStats[] = [
      { chunker: 'fixed_size', count: 10, avgSize: 200, minSize: 150, maxSize: 250 },
      { chunker: 'sentence', count: 5, avgSize: 400, minSize: 100, maxSize: 600 },
    ]
    render(<StatsPanel stats={stats} />)

    expect(screen.getByText('Fixed Size')).toBeInTheDocument()
    expect(screen.getByText('Sentence')).toBeInTheDocument()
    expect(screen.getByText('10')).toBeInTheDocument()
    expect(screen.getByText('200')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()
  })

  it('displays column headers', () => {
    const stats: ChunkStats[] = [
      { chunker: 'paragraph', count: 3, avgSize: 500, minSize: 200, maxSize: 800 },
    ]
    render(<StatsPanel stats={stats} />)

    expect(screen.getByText('Strategy')).toBeInTheDocument()
    expect(screen.getByText('Count')).toBeInTheDocument()
    expect(screen.getByText('Avg Size')).toBeInTheDocument()
    expect(screen.getByText('Min')).toBeInTheDocument()
    expect(screen.getByText('Max')).toBeInTheDocument()
  })
})
