import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { deleteAssessment, loadAssessments } from '../lib/storage'
import type { AssessmentResult } from '../types'

const TEAL = '#0d9488'

export default function Dashboard() {
  const [assessments, setAssessments] = useState<AssessmentResult[]>(() =>
    loadAssessments(),
  )

  function handleDelete(id: string) {
    deleteAssessment(id)
    setAssessments(loadAssessments())
  }

  if (assessments.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-semibold mb-2">Welcome to FitCheck</h1>
        <p className="text-slate-500 mb-6 max-w-md mx-auto">
          Take a quick fitness assessment to get scored on body composition,
          cardio, strength, flexibility, and lifestyle — with personalized
          recommendations.
        </p>
        <Link
          to="/assessment"
          className="inline-block px-6 py-3 rounded-lg text-sm font-medium bg-teal-600 text-white"
        >
          Start Your First Assessment
        </Link>
      </div>
    )
  }

  const chartData = [...assessments]
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
    .map((a) => ({
      date: new Date(a.createdAt).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
      }),
      score: a.overallScore,
    }))

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Your Progress</h1>
        <Link
          to="/assessment"
          className="px-4 py-2 rounded-lg text-sm font-medium bg-teal-600 text-white"
        >
          New Assessment
        </Link>
      </div>

      {chartData.length > 1 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 mb-6">
          <h2 className="text-sm font-medium text-slate-500 mb-3">
            Overall score over time
          </h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-slate-100 dark:text-slate-800" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} stroke="currentColor" className="text-slate-400" />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8 }}
                formatter={(value) => [`${value}`, 'Score']}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke={TEAL}
                strokeWidth={2}
                dot={{ r: 4, fill: TEAL }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="space-y-3">
        {assessments.map((a) => (
          <div
            key={a.id}
            className="flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4"
          >
            <div>
              <p className="text-sm text-slate-500">
                {new Date(a.createdAt).toLocaleString()}
              </p>
              <p className="font-medium">
                Overall: {a.overallScore}/100 — {a.overallRating}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to={`/results/${a.id}`}
                className="text-sm font-medium text-teal-600 hover:underline"
              >
                View
              </Link>
              <Link
                to={`/assessment?retakeId=${a.id}`}
                className="text-sm font-medium text-slate-500 hover:underline"
              >
                Retake
              </Link>
              <button
                type="button"
                onClick={() => handleDelete(a.id)}
                className="text-sm font-medium text-slate-400 hover:text-rose-500"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
