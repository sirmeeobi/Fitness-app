import type { CategoryScore } from '../types'

const CATEGORY_LABELS: Record<CategoryScore['category'], string> = {
  bodyComposition: 'Body Composition',
  cardio: 'Cardio Endurance',
  strength: 'Strength',
  flexibility: 'Flexibility',
  lifestyle: 'Lifestyle',
}

const RATING_COLORS: Record<string, string> = {
  Poor: 'bg-rose-500',
  Fair: 'bg-amber-500',
  Good: 'bg-yellow-500',
  'Very Good': 'bg-lime-500',
  Excellent: 'bg-emerald-500',
}

export default function ScoreCard({ score }: { score: CategoryScore }) {
  return (
    <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium text-slate-800 dark:text-slate-200">
          {CATEGORY_LABELS[score.category]}
        </h3>
        <span className="text-sm font-semibold text-slate-500">{score.score}/100</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-2">
        <div
          className={`h-full rounded-full ${RATING_COLORS[score.rating]}`}
          style={{ width: `${score.score}%` }}
        />
      </div>
      <div>
        <span className="text-xs font-medium text-slate-500">{score.rating}</span>
        <p className="text-xs text-slate-400 mt-0.5">{score.detail}</p>
      </div>
    </div>
  )
}
