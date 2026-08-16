import { buildWeeklyProgram } from '../lib/program'
import type { CategoryScore } from '../types'

const FOCUS_COLORS: Record<string, string> = {
  Cardio: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300',
  Strength: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300',
  Mobility: 'bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300',
  Rest: 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400',
}

export default function WeeklyProgram({
  categoryScores,
  activityDaysPerWeek,
}: {
  categoryScores: CategoryScore[]
  activityDaysPerWeek: number
}) {
  const program = buildWeeklyProgram(categoryScores, activityDaysPerWeek)

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 mb-8">
      <h2 className="text-lg font-semibold mb-1">Your Weekly Plan</h2>
      <p className="text-sm text-slate-500 mb-4">
        A suggested week built around your weakest areas. Adjust days to fit your
        schedule.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-7 gap-2">
        {program.map((d) => (
          <div
            key={d.day}
            className="border border-slate-200 dark:border-slate-800 rounded-lg p-3 flex sm:flex-col sm:text-center items-center sm:items-stretch gap-2 sm:gap-1"
          >
            <span className="text-xs font-semibold text-slate-400 w-10 sm:w-auto">
              {d.day}
            </span>
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded-full self-start sm:self-center ${FOCUS_COLORS[d.focus]}`}
            >
              {d.focus}
            </span>
            <span className="text-xs text-slate-500 sm:mt-1">{d.description}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
