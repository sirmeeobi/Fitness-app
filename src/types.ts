export type Gender = 'male' | 'female'

export interface Profile {
  age: number
  gender: Gender
  heightCm: number
  weightKg: number
}

export interface BodyMetrics {
  waistCm?: number
  neckCm?: number
  hipCm?: number // required for female body-fat estimate
  restingHeartRate?: number
}

export interface PhysicalTests {
  pushUps: number
  plankSeconds: number
  sitAndReachCm: number // distance reached past toes (negative if short)
  mileTimeMinutes: number
}

export interface Lifestyle {
  activityDaysPerWeek: number // days/week of 30+ min exercise
  sleepHours: number
  stressLevel: number // 1 (low) - 5 (high)
  dietQuality: number // 1 (poor) - 5 (excellent)
  smoker: boolean
}

export interface AssessmentInput {
  profile: Profile
  bodyMetrics: BodyMetrics
  physicalTests: PhysicalTests
  lifestyle: Lifestyle
}

export type Category = 'bodyComposition' | 'cardio' | 'strength' | 'flexibility' | 'lifestyle'

export type RatingLabel = 'Poor' | 'Fair' | 'Good' | 'Very Good' | 'Excellent'

export interface CategoryScore {
  category: Category
  score: number // 0-100
  rating: RatingLabel
  detail: string
}

export interface AssessmentResult {
  id: string
  createdAt: string // ISO timestamp
  updatedAt?: string // set when an existing entry is edited in place
  input: AssessmentInput
  bmi: number
  bmiCategory: string
  bodyFatPct?: number
  categoryScores: CategoryScore[]
  overallScore: number
  overallRating: RatingLabel
  recommendations: string[]
}
