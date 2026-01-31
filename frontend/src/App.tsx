import { FileUpload } from './components/FileUpload'
import { StrategySelector } from './components/StrategySelector'
import { ChunkVisualizer } from './components/ChunkVisualizer'
import { StatsPanel } from './components/StatsPanel'
import { useChunking } from './hooks/useChunking'

function App() {
  const {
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
  } = useChunking()

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Chunking Playground</h1>
          <p className="text-gray-600 mt-2">
            Visualize and compare text chunking strategies
          </p>
        </header>

        <section className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">1. Upload Document</h2>
          <FileUpload onFileSelect={handleFileSelect} isLoading={isLoading} error={error} />
          {file && (
            <p className="text-sm text-gray-500">
              Loaded: {file.name} ({text.length} characters)
            </p>
          )}
        </section>

        <section className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">2. Select Strategies</h2>
          <StrategySelector selectedStrategies={selectedChunkers} onToggle={toggleChunker} />
          <button
            onClick={handleChunk}
            disabled={!text || selectedChunkers.size === 0 || isLoading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? 'Processing...' : 'Chunk Text'}
          </button>
        </section>

        <section className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">3. Visualization</h2>
          <ChunkVisualizer text={text} results={results} activeChunkers={selectedChunkers} />
        </section>

        <section className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">4. Statistics</h2>
          <StatsPanel stats={stats} />
        </section>
      </div>
    </div>
  )
}

export default App
