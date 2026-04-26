const today = new Date()
const DAY_NAMES = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December']

export default function Header({ pendingCount }) {
  const dayName = DAY_NAMES[today.getDay()]
  const monthName = MONTH_NAMES[today.getMonth()]
  const dateStr = `${dayName}, ${monthName} ${today.getDate()}`

  return (
    <header className="px-4 pt-12 pb-4 bg-gradient-to-br from-violet-600 to-purple-700 text-white">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-violet-200 text-sm font-medium tracking-wide uppercase mb-1">
            {dateStr}
          </p>
          <h1 className="text-3xl font-bold tracking-tight">
            Hey there!
          </h1>
          <p className="text-violet-200 mt-1 text-sm">
            {pendingCount === 0
              ? 'All done — great work!'
              : `${pendingCount} task${pendingCount !== 1 ? 's' : ''} to tackle today`}
          </p>
        </div>
        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-2xl">
          ✨
        </div>
      </div>
    </header>
  )
}
