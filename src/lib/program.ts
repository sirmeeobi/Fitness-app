import type { Category, CategoryScore } from '../types'

export interface ProgramDay {
  day: string
  focus: string
  description: string
}

const DAY_NAMES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// Training-day templates by weekly training-day count, spread across the
// week so no more than two training days land back to back.
const TRAINING_TEMPLATES: Record<number, boolean[]> = {
  3: [true, false, true, false, true, false, false],
  4: [true, true, false, true, true, false, false],
  5: [true, true, false, true, true, false, true],
  6: [true, true, true, true, true, true, false],
}

const FOCUS_INFO: Record<
  Exclude<Category, 'bodyComposition' | 'lifestyle'>,
  { label: string; description: string }
> = {
  cardio: {
    label: 'Cardio',
    description: '30-40 min moderate cardio (jog, bike, swim, brisk walk) or a light interval session',
  },
  strength: {
    label: 'Strength',
    description: 'Full-body strength: push, pull, squat/hinge, and core — bodyweight or weights',
  },
  flexibility: {
    label: 'Mobility',
    description: '15-20 min stretching or a mobility/yoga session, focused on hips, hamstrings, and back',
  },
}

/** Evenly spreads `counts[i]` occurrences of category `i` across `total` slots. */
function distribute(counts: number[], total: number): number[] {
  const slots: number[] = new Array(total).fill(-1)
  counts.forEach((count, catIdx) => {
    for (let k = 0; k < count; k++) {
      let pos = Math.floor(((k + 0.5) / count) * total)
      while (slots[pos] !== -1) pos = (pos + 1) % total
      slots[pos] = catIdx
    }
  })
  return slots
}

export function buildWeeklyProgram(
  categoryScores: CategoryScore[],
  currentActivityDaysPerWeek: number,
): ProgramDay[] {
  const trainable = (['cardio', 'strength', 'flexibility'] as const)
    .map((category) => categoryScores.find((c) => c.category === category)!)
    .sort((a, b) => a.score - b.score)

  const trainingDays = Math.min(
    6,
    Math.max(3, currentActivityDaysPerWeek + 1),
  )

  // Weakest category gets the most sessions, strongest the fewest.
  const ratios = [0.45, 0.33, 0.22]
  const rawCounts = ratios.map((r) => Math.round(r * trainingDays))
  // Reconcile rounding so counts sum exactly to trainingDays.
  let diff = trainingDays - rawCounts.reduce((a, b) => a + b, 0)
  let i = 0
  while (diff !== 0) {
    rawCounts[i % 3] += diff > 0 ? 1 : -1
    diff += diff > 0 ? -1 : 1
    i++
  }
  const counts = rawCounts.map((c) => Math.max(0, c))

  const focusSlots = distribute(counts, trainingDays)
  const template = TRAINING_TEMPLATES[trainingDays]

  let slotIndex = 0
  return DAY_NAMES.map((day, i) => {
    if (template[i]) {
      const category = trainable[focusSlots[slotIndex]].category as
        | 'cardio'
        | 'strength'
        | 'flexibility'
      slotIndex++
      const info = FOCUS_INFO[category]
      return { day, focus: info.label, description: info.description }
    }
    return {
      day,
      focus: 'Rest',
      description: 'Rest or light active recovery (easy walk, gentle stretching)',
    }
  })
}
