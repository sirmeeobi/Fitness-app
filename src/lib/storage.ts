import { scoreAssessment } from './scoring'
import type { AssessmentInput, AssessmentResult } from '../types'

const STORAGE_KEY = 'fitness-assessments-v1'

export function loadAssessments(): AssessmentResult[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as AssessmentResult[]
    return parsed.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  } catch {
    return []
  }
}

export function saveAssessment(result: AssessmentResult): void {
  const existing = loadAssessments()
  existing.unshift(result)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing))
}

export function updateAssessment(
  id: string,
  input: AssessmentInput,
): AssessmentResult | undefined {
  const existing = loadAssessments()
  const idx = existing.findIndex((a) => a.id === id)
  if (idx === -1) return undefined
  const updated: AssessmentResult = {
    ...scoreAssessment(input),
    id: existing[idx].id,
    createdAt: existing[idx].createdAt,
    updatedAt: new Date().toISOString(),
  }
  existing[idx] = updated
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing))
  return updated
}

export function deleteAssessment(id: string): void {
  const existing = loadAssessments().filter((a) => a.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing))
}

export function getAssessment(id: string): AssessmentResult | undefined {
  return loadAssessments().find((a) => a.id === id)
}
