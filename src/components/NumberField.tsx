interface NumberFieldProps {
  label: string
  value: number | undefined
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  suffix?: string
  helpText?: string
  required?: boolean
}

export default function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  suffix,
  helpText,
  required,
}: NumberFieldProps) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
        {required && <span className="text-rose-500"> *</span>}
      </span>
      <div className="mt-1 flex items-center gap-2">
        <input
          type="number"
          className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          value={value ?? ''}
          min={min}
          max={max}
          step={step}
          required={required}
          onChange={(e) => onChange(e.target.valueAsNumber)}
        />
        {suffix && <span className="text-sm text-slate-500 w-10">{suffix}</span>}
      </div>
      {helpText && <p className="mt-1 text-xs text-slate-400">{helpText}</p>}
    </label>
  )
}
