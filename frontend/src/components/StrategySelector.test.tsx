import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { StrategySelector } from './StrategySelector'
import type { ChunkerType } from '../types'

describe('StrategySelector', () => {
  it('renders all chunker options', () => {
    render(<StrategySelector selectedStrategies={new Set()} onToggle={vi.fn()} />)

    expect(screen.getByText('Fixed Size')).toBeInTheDocument()
    expect(screen.getByText('Sentence')).toBeInTheDocument()
    expect(screen.getByText('Paragraph')).toBeInTheDocument()
    expect(screen.getByText('Semantic')).toBeInTheDocument()
    expect(screen.getByText('Recursive')).toBeInTheDocument()
  })

  it('calls onToggle when strategy is clicked', () => {
    const onToggle = vi.fn()
    render(<StrategySelector selectedStrategies={new Set()} onToggle={onToggle} />)

    fireEvent.click(screen.getByText('Fixed Size'))
    expect(onToggle).toHaveBeenCalledWith('fixed_size')
  })

  it('shows selected state correctly', () => {
    const selected = new Set<ChunkerType>(['sentence', 'paragraph'])
    render(<StrategySelector selectedStrategies={selected} onToggle={vi.fn()} />)

    const sentenceLabel = screen.getByText('Sentence').closest('label')!
    const fixedLabel = screen.getByText('Fixed Size').closest('label')!

    expect(sentenceLabel.className).toContain('bg-green-100')
    expect(fixedLabel.className).not.toContain('bg-blue-100')
  })
})
