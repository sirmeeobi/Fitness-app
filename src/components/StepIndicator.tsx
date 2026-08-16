interface StepIndicatorProps {
  steps: string[]
  currentStep: number
}

export default function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <ol className="flex items-center gap-2 mb-6">
      {steps.map((label, i) => {
        const isDone = i < currentStep
        const isCurrent = i === currentStep
        return (
          <li key={label} className="flex-1 flex items-center gap-2">
            <div
              className={`h-2 flex-1 rounded-full transition-colors ${
                isDone || isCurrent
                  ? 'bg-teal-600'
                  : 'bg-slate-200 dark:bg-slate-800'
              }`}
              title={label}
            />
          </li>
        )
      })}
    </ol>
  )
}
