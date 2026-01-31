import type { ChunkerType } from '../types'
import { ALL_CHUNKERS, CHUNKER_COLORS } from '../utils/colors'

interface StrategySelectorProps {
  selectedStrategies: Set<ChunkerType>
  onToggle: (chunker: ChunkerType) => void
}

export function StrategySelector({ selectedStrategies, onToggle }: StrategySelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {ALL_CHUNKERS.map(chunker => {
        const colors = CHUNKER_COLORS[chunker]
        const isSelected = selectedStrategies.has(chunker)

        return (
          <label
            key={chunker}
            className={`
              flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all
              ${isSelected ? `${colors.bg} ${colors.border}` : 'bg-gray-50 border-gray-200'}
            `}
          >
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => onToggle(chunker)}
              className="sr-only"
            />
            <span
              className={`w-3 h-3 rounded-full border-2 ${colors.border} ${isSelected ? colors.bg : 'bg-white'}`}
            />
            <span className="text-sm font-medium text-gray-700">{colors.label}</span>
          </label>
        )
      })}
    </div>
  )
}
