import { Link, useNavigate, useParams } from 'react-router-dom'
import ExportBar from '../components/ExportBar'
import ScoreCard from '../components/ScoreCard'
import WeeklyProgram from '../components/WeeklyProgram'
import { getAssessment } from '../lib/storage'

const RATING_TEXT_COLORS: Record<string, string> = {
  Poor: 'text-rose-500',
  Fair: 'text-amber-500',
  Good: 'text-yellow-500',
  'Very Good': 'text-lime-500',
  Excellent: 'text-emerald-500',
}

export default function Results() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const result = id ? getAssessment(id) : undefined

  if (!result) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500 mb-4">Assessment not found.</p>
        <Link to="/" className="text-teal-600 font-medium">
          Back to dashboard
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="text-center mb-8">
        <p className="text-sm text-slate-500">
          {new Date(result.createdAt).toLocaleString()}
          {result.updatedAt && (
            <span> (edited {new Date(result.updatedAt).toLocaleString()})</span>
          )}
        </p>
        <h1 className="text-3xl font-semibold mt-1">Your Fitness Assessment</h1>
        <div className="mt-4 inline-flex flex-col items-center">
          <span className="text-6xl font-bold text-slate-900 dark:text-white">
            {result.overallScore}
          </span>
          <span className={`text-lg font-medium ${RATING_TEXT_COLORS[result.overallRating]}`}>
            {result.overallRating}
          </span>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {result.categoryScores.map((cs) => (
          <ScoreCard key={cs.category} score={cs} />
        ))}
      </div>

      <div className="bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900 rounded-xl p-6 mb-8">
        <h2 className="text-lg font-semibold mb-3 text-teal-900 dark:text-teal-200">
          Recommendations
        </h2>
        <ul className="space-y-2">
          {result.recommendations.map((rec, i) => (
            <li key={i} className="flex gap-2 text-sm text-teal-950 dark:text-teal-100">
              <span className="text-teal-600 dark:text-teal-400">•</span>
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      <WeeklyProgram
        categoryScores={result.categoryScores}
        activityDaysPerWeek={result.input.lifestyle.activityDaysPerWeek}
      />

      <ExportBar result={result} />

      <div className="print:hidden flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-5 py-2 rounded-lg text-sm font-medium border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300"
        >
          View Dashboard
        </button>
        <button
          type="button"
          onClick={() => navigate(`/assessment?editId=${result.id}`)}
          className="px-5 py-2 rounded-lg text-sm font-medium border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300"
        >
          Edit This Entry
        </button>
        <button
          type="button"
          onClick={() => navigate(`/assessment?retakeId=${result.id}`)}
          className="px-5 py-2 rounded-lg text-sm font-medium bg-teal-600 text-white"
        >
          Retake Assessment
        </button>
      </div>
    </div>
  )
}
