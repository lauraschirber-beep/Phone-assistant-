import { useState } from 'react'

const PRIORITY_CONFIG = {
  high:   { label: 'High',   dot: 'bg-red-400',    text: 'text-red-500'   },
  medium: { label: 'Medium', dot: 'bg-amber-400',  text: 'text-amber-500' },
  low:    { label: 'Low',    dot: 'bg-emerald-400', text: 'text-emerald-500' },
}

const CATEGORY_ICONS = {
  general:  '📌',
  work:     '💼',
  personal: '👤',
  health:   '💪',
  errands:  '🛒',
  learning: '📚',
}

export default function TaskItem({ task, onToggle, onDelete }) {
  const [showActions, setShowActions] = useState(false)
  const priority = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium
  const icon = CATEGORY_ICONS[task.category] || CATEGORY_ICONS.general

  return (
    <div
      className={`bg-white rounded-2xl p-4 shadow-sm border transition-all ${
        task.completed
          ? 'border-gray-100 opacity-60'
          : 'border-violet-50 hover:border-violet-200'
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(task.id)}
          className={`mt-0.5 w-6 h-6 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
            task.completed
              ? 'bg-violet-500 border-violet-500 text-white'
              : 'border-gray-300 hover:border-violet-400'
          }`}
          aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
        >
          {task.completed && (
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0" onClick={() => setShowActions(v => !v)}>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base">{icon}</span>
            <p className={`text-sm font-medium leading-snug ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
              {task.text}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`flex items-center gap-1 text-xs font-medium ${priority.text}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${priority.dot}`} />
              {priority.label}
            </span>
            {task.estimatedMinutes && (
              <span className="text-xs text-gray-400 flex items-center gap-0.5">
                <span>⏱</span> {task.estimatedMinutes}m
              </span>
            )}
          </div>
        </div>

        {/* Delete */}
        <button
          onClick={() => onDelete(task.id)}
          className="text-gray-300 hover:text-red-400 p-1 rounded-lg hover:bg-red-50 transition-colors flex-shrink-0"
          aria-label="Delete task"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  )
}
