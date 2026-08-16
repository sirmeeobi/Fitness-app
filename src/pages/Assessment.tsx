import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import NumberField from '../components/NumberField'
import StepIndicator from '../components/StepIndicator'
import { runAssessment } from '../lib/scoring'
import { getAssessment, saveAssessment, updateAssessment } from '../lib/storage'
import type {
  BodyMetrics,
  Gender,
  Lifestyle,
  PhysicalTests,
  Profile,
} from '../types'

const STEP_LABELS = ['Profile', 'Body Metrics', 'Physical Tests', 'Lifestyle']

const DEFAULT_LIFESTYLE: Lifestyle = {
  activityDaysPerWeek: 3,
  sleepHours: 7,
  stressLevel: 3,
  dietQuality: 3,
  smoker: false,
}

export default function Assessment() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const editId = searchParams.get('editId')
  const retakeId = searchParams.get('retakeId')
  const prefillSource = editId
    ? getAssessment(editId)
    : retakeId
      ? getAssessment(retakeId)
      : undefined

  const [step, setStep] = useState(0)

  const [profile, setProfile] = useState<Partial<Profile>>(
    prefillSource?.input.profile ?? { gender: 'male' },
  )
  const [bodyMetrics, setBodyMetrics] = useState<BodyMetrics>(
    prefillSource?.input.bodyMetrics ?? {},
  )
  const [physicalTests, setPhysicalTests] = useState<Partial<PhysicalTests>>(
    prefillSource?.input.physicalTests ?? {},
  )
  const [lifestyle, setLifestyle] = useState<Lifestyle>(
    prefillSource?.input.lifestyle ?? DEFAULT_LIFESTYLE,
  )

  const isProfileValid =
    !!profile.age && !!profile.gender && !!profile.heightCm && !!profile.weightKg
  const isTestsValid =
    physicalTests.pushUps !== undefined &&
    physicalTests.plankSeconds !== undefined &&
    physicalTests.sitAndReachCm !== undefined &&
    physicalTests.mileTimeMinutes !== undefined

  function canProceed() {
    if (step === 0) return isProfileValid
    if (step === 2) return isTestsValid
    return true
  }

  function handleSubmit() {
    if (!isProfileValid || !isTestsValid) return
    const input = {
      profile: profile as Profile,
      bodyMetrics,
      physicalTests: physicalTests as PhysicalTests,
      lifestyle,
    }
    if (editId) {
      const result = updateAssessment(editId, input)
      if (result) navigate(`/results/${result.id}`)
      return
    }
    const result = runAssessment(input)
    saveAssessment(result)
    navigate(`/results/${result.id}`)
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-1">
        {editId ? 'Edit Assessment' : 'New Assessment'}
      </h1>
      {retakeId && (
        <p className="text-sm text-teal-600 mb-1">
          Pre-filled from a previous assessment — adjust anything that's changed.
        </p>
      )}
      <p className="text-slate-500 text-sm mb-6">{STEP_LABELS[step]}</p>
      <StepIndicator steps={STEP_LABELS} currentStep={step} />

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        {step === 0 && (
          <>
            <NumberField
              label="Age"
              value={profile.age}
              onChange={(v) => setProfile((p) => ({ ...p, age: v }))}
              min={13}
              max={100}
              suffix="yrs"
              required
            />
            <label className="block">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Gender <span className="text-rose-500">*</span>
              </span>
              <p className="mt-1 text-xs text-slate-400 mb-2">
                Used to apply the correct physical-test norm tables.
              </p>
              <div className="flex gap-2">
                {(['male', 'female'] as Gender[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setProfile((p) => ({ ...p, gender: g }))}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border capitalize ${
                      profile.gender === g
                        ? 'bg-teal-600 border-teal-600 text-white'
                        : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </label>
            <NumberField
              label="Height"
              value={profile.heightCm}
              onChange={(v) => setProfile((p) => ({ ...p, heightCm: v }))}
              min={100}
              max={250}
              suffix="cm"
              required
            />
            <NumberField
              label="Weight"
              value={profile.weightKg}
              onChange={(v) => setProfile((p) => ({ ...p, weightKg: v }))}
              min={30}
              max={300}
              suffix="kg"
              required
            />
          </>
        )}

        {step === 1 && (
          <>
            <p className="text-sm text-slate-500 -mt-1 mb-2">
              Optional — add these for a more accurate body-fat estimate (US Navy
              method) instead of BMI alone. Skip if you don't have a tape measure
              handy.
            </p>
            <NumberField
              label="Waist circumference"
              value={bodyMetrics.waistCm}
              onChange={(v) => setBodyMetrics((b) => ({ ...b, waistCm: v }))}
              min={40}
              max={200}
              suffix="cm"
            />
            <NumberField
              label="Neck circumference"
              value={bodyMetrics.neckCm}
              onChange={(v) => setBodyMetrics((b) => ({ ...b, neckCm: v }))}
              min={20}
              max={70}
              suffix="cm"
            />
            {profile.gender === 'female' && (
              <NumberField
                label="Hip circumference"
                value={bodyMetrics.hipCm}
                onChange={(v) => setBodyMetrics((b) => ({ ...b, hipCm: v }))}
                min={40}
                max={200}
                suffix="cm"
              />
            )}
            <NumberField
              label="Resting heart rate"
              value={bodyMetrics.restingHeartRate}
              onChange={(v) =>
                setBodyMetrics((b) => ({ ...b, restingHeartRate: v }))
              }
              min={30}
              max={150}
              suffix="bpm"
            />
          </>
        )}

        {step === 2 && (
          <>
            <NumberField
              label="Push-ups (max reps, good form, to failure)"
              value={physicalTests.pushUps}
              onChange={(v) => setPhysicalTests((p) => ({ ...p, pushUps: v }))}
              min={0}
              max={200}
              suffix="reps"
              required
            />
            <NumberField
              label="Plank hold"
              value={physicalTests.plankSeconds}
              onChange={(v) =>
                setPhysicalTests((p) => ({ ...p, plankSeconds: v }))
              }
              min={0}
              max={600}
              suffix="sec"
              required
            />
            <NumberField
              label="Sit-and-reach (distance past toes; negative if short)"
              value={physicalTests.sitAndReachCm}
              onChange={(v) =>
                setPhysicalTests((p) => ({ ...p, sitAndReachCm: v }))
              }
              min={-30}
              max={40}
              suffix="cm"
              required
            />
            <NumberField
              label="1-mile run time"
              value={physicalTests.mileTimeMinutes}
              onChange={(v) =>
                setPhysicalTests((p) => ({ ...p, mileTimeMinutes: v }))
              }
              min={4}
              max={30}
              step={0.1}
              suffix="min"
              required
            />
          </>
        )}

        {step === 3 && (
          <>
            <NumberField
              label="Active days per week (30+ min exercise)"
              value={lifestyle.activityDaysPerWeek}
              onChange={(v) =>
                setLifestyle((l) => ({ ...l, activityDaysPerWeek: v }))
              }
              min={0}
              max={7}
              suffix="days"
              required
            />
            <NumberField
              label="Average sleep"
              value={lifestyle.sleepHours}
              onChange={(v) => setLifestyle((l) => ({ ...l, sleepHours: v }))}
              min={3}
              max={12}
              step={0.5}
              suffix="hrs"
              required
            />
            <RatingSlider
              label="Stress level"
              value={lifestyle.stressLevel}
              onChange={(v) => setLifestyle((l) => ({ ...l, stressLevel: v }))}
              lowLabel="Low"
              highLabel="High"
            />
            <RatingSlider
              label="Diet quality"
              value={lifestyle.dietQuality}
              onChange={(v) => setLifestyle((l) => ({ ...l, dietQuality: v }))}
              lowLabel="Poor"
              highLabel="Excellent"
            />
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={lifestyle.smoker}
                onChange={(e) =>
                  setLifestyle((l) => ({ ...l, smoker: e.target.checked }))
                }
                className="h-4 w-4 rounded border-slate-300"
              />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                I currently smoke
              </span>
            </label>
          </>
        )}
      </div>

      <div className="flex justify-between mt-6">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="px-4 py-2 rounded-lg text-sm font-medium border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-40"
        >
          Back
        </button>
        {step < STEP_LABELS.length - 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(STEP_LABELS.length - 1, s + 1))}
            disabled={!canProceed()}
            className="px-5 py-2 rounded-lg text-sm font-medium bg-teal-600 text-white disabled:opacity-40"
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!isProfileValid || !isTestsValid}
            className="px-5 py-2 rounded-lg text-sm font-medium bg-teal-600 text-white disabled:opacity-40"
          >
            {editId ? 'Save Changes' : 'See Results'}
          </button>
        )}
      </div>
    </div>
  )
}

function RatingSlider({
  label,
  value,
  onChange,
  lowLabel,
  highLabel,
}: {
  label: string
  value: number
  onChange: (v: number) => void
  lowLabel: string
  highLabel: string
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </span>
      <input
        type="range"
        min={1}
        max={5}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full mt-2 accent-teal-600"
      />
      <div className="flex justify-between text-xs text-slate-400">
        <span>{lowLabel}</span>
        <span>{highLabel}</span>
      </div>
    </label>
  )
}
