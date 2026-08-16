import type { AssessmentResult } from '../types'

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

export function deleteAssessment(id: string): void {
  const existing = loadAssessments().filter((a) => a.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing))
}

export function getAssessment(id: string): AssessmentResult | undefined {
  return loadAssessments().find((a) => a.id === id)
}
