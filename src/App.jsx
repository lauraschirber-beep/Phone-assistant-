import { useState, useEffect } from 'react'
import Header from './components/Header'
import TaskList from './components/TaskList'
import AddTask from './components/AddTask'
import DayPlanner from './components/DayPlanner'
import BottomNav from './components/BottomNav'

const STORAGE_KEY = 'beep_tasks'

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })
  const [activeTab, setActiveTab] = useState('tasks') // 'tasks' | 'plan'
  const [showAdd, setShowAdd] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  function addTask(task) {
    setTasks(prev => [
      {
        id: crypto.randomUUID(),
        text: task.text,
        priority: task.priority || 'medium',
        estimatedMinutes: task.estimatedMinutes || null,
        category: task.category || 'general',
        completed: false,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ])
  }

  function toggleTask(id) {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    )
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  function updateTask(id, updates) {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, ...updates } : t)
    )
  }

  function clearCompleted() {
    setTasks(prev => prev.filter(t => !t.completed))
  }

  const pendingTasks = tasks.filter(t => !t.completed)
  const completedTasks = tasks.filter(t => t.completed)

  return (
    <div className="min-h-dvh bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 flex flex-col max-w-md mx-auto relative">
      <Header
        pendingCount={pendingTasks.length}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="flex-1 overflow-y-auto pb-24 px-4">
        {activeTab === 'tasks' ? (
          <TaskList
            pendingTasks={pendingTasks}
            completedTasks={completedTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onUpdate={updateTask}
            onClearCompleted={clearCompleted}
          />
        ) : (
          <DayPlanner tasks={pendingTasks} />
        )}
      </main>

      {activeTab === 'tasks' && (
        <button
          onClick={() => setShowAdd(true)}
          className="fixed bottom-20 right-4 w-14 h-14 bg-violet-600 text-white rounded-full shadow-lg shadow-violet-300 flex items-center justify-center text-2xl font-light hover:bg-violet-700 active:scale-95 z-10"
          aria-label="Add task"
        >
          +
        </button>
      )}

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {showAdd && (
        <AddTask onAdd={addTask} onClose={() => setShowAdd(false)} />
      )}
    </div>
  )
}
