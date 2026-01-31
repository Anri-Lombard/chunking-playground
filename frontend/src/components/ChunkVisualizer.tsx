import type { ChunkerResult, ChunkerType } from '../types'
import { computeSegments } from '../utils/textSegments'
import { CHUNKER_HEX } from '../utils/colors'

interface ChunkVisualizerProps {
  text: string
  results: ChunkerResult[]
  activeChunkers: Set<ChunkerType>
}

function getSegmentStyle(chunkers: ChunkerType[]): React.CSSProperties {
  if (chunkers.length === 0) {
    return {}
  }

  if (chunkers.length === 1) {
    return { backgroundColor: CHUNKER_HEX[chunkers[0]] }
  }

  const colors = chunkers.map(c => CHUNKER_HEX[c])
  const step = 100 / colors.length
  const gradientStops = colors
    .map((color, i) => `${color} ${i * step}%, ${color} ${(i + 1) * step}%`)
    .join(', ')

  return {
    backgroundImage: `repeating-linear-gradient(45deg, ${gradientStops})`,
    backgroundSize: '10px 10px',
  }
}

export function ChunkVisualizer({ text, results, activeChunkers }: ChunkVisualizerProps) {
  if (!text) {
    return (
      <div className="p-4 border rounded-lg bg-gray-50 text-gray-400 text-center">
        Upload a file to see text here
      </div>
    )
  }

  const segments = computeSegments(text, results, activeChunkers)

  return (
    <div className="p-4 border rounded-lg bg-white overflow-auto max-h-96">
      <pre className="font-mono text-sm whitespace-pre-wrap break-words">
        {segments.map((segment, i) => (
          <span key={i} style={getSegmentStyle(segment.chunkers)}>
            {segment.text}
          </span>
        ))}
      </pre>
    </div>
  )
}
