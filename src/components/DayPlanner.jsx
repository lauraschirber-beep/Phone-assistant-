import { useState } from 'react'
import Anthropic from '@anthropic-ai/sdk'

const CATEGORY_ICONS = {
  general:  '📌',
  work:     '💼',
  personal: '👤',
  health:   '💪',
  errands:  '🛒',
  learning: '📚',
}

function buildPrompt(tasks, wakeTime, preferences) {
  const taskList = tasks
    .map((t, i) =>
      `${i + 1}. ${t.text} [priority: ${t.priority}, category: ${t.category}${t.estimatedMinutes ? `, ~${t.estimatedMinutes} min` : ''}]`
    )
    .join('\n')

  return `You are a friendly, practical personal assistant helping plan someone's day.

Today's date: ${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
Wake-up time: ${wakeTime}
${preferences ? `User notes: ${preferences}` : ''}

Here are their pending tasks:
${taskList}

Create a realistic, energizing day plan. For each time block:
- Suggest the best time to tackle each task based on priority and energy levels
- Group related tasks where it makes sense
- Include short breaks between intense tasks
- Leave buffer time for unexpected things
- Be warm, encouraging, and practical

Format your response as a clean day schedule. Use time ranges (e.g. "9:00–9:30 AM"), keep it scannable and human. Add a brief motivating note at the end.`
}

export default function DayPlanner({ tasks }) {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('beep_api_key') || '')
  const [wakeTime, setWakeTime] = useState('8:00 AM')
  const [preferences, setPreferences] = useState('')
  const [plan, setPlan] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showSettings, setShowSettings] = useState(!localStorage.getItem('beep_api_key'))

  function saveApiKey(key) {
    const trimmed = key.trim()
    setApiKey(trimmed)
    if (trimmed) {
      localStorage.setItem('beep_api_key', trimmed)
      setShowSettings(false)
    }
  }

  async function generatePlan() {
    if (!apiKey) {
      setShowSettings(true)
      return
    }
    if (tasks.length === 0) {
      setError('Add some tasks first, then I can plan your day!')
      return
    }

    setLoading(true)
    setError('')
    setPlan('')

    try {
      const client = new Anthropic({
        apiKey,
        dangerouslyAllowBrowser: true,
      })

      const stream = client.messages.stream({
        model: 'claude-opus-4-6',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: buildPrompt(tasks, wakeTime, preferences),
          },
        ],
      })

      for await (const chunk of stream) {
        if (
          chunk.type === 'content_block_delta' &&
          chunk.delta.type === 'text_delta'
        ) {
          setPlan(prev => prev + chunk.delta.text)
        }
      }
    } catch (err) {
      if (err.status === 401) {
        setError('Invalid API key. Please check your Anthropic API key and try again.')
        setShowSettings(true)
      } else {
        setError(err.message || 'Something went wrong. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  if (showSettings) {
    return (
      <div className="py-6 space-y-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-violet-50">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">🔑</span>
            <div>
              <h2 className="font-bold text-gray-800">Connect Claude AI</h2>
              <p className="text-xs text-gray-400">Your key is stored locally only</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            To generate your personalized day plan, enter your Anthropic API key. Get one at{' '}
            <span className="text-violet-600 font-medium">console.anthropic.com</span>
          </p>
          <ApiKeyForm
            currentKey={apiKey}
            onSave={saveApiKey}
            onCancel={apiKey ? () => setShowSettings(false) : null}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="py-4 space-y-4">
      {/* Config card */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-violet-50 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-gray-800 flex items-center gap-2">
            <span>🗓️</span> Plan My Day
          </h2>
          <button
            onClick={() => setShowSettings(true)}
            className="text-xs text-violet-500 hover:text-violet-700 font-medium"
          >
            API Key
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">
              Wake-up time
            </label>
            <select
              value={wakeTime}
              onChange={e => setWakeTime(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-400 bg-white"
            >
              {['5:00 AM','5:30 AM','6:00 AM','6:30 AM','7:00 AM','7:30 AM','8:00 AM','8:30 AM','9:00 AM','9:30 AM','10:00 AM','11:00 AM','12:00 PM'].map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">
              Notes for Claude (optional)
            </label>
            <textarea
              value={preferences}
              onChange={e => setPreferences(e.target.value)}
              placeholder="e.g. I have a 2pm meeting, prefer hard tasks in the morning..."
              rows={2}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none placeholder-gray-400"
            />
          </div>
        </div>

        {/* Task summary */}
        <div className="bg-violet-50 rounded-xl p-3">
          <p className="text-xs font-semibold text-violet-600 mb-2">
            {tasks.length} task{tasks.length !== 1 ? 's' : ''} to plan
          </p>
          <div className="space-y-1">
            {tasks.slice(0, 5).map(t => (
              <div key={t.id} className="flex items-center gap-2 text-xs text-violet-700">
                <span>{CATEGORY_ICONS[t.category] || '📌'}</span>
                <span className="truncate">{t.text}</span>
              </div>
            ))}
            {tasks.length > 5 && (
              <p className="text-xs text-violet-400">+{tasks.length - 5} more</p>
            )}
          </div>
        </div>

        <button
          onClick={generatePlan}
          disabled={loading || tasks.length === 0}
          className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold rounded-xl shadow-md shadow-violet-200 hover:from-violet-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 flex items-center justify-center gap-2 text-sm"
        >
          {loading ? (
            <>
              <span className="animate-spin text-lg">⏳</span>
              Planning your day...
            </>
          ) : (
            <>
              <span>✨</span>
              Generate Day Plan
            </>
          )}
        </button>

        {error && (
          <p className="text-xs text-red-500 text-center">{error}</p>
        )}
      </div>

      {/* Plan output */}
      {plan && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-violet-50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <span>📋</span> Your Day Plan
            </h3>
            <button
              onClick={() => setPlan('')}
              className="text-xs text-gray-400 hover:text-gray-600"
            >
              Clear
            </button>
          </div>
          <div className="prose prose-sm max-w-none">
            <PlanRenderer content={plan} />
          </div>
        </div>
      )}
    </div>
  )
}

function PlanRenderer({ content }) {
  // Render the plan with basic formatting support
  const lines = content.split('\n')

  return (
    <div className="space-y-1">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-2" />

        // Time block lines (contain time ranges like "9:00")
        if (/\d+:\d+/.test(line) && (line.includes('AM') || line.includes('PM') || line.includes('–') || line.includes('-'))) {
          return (
            <div key={i} className="bg-violet-50 rounded-xl px-3 py-2 my-2">
              <p className="text-sm font-semibold text-violet-800">{line.replace(/\*\*/g, '')}</p>
            </div>
          )
        }

        // Bold/header lines
        if (line.startsWith('**') || line.startsWith('##') || line.startsWith('#')) {
          return (
            <p key={i} className="text-sm font-bold text-gray-800 mt-3 mb-1">
              {line.replace(/^#+\s*/, '').replace(/\*\*/g, '')}
            </p>
          )
        }

        // Bullet points
        if (line.startsWith('- ') || line.startsWith('• ')) {
          return (
            <p key={i} className="text-sm text-gray-600 pl-3 flex items-start gap-2">
              <span className="text-violet-400 mt-0.5">•</span>
              {line.replace(/^[-•]\s*/, '').replace(/\*\*/g, '')}
            </p>
          )
        }

        return (
          <p key={i} className="text-sm text-gray-600 leading-relaxed">
            {line.replace(/\*\*/g, '')}
          </p>
        )
      })}
    </div>
  )
}

function ApiKeyForm({ currentKey, onSave, onCancel }) {
  const [key, setKey] = useState(currentKey)

  return (
    <div className="space-y-3">
      <input
        type="password"
        value={key}
        onChange={e => setKey(e.target.value)}
        placeholder="sk-ant-..."
        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-violet-400 font-mono"
      />
      <div className="flex gap-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium"
          >
            Cancel
          </button>
        )}
        <button
          type="button"
          onClick={() => onSave(key)}
          disabled={!key.trim()}
          className="flex-1 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold disabled:opacity-40"
        >
          Save Key
        </button>
      </div>
    </div>
  )
}
