import { useState } from 'react'
import TaskItem from './TaskItem'

export default function TaskList({ pendingTasks, completedTasks, onToggle, onDelete, onClearCompleted }) {
  const [showCompleted, setShowCompleted] = useState(false)

  return (
    <div className="py-4 space-y-3">
      {/* Pending tasks */}
      {pendingTasks.length === 0 && completedTasks.length === 0 && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">No tasks yet!</h2>
          <p className="text-sm text-gray-400">Tap the + button to add your first task</p>
        </div>
      )}

      {pendingTasks.length === 0 && completedTasks.length > 0 && (
        <div className="text-center py-10">
          <div className="text-5xl mb-3">🎊</div>
          <h2 className="text-lg font-semibold text-gray-700">All done!</h2>
          <p className="text-sm text-gray-400 mt-1">You crushed today's tasks</p>
        </div>
      )}

      {pendingTasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}

      {/* Completed section */}
      {completedTasks.length > 0 && (
        <div className="pt-2">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => setShowCompleted(v => !v)}
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-600 font-medium"
            >
              <svg
                className={`w-4 h-4 transition-transform ${showCompleted ? 'rotate-90' : ''}`}
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
              Completed ({completedTasks.length})
            </button>
            <button
              onClick={onClearCompleted}
              className="text-xs text-red-400 hover:text-red-600 font-medium px-2 py-1 rounded-lg hover:bg-red-50"
            >
              Clear all
            </button>
          </div>

          {showCompleted && (
            <div className="space-y-2">
              {completedTasks.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={onToggle}
                  onDelete={onDelete}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
