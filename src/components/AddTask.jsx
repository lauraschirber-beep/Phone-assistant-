import { useState, useRef, useEffect } from 'react'

const CATEGORIES = [
  { value: 'general',  label: 'General',  icon: '📌' },
  { value: 'work',     label: 'Work',     icon: '💼' },
  { value: 'personal', label: 'Personal', icon: '👤' },
  { value: 'health',   label: 'Health',   icon: '💪' },
  { value: 'errands',  label: 'Errands',  icon: '🛒' },
  { value: 'learning', label: 'Learning', icon: '📚' },
]

const PRIORITIES = [
  { value: 'high',   label: 'High',   color: 'bg-red-100 text-red-600 border-red-200'    },
  { value: 'medium', label: 'Medium', color: 'bg-amber-100 text-amber-600 border-amber-200' },
  { value: 'low',    label: 'Low',    color: 'bg-emerald-100 text-emerald-600 border-emerald-200' },
]

export default function AddTask({ onAdd, onClose }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')
  const [category, setCategory] = useState('general')
  const [estimatedMinutes, setEstimatedMinutes] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd({
      text: trimmed,
      priority,
      category,
      estimatedMinutes: estimatedMinutes ? parseInt(estimatedMinutes) : null,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end" onClick={onClose}>
      <div
        className="bg-white rounded-t-3xl p-6 shadow-2xl max-w-md w-full mx-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Handle bar */}
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-6" />

        <h2 className="text-xl font-bold text-gray-800 mb-5">New Task</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Task text */}
          <div>
            <textarea
              ref={inputRef}
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="What do you need to do?"
              rows={2}
              className="w-full px-4 py-3 rounded-xl border border-violet-200 focus:outline-none focus:ring-2 focus:ring-violet-400 text-gray-800 placeholder-gray-400 resize-none text-sm"
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSubmit(e)
                }
              }}
            />
          </div>

          {/* Category */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Category</p>
            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setCategory(cat.value)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-all ${
                    category === cat.value
                      ? 'bg-violet-100 border-violet-300 text-violet-700'
                      : 'bg-gray-50 border-gray-200 text-gray-600 hover:border-violet-200'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span className="text-xs">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Priority */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Priority</p>
            <div className="flex gap-2">
              {PRIORITIES.map(p => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPriority(p.value)}
                  className={`flex-1 py-2 rounded-xl border text-xs font-semibold transition-all ${
                    priority === p.value
                      ? p.color
                      : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Time estimate */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Time estimate (optional)
            </p>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={estimatedMinutes}
                onChange={e => setEstimatedMinutes(e.target.value)}
                placeholder="e.g. 30"
                min="1"
                max="480"
                className="w-24 px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm text-gray-700"
              />
              <span className="text-sm text-gray-400">minutes</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!text.trim()}
              className="flex-1 py-3 rounded-xl bg-violet-600 text-white font-semibold text-sm hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
            >
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
