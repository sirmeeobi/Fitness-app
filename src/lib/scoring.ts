import type {
  AssessmentInput,
  AssessmentResult,
  Category,
  CategoryScore,
  Gender,
  RatingLabel,
} from '../types'

// ---- generic helpers ----------------------------------------------------

type Point = { v: number; score: number }

/** Piecewise-linear interpolation across score breakpoints. Works for both
 * "higher is better" (ascending score) and "lower is better" (descending
 * score) metrics, as long as `points` is sorted ascending by `v`. */
function piecewiseScore(value: number, points: Point[]): number {
  if (value <= points[0].v) return points[0].score
  const last = points[points.length - 1]
  if (value >= last.v) return last.score
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i]
    const b = points[i + 1]
    if (value >= a.v && value <= b.v) {
      const t = (value - a.v) / (b.v - a.v)
      return Math.round(a.score + t * (b.score - a.score))
    }
  }
  return last.score
}

function ratingFromScore(score: number): RatingLabel {
  if (score >= 90) return 'Excellent'
  if (score >= 75) return 'Very Good'
  if (score >= 55) return 'Good'
  if (score >= 35) return 'Fair'
  return 'Poor'
}

type AgeBracket = '20-29' | '30-39' | '40-49' | '50-59' | '60+'

function ageBracket(age: number): AgeBracket {
  if (age < 30) return '20-29'
  if (age < 40) return '30-39'
  if (age < 50) return '40-49'
  if (age < 60) return '50-59'
  return '60+'
}

// ---- BMI ------------------------------------------------------------------

export function calcBmi(heightCm: number, weightKg: number): number {
  const heightM = heightCm / 100
  return weightKg / (heightM * heightM)
}

export function bmiCategory(bmi: number): string {
  if (bmi < 18.5) return 'Underweight'
  if (bmi < 25) return 'Normal weight'
  if (bmi < 30) return 'Overweight'
  return 'Obese'
}

// ---- Body fat % (US Navy method) ------------------------------------------

export function calcBodyFatPct(
  gender: Gender,
  heightCm: number,
  waistCm?: number,
  neckCm?: number,
  hipCm?: number,
): number | undefined {
  if (!waistCm || !neckCm) return undefined
  const log10 = (n: number) => Math.log10(n)
  if (gender === 'male') {
    if (waistCm <= neckCm) return undefined
    return (
      495 /
        (1.0324 - 0.19077 * log10(waistCm - neckCm) + 0.15456 * log10(heightCm)) -
      450
    )
  }
  if (!hipCm) return undefined
  const circumference = waistCm + hipCm - neckCm
  if (circumference <= 0) return undefined
  return (
    495 /
      (1.29579 - 0.35004 * log10(circumference) + 0.221 * log10(heightCm)) -
    450
  )
}

// ---- Push-ups (strength) ---------------------------------------------------
// Reps to exhaustion, approximate norms by age/gender (5-tier).

const PUSH_UP_NORMS: Record<Gender, Record<AgeBracket, Point[]>> = {
  male: {
    '20-29': [{ v: 5, score: 10 }, { v: 12, score: 35 }, { v: 17, score: 55 }, { v: 22, score: 75 }, { v: 29, score: 90 }, { v: 36, score: 100 }],
    '30-39': [{ v: 3, score: 10 }, { v: 10, score: 35 }, { v: 12, score: 55 }, { v: 17, score: 75 }, { v: 22, score: 90 }, { v: 30, score: 100 }],
    '40-49': [{ v: 2, score: 10 }, { v: 7, score: 35 }, { v: 10, score: 55 }, { v: 13, score: 75 }, { v: 17, score: 90 }, { v: 25, score: 100 }],
    '50-59': [{ v: 1, score: 10 }, { v: 5, score: 35 }, { v: 7, score: 55 }, { v: 10, score: 75 }, { v: 13, score: 90 }, { v: 21, score: 100 }],
    '60+': [{ v: 0, score: 10 }, { v: 3, score: 35 }, { v: 5, score: 55 }, { v: 8, score: 75 }, { v: 11, score: 90 }, { v: 18, score: 100 }],
  },
  female: {
    '20-29': [{ v: 2, score: 10 }, { v: 6, score: 35 }, { v: 10, score: 55 }, { v: 15, score: 75 }, { v: 21, score: 90 }, { v: 30, score: 100 }],
    '30-39': [{ v: 1, score: 10 }, { v: 5, score: 35 }, { v: 8, score: 55 }, { v: 13, score: 75 }, { v: 20, score: 90 }, { v: 27, score: 100 }],
    '40-49': [{ v: 0, score: 10 }, { v: 3, score: 35 }, { v: 6, score: 55 }, { v: 11, score: 75 }, { v: 15, score: 90 }, { v: 24, score: 100 }],
    '50-59': [{ v: 0, score: 10 }, { v: 2, score: 35 }, { v: 5, score: 55 }, { v: 7, score: 75 }, { v: 11, score: 90 }, { v: 21, score: 100 }],
    '60+': [{ v: 0, score: 10 }, { v: 1, score: 35 }, { v: 3, score: 55 }, { v: 5, score: 75 }, { v: 12, score: 90 }, { v: 17, score: 100 }],
  },
}

function scorePushUps(gender: Gender, age: number, reps: number): number {
  return piecewiseScore(reps, PUSH_UP_NORMS[gender][ageBracket(age)])
}

// ---- Plank hold (core strength) --------------------------------------------

const PLANK_NORMS: Record<AgeBracket, Point[]> = {
  '20-29': [{ v: 10, score: 10 }, { v: 30, score: 35 }, { v: 60, score: 55 }, { v: 90, score: 75 }, { v: 120, score: 90 }, { v: 180, score: 100 }],
  '30-39': [{ v: 8, score: 10 }, { v: 25, score: 35 }, { v: 50, score: 55 }, { v: 80, score: 75 }, { v: 110, score: 90 }, { v: 170, score: 100 }],
  '40-49': [{ v: 6, score: 10 }, { v: 20, score: 35 }, { v: 45, score: 55 }, { v: 70, score: 75 }, { v: 100, score: 90 }, { v: 150, score: 100 }],
  '50-59': [{ v: 5, score: 10 }, { v: 15, score: 35 }, { v: 40, score: 55 }, { v: 60, score: 75 }, { v: 90, score: 90 }, { v: 130, score: 100 }],
  '60+': [{ v: 4, score: 10 }, { v: 10, score: 35 }, { v: 35, score: 55 }, { v: 50, score: 75 }, { v: 80, score: 90 }, { v: 110, score: 100 }],
}

function scorePlank(age: number, seconds: number): number {
  return piecewiseScore(seconds, PLANK_NORMS[ageBracket(age)])
}

// ---- Sit and reach (flexibility) -------------------------------------------
// cm reached past toes; negative values mean short of toes.

const SIT_REACH_NORMS: Point[] = [
  { v: -12, score: 10 },
  { v: -8, score: 35 },
  { v: -1, score: 55 },
  { v: 5, score: 75 },
  { v: 11, score: 90 },
  { v: 17, score: 100 },
]

function scoreSitReach(cm: number): number {
  return piecewiseScore(cm, SIT_REACH_NORMS)
}

// ---- Mile run (cardio endurance) — lower time is better --------------------

const MILE_NORMS: Record<Gender, Record<AgeBracket, Point[]>> = {
  male: {
    '20-29': [{ v: 8.0, score: 100 }, { v: 9.5, score: 90 }, { v: 11, score: 75 }, { v: 13, score: 55 }, { v: 15, score: 35 }, { v: 18, score: 10 }],
    '30-39': [{ v: 8.5, score: 100 }, { v: 10, score: 90 }, { v: 11.5, score: 75 }, { v: 13.5, score: 55 }, { v: 15.5, score: 35 }, { v: 18.5, score: 10 }],
    '40-49': [{ v: 9, score: 100 }, { v: 10.5, score: 90 }, { v: 12.5, score: 75 }, { v: 14.5, score: 55 }, { v: 16.5, score: 35 }, { v: 19.5, score: 10 }],
    '50-59': [{ v: 9.5, score: 100 }, { v: 11.5, score: 90 }, { v: 13.5, score: 75 }, { v: 16, score: 55 }, { v: 18, score: 35 }, { v: 21, score: 10 }],
    '60+': [{ v: 10.5, score: 100 }, { v: 13, score: 90 }, { v: 15.5, score: 75 }, { v: 18, score: 55 }, { v: 20.5, score: 35 }, { v: 23.5, score: 10 }],
  },
  female: {
    '20-29': [{ v: 9.5, score: 100 }, { v: 11, score: 90 }, { v: 12.5, score: 75 }, { v: 15, score: 55 }, { v: 17, score: 35 }, { v: 20, score: 10 }],
    '30-39': [{ v: 10, score: 100 }, { v: 11.5, score: 90 }, { v: 13.5, score: 75 }, { v: 16, score: 55 }, { v: 18, score: 35 }, { v: 21, score: 10 }],
    '40-49': [{ v: 10.5, score: 100 }, { v: 12.5, score: 90 }, { v: 14.5, score: 75 }, { v: 17, score: 55 }, { v: 19, score: 35 }, { v: 22, score: 10 }],
    '50-59': [{ v: 11.5, score: 100 }, { v: 13.5, score: 90 }, { v: 16, score: 75 }, { v: 18.5, score: 55 }, { v: 20.5, score: 35 }, { v: 23.5, score: 10 }],
    '60+': [{ v: 13, score: 100 }, { v: 15.5, score: 90 }, { v: 18, score: 75 }, { v: 21, score: 55 }, { v: 23, score: 35 }, { v: 26, score: 10 }],
  },
}

function scoreMile(gender: Gender, age: number, minutes: number): number {
  // MILE_NORMS is sorted ascending by time with descending score; piecewiseScore
  // needs ascending `v`, which it already is — score direction is handled
  // generically by the interpolation, not by sort order of score.
  return piecewiseScore(minutes, MILE_NORMS[gender][ageBracket(age)])
}

// ---- Lifestyle score --------------------------------------------------------

function scoreLifestyle(input: AssessmentInput): number {
  const { activityDaysPerWeek, sleepHours, stressLevel, dietQuality, smoker } =
    input.lifestyle

  const activityScore = piecewiseScore(activityDaysPerWeek, [
    { v: 0, score: 10 },
    { v: 1, score: 30 },
    { v: 3, score: 60 },
    { v: 5, score: 85 },
    { v: 7, score: 100 },
  ])

  const sleepScore = piecewiseScore(sleepHours, [
    { v: 4, score: 10 },
    { v: 5.5, score: 40 },
    { v: 6.5, score: 65 },
    { v: 7.5, score: 100 },
    { v: 9, score: 85 },
    { v: 11, score: 50 },
  ])

  const stressScore = piecewiseScore(stressLevel, [
    { v: 1, score: 100 },
    { v: 2, score: 80 },
    { v: 3, score: 55 },
    { v: 4, score: 30 },
    { v: 5, score: 10 },
  ])

  const dietScore = piecewiseScore(dietQuality, [
    { v: 1, score: 10 },
    { v: 2, score: 30 },
    { v: 3, score: 55 },
    { v: 4, score: 80 },
    { v: 5, score: 100 },
  ])

  const smokerPenalty = smoker ? 20 : 0

  const raw =
    activityScore * 0.35 +
    sleepScore * 0.25 +
    stressScore * 0.2 +
    dietScore * 0.2 -
    smokerPenalty

  return Math.max(0, Math.min(100, Math.round(raw)))
}

// ---- Recommendations ---------------------------------------------------

const RECOMMENDATIONS: Record<Category, { low: string; mid: string }> = {
  bodyComposition: {
    low: 'Focus on gradual, sustainable fat loss through a modest calorie deficit and regular strength training to preserve muscle.',
    mid: 'Maintain current body composition with consistent training and balanced nutrition; consider body-fat tracking over time rather than weight alone.',
  },
  cardio: {
    low: 'Build an aerobic base with 3-4 sessions/week of brisk walking, cycling, or jogging, gradually increasing duration before intensity.',
    mid: 'Add 1-2 interval sessions per week to push your cardio fitness from good to excellent.',
  },
  strength: {
    low: 'Start a structured strength routine (2-3x/week) covering push, pull, and core movements — bodyweight is fine to begin.',
    mid: 'Progressively overload your strength work and add variety (weighted push-ups, resistance bands) to keep improving.',
  },
  flexibility: {
    low: 'Add 10 minutes of daily stretching or a weekly mobility/yoga session, especially for hamstrings and lower back.',
    mid: 'Keep up regular stretching; consider dynamic warm-ups before workouts to maintain range of motion.',
  },
  lifestyle: {
    low: 'Prioritize sleep consistency (7-9 hrs), reduce stress where possible, and aim for at least 3 active days per week.',
    mid: 'Small refinements — a bit more sleep or a couple more veggie-forward meals — can push your lifestyle score even higher.',
  },
}

function buildRecommendations(categoryScores: CategoryScore[]): string[] {
  const sorted = [...categoryScores].sort((a, b) => a.score - b.score)
  const recs: string[] = []
  for (const cs of sorted.slice(0, 3)) {
    const bucket = RECOMMENDATIONS[cs.category]
    recs.push(cs.score < 60 ? bucket.low : bucket.mid)
  }
  return recs
}

// ---- Main entry point --------------------------------------------------

type ScoredAssessment = Omit<AssessmentResult, 'id' | 'createdAt' | 'updatedAt'>

export function scoreAssessment(input: AssessmentInput): ScoredAssessment {
  const { profile, bodyMetrics, physicalTests } = input
  const bmi = calcBmi(profile.heightCm, profile.weightKg)
  const bodyFatPct = calcBodyFatPct(
    profile.gender,
    profile.heightCm,
    bodyMetrics.waistCm,
    bodyMetrics.neckCm,
    bodyMetrics.hipCm,
  )

  // Body composition score: prefer body-fat estimate when available, else BMI-based.
  let bodyCompScore: number
  let bodyCompDetail: string
  if (bodyFatPct !== undefined) {
    const idealRange: Point[] =
      profile.gender === 'male'
        ? [{ v: 6, score: 90 }, { v: 14, score: 100 }, { v: 20, score: 75 }, { v: 25, score: 55 }, { v: 30, score: 30 }, { v: 38, score: 10 }]
        : [{ v: 14, score: 90 }, { v: 21, score: 100 }, { v: 27, score: 75 }, { v: 32, score: 55 }, { v: 37, score: 30 }, { v: 45, score: 10 }]
    bodyCompScore = piecewiseScore(bodyFatPct, idealRange)
    bodyCompDetail = `Estimated body fat ${bodyFatPct.toFixed(1)}%`
  } else {
    const bmiPoints: Point[] = [
      { v: 16, score: 20 },
      { v: 18.5, score: 70 },
      { v: 22, score: 100 },
      { v: 25, score: 80 },
      { v: 30, score: 45 },
      { v: 35, score: 15 },
    ]
    bodyCompScore = piecewiseScore(bmi, bmiPoints)
    bodyCompDetail = `BMI ${bmi.toFixed(1)} (${bmiCategory(bmi)}) — add waist/neck/hip measurements for a more accurate body-fat estimate`
  }

  const cardioScore = scoreMile(profile.gender, profile.age, physicalTests.mileTimeMinutes)
  const strengthScore = Math.round(
    (scorePushUps(profile.gender, profile.age, physicalTests.pushUps) +
      scorePlank(profile.age, physicalTests.plankSeconds)) /
      2,
  )
  const flexibilityScore = scoreSitReach(physicalTests.sitAndReachCm)
  const lifestyleScore = scoreLifestyle(input)

  const categoryScores: CategoryScore[] = [
    {
      category: 'bodyComposition',
      score: bodyCompScore,
      rating: ratingFromScore(bodyCompScore),
      detail: bodyCompDetail,
    },
    {
      category: 'cardio',
      score: cardioScore,
      rating: ratingFromScore(cardioScore),
      detail: `Mile run: ${physicalTests.mileTimeMinutes} min`,
    },
    {
      category: 'strength',
      score: strengthScore,
      rating: ratingFromScore(strengthScore),
      detail: `${physicalTests.pushUps} push-ups, ${physicalTests.plankSeconds}s plank`,
    },
    {
      category: 'flexibility',
      score: flexibilityScore,
      rating: ratingFromScore(flexibilityScore),
      detail: `Sit-and-reach: ${physicalTests.sitAndReachCm} cm`,
    },
    {
      category: 'lifestyle',
      score: lifestyleScore,
      rating: ratingFromScore(lifestyleScore),
      detail: `${input.lifestyle.activityDaysPerWeek} active days/wk, ${input.lifestyle.sleepHours}h sleep`,
    },
  ]

  const overallScore = Math.round(
    categoryScores.reduce((sum, c) => sum + c.score, 0) / categoryScores.length,
  )

  return {
    input,
    bmi,
    bmiCategory: bmiCategory(bmi),
    bodyFatPct,
    categoryScores,
    overallScore,
    overallRating: ratingFromScore(overallScore),
    recommendations: buildRecommendations(categoryScores),
  }
}

export function runAssessment(input: AssessmentInput): AssessmentResult {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...scoreAssessment(input),
  }
}
