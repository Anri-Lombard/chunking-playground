import type { ChunkerType } from '../types'

export const CHUNKER_COLORS: Record<ChunkerType, { bg: string; border: string; label: string }> = {
  fixed_size: { bg: 'bg-blue-100', border: 'border-blue-400', label: 'Fixed Size' },
  sentence: { bg: 'bg-green-100', border: 'border-green-400', label: 'Sentence' },
  paragraph: { bg: 'bg-yellow-100', border: 'border-yellow-400', label: 'Paragraph' },
  semantic: { bg: 'bg-purple-100', border: 'border-purple-400', label: 'Semantic' },
  recursive: { bg: 'bg-pink-100', border: 'border-pink-400', label: 'Recursive' },
}

export const CHUNKER_HEX: Record<ChunkerType, string> = {
  fixed_size: '#dbeafe',
  sentence: '#dcfce7',
  paragraph: '#fef9c3',
  semantic: '#f3e8ff',
  recursive: '#fce7f3',
}

export const ALL_CHUNKERS: ChunkerType[] = ['fixed_size', 'sentence', 'paragraph', 'semantic', 'recursive']
