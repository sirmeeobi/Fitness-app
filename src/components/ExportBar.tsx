import { useState } from 'react'
import type { AssessmentResult } from '../types'

const CATEGORY_LABELS: Record<string, string> = {
  bodyComposition: 'Body Composition',
  cardio: 'Cardio Endurance',
  strength: 'Strength',
  flexibility: 'Flexibility',
  lifestyle: 'Lifestyle',
}

function buildSummary(result: AssessmentResult): string {
  const lines = [
    `FitCheck Results — ${new Date(result.createdAt).toLocaleDateString()}`,
    `Overall: ${result.overallScore}/100 (${result.overallRating})`,
    '',
    ...result.categoryScores.map(
      (cs) => `${CATEGORY_LABELS[cs.category]}: ${cs.score}/100 (${cs.rating})`,
    ),
  ]
  return lines.join('\n')
}

export default function ExportBar({ result }: { result: AssessmentResult }) {
  const [feedback, setFeedback] = useState<string | null>(null)

  async function handleShare() {
    const summary = buildSummary(result)
    if (navigator.share) {
      try {
        await navigator.share({ title: 'My FitCheck Results', text: summary })
      } catch {
        // user cancelled the share sheet — nothing to do
      }
      return
    }
    try {
      await navigator.clipboard.writeText(summary)
      setFeedback('Copied to clipboard')
      setTimeout(() => setFeedback(null), 2000)
    } catch {
      setFeedback('Could not copy — select and copy manually')
      setTimeout(() => setFeedback(null), 3000)
    }
  }

  return (
    <div className="print:hidden flex flex-col items-center gap-2 mb-8">
      <div className="flex justify-center gap-3">
        <button
          type="button"
          onClick={() => window.print()}
          className="px-4 py-2 rounded-lg text-sm font-medium border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300"
          title="Opens your browser's print dialog — choose 'Save as PDF' as the destination"
        >
          Download PDF
        </button>
        <button
          type="button"
          onClick={handleShare}
          className="px-4 py-2 rounded-lg text-sm font-medium border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300"
        >
          Share
        </button>
      </div>
      {feedback && <p className="text-xs text-teal-600">{feedback}</p>}
    </div>
  )
}
