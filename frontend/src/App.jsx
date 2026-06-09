import { useState } from 'react'
import axios from 'axios'
import { Toaster, toast } from 'react-hot-toast'

const agentIcons = {
  'Research Agent': '🔍',
  'Code Agent': '💻',
  'Review Agent': '✅'
}

const agentColors = {
  'Research Agent': 'border-blue-500/30 bg-blue-500/5',
  'Code Agent': 'border-purple-500/30 bg-purple-500/5',
  'Review Agent': 'border-green-500/30 bg-green-500/5'
}

const exampleTasks = [
  "Build a Python web scraper that extracts product prices from any e-commerce website",
  "Create a REST API in FastAPI that manages a todo list with authentication",
  "Write a machine learning model that predicts house prices using scikit-learn",
  "Build a real-time chat application using WebSockets in Python",
]

export default function App() {
  const [task, setTask] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState({})

  const runTask = async () => {
    if (!task.trim()) {
      toast.error('Please enter a task!')
      return
    }
    setLoading(true)
    setResults([])
    toast.loading('Agents are working...', { id: 'task' })

    try {
      const response = await axios.post('http://localhost:8000/run-task', { task })
      setResults(response.data.results)
      toast.success('All agents completed! ✅', { id: 'task' })
    } catch (error) {
      toast.error('Backend not reachable', { id: 'task' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-purple-400">Agent OS</h1>
            <p className="text-gray-400 text-sm">Autonomous AI Agent System</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span className="text-green-400 text-sm">3 Agents Ready</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">

        {/* Agent Cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { name: 'Research Agent', icon: '🔍', desc: 'Gathers information and context', color: 'border-blue-500/30 bg-blue-500/10' },
            { name: 'Code Agent', icon: '💻', desc: 'Writes complete working code', color: 'border-purple-500/30 bg-purple-500/10' },
            { name: 'Review Agent', icon: '✅', desc: 'Reviews and improves the code', color: 'border-green-500/30 bg-green-500/10' },
          ].map((agent, i) => (
            <div key={i} className={`border rounded-xl p-4 ${agent.color}`}>
              <div className="text-2xl mb-2">{agent.icon}</div>
              <div className="font-medium text-sm">{agent.name}</div>
              <div className="text-gray-400 text-xs mt-1">{agent.desc}</div>
              {loading && results.length === i && (
                <div className="mt-2 flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{animationDelay:'0.1s'}}></div>
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-bounce" style={{animationDelay:'0.2s'}}></div>
                </div>
              )}
              {results[i] && <div className="mt-2 text-xs text-green-400">✅ Done</div>}
            </div>
          ))}
        </div>

        {/* Task Input */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
          <h2 className="font-semibold mb-3">What do you want to build?</h2>
          <textarea
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="e.g. Build a Python web scraper that extracts product prices from Amazon..."
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 resize-none h-28"
          />
          <div className="flex items-center justify-between mt-3">
            <div className="flex flex-wrap gap-2">
              {exampleTasks.slice(0,2).map((t, i) => (
                <button
                  key={i}
                  onClick={() => setTask(t)}
                  className="text-xs bg-gray-800 hover:bg-gray-700 border border-gray-700 px-3 py-1.5 rounded-lg text-gray-300 transition"
                >
                  {t.slice(0, 40)}...
                </button>
              ))}
            </div>
            <button
              onClick={runTask}
              disabled={loading}
              className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold px-6 py-2.5 rounded-xl transition"
            >
              {loading ? '⚙️ Running...' : '🚀 Run Agents'}
            </button>
          </div>
        </div>

        {/* Results */}
        {results.length > 0 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-lg">Agent Results</h2>
            {results.map((result, i) => (
              <div key={i} className={`border rounded-2xl overflow-hidden ${agentColors[result.agent]}`}>
                <div className="flex items-center justify-between px-5 py-3 border-b border-gray-800">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{agentIcons[result.agent]}</span>
                    <span className="font-medium">{result.agent}</span>
                  </div>
                  <div className="flex gap-2">
                    {['Output', 'Raw'].map(tab => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab({...activeTab, [i]: tab})}
                        className={`text-xs px-3 py-1 rounded-lg transition ${
                          (activeTab[i] || 'Output') === tab
                            ? 'bg-purple-600 text-white'
                            : 'bg-gray-800 text-gray-400'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="p-5">
                  {(activeTab[i] || 'Output') === 'Output' ? (
                    <div className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
                      {result.output}
                    </div>
                  ) : (
                    <pre className="text-xs text-gray-400 bg-gray-900 rounded-xl p-4 overflow-x-auto max-h-96 overflow-y-auto">
                      {result.output}
                    </pre>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {results.length === 0 && !loading && (
          <div className="text-center py-16 text-gray-600">
            <div className="text-6xl mb-4">🤖</div>
            <p className="text-lg">Enter a task above and let the agents work</p>
            <p className="text-sm mt-2">Research → Code → Review — all automated</p>
          </div>
        )}

      </div>
    </div>
  )
}