import type { ChunkStats } from '../types'
import { CHUNKER_COLORS } from '../utils/colors'

interface StatsPanelProps {
  stats: ChunkStats[]
}

export function StatsPanel({ stats }: StatsPanelProps) {
  if (stats.length === 0) {
    return (
      <div className="p-4 border rounded-lg bg-gray-50 text-gray-400 text-center">
        Click "Chunk Text" to see statistics
      </div>
    )
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-4 py-2 text-left font-medium text-gray-700">Strategy</th>
            <th className="px-4 py-2 text-right font-medium text-gray-700">Count</th>
            <th className="px-4 py-2 text-right font-medium text-gray-700">Avg Size</th>
            <th className="px-4 py-2 text-right font-medium text-gray-700">Min</th>
            <th className="px-4 py-2 text-right font-medium text-gray-700">Max</th>
          </tr>
        </thead>
        <tbody>
          {stats.map(stat => {
            const colors = CHUNKER_COLORS[stat.chunker]
            return (
              <tr key={stat.chunker} className={`${colors.bg} border-b last:border-0`}>
                <td className="px-4 py-2 font-medium text-gray-700">{colors.label}</td>
                <td className="px-4 py-2 text-right text-gray-600">{stat.count}</td>
                <td className="px-4 py-2 text-right text-gray-600">{stat.avgSize}</td>
                <td className="px-4 py-2 text-right text-gray-600">{stat.minSize}</td>
                <td className="px-4 py-2 text-right text-gray-600">{stat.maxSize}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
