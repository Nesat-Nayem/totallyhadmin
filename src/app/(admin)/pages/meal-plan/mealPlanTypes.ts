// types/mealPlan.types.ts

// ========== CATEGORY ==========
export interface IMealCategory {
  name: string
  slug: string
  icon?: string
  description?: string
  isActive: boolean
  createdAt?: string
  updatedAt?: string
}

// ========== PRICING ==========
export interface ICaloriePricing {
  label: string
  minCal: number
  maxCal: number
  weeklyPrice: number
  priceModifier: number
}

export interface IDaysPricing {
  option: string // "5 days", "6 days", "7 days"
  weeklyPrice: number
  priceModifier: number
}

export interface IPricing {
  baseWeeklyPrice: number
  originalWeeklyPrice?: number
  caloriesPricing: ICaloriePricing[]
  daysPricing: IDaysPricing[]
}

// ========== WEEK OFFERS ==========
export interface IWeekOffer {
  weeks: number
  offerType: 'percentage_discount' | 'bonus_weeks'
  discountPercentage?: number
  bonusWeeks?: number
  displayText?: string
  badge?: string
  banner?: string
  isActive: boolean
}

// ========== SAMPLE MENU ==========
export interface IDish {
  name: string
  image?: string
  description?: string
}

export interface IDayMenu {
  day: number // 1-5
  breakfast?: IDish
  morningSnack?: IDish
  lunch?: IDish
  afternoonSnack?: IDish
  dinner?: IDish
}

// ========== MEAL COMPOSITION ==========
export interface IMealComposition {
  meals: number
  snacks: number
  sides: number
}

// ========== CALORIE OPTION ==========
export interface ICalorieOption {
  label: string
  minCal: number
  maxCal: number
}

// ========== MAIN MEAL PLAN ==========
export interface IMealPlan {
  // Basic Info
  title: string
  description?: string
  thumbnail?: string
  images?: string[]

  // Pricing
  pricing: IPricing
  promocode: string
  // Display Badges
  discountBadge?: string
  badge?: string

  // Week Offers
  weekOffers?: IWeekOffer[]

  // Category
  category: string | IMealCategory

  // Meal Composition
  mealsComposition?: IMealComposition

  // Calorie Options
  kcalOptions?: ICalorieOption[]

  // Days Options
  availableDaysPerWeek?: string[]

  // Free Items
  freeItems?: string

  // Sample Menu
  sampleMenu?: IDayMenu[]

  // Tags
  tags?: string[]

  // Suitability
  suitableFor?: string[]

  // Nutritionist
  nutritionistConsultation?: boolean

  // Features & Highlights
  features?: string[]
  highlights?: string[]

  // Status & Visibility
  status: 'draft' | 'active' | 'inactive' | 'archived'
  isDeleted: boolean
  showOnClient: boolean
  isFeatured: boolean
  displayOrder: number

  // Metadata
  brand?: string

  // Timestamps
  createdAt?: string
  updatedAt?: string
}

// ========== API RESPONSE TYPES (with _id) ==========
export interface MealCategoryData extends IMealCategory {
  _id: string
}

export interface MealPlanData extends Omit<IMealPlan, 'category'> {
  _id: string
  category: MealCategoryData | string
}

// ========== API RESPONSES ==========
export interface MealCategoryResponse {
  success: boolean
  statusCode: number
  message: string
  data: MealCategoryData
}

export interface MealCategoriesResponse {
  success: boolean
  statusCode: number
  message: string
  data: MealCategoryData[]
}

export interface MealPlanResponse {
  success: boolean
  statusCode: number
  message: string
  data: MealPlanData
}

export interface MealPlansResponse {
  success: boolean
  statusCode: number
  message: string
  data: MealPlanData[]
  pagination?: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface DeleteResponse {
  success: boolean
  statusCode: number
  message: string
  data: null
}

// ========== LEGACY EXPORTS (for backward compatibility) ==========
export type MealCategory = MealCategoryData
export type MealPlanType = MealPlanData
