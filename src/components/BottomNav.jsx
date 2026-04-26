export default function BottomNav({ activeTab, setActiveTab }) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-violet-100 flex safe-bottom z-20">
      <button
        onClick={() => setActiveTab('tasks')}
        className={`flex-1 flex flex-col items-center justify-center py-3 gap-1 text-xs font-medium transition-colors ${
          activeTab === 'tasks'
            ? 'text-violet-600'
            : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <span className="text-xl leading-none">
          {activeTab === 'tasks' ? '✅' : '☑️'}
        </span>
        Tasks
      </button>
      <button
        onClick={() => setActiveTab('plan')}
        className={`flex-1 flex flex-col items-center justify-center py-3 gap-1 text-xs font-medium transition-colors ${
          activeTab === 'plan'
            ? 'text-violet-600'
            : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <span className="text-xl leading-none">
          {activeTab === 'plan' ? '🗓️' : '📅'}
        </span>
        Plan My Day
      </button>
    </nav>
  )
}
