import * as z from 'zod'

export const mealPlanSchema = z.object({
  // Basic Info
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  category: z.string().min(1, 'Category is required'),
  brand: z.string().optional(),
  thumbnail: z.any().optional(),
  images: z.any().optional(),

  // Pricing
  basePrice: z.number().min(0, 'Base price must be non-negative'),
  currentPrice: z.number().min(0, 'Current price must be non-negative'),
  currency: z.string().optional(),
  discountBadge: z.string().optional(),
  badge: z.enum(['BEST_SELLER', 'NEW', 'POPULAR', 'TRENDING', 'LIMITED_TIME', '']).optional(),

  // Week Offers
  weekOffers: z
    .array(
      z.object({
        weeks: z.number().min(1),
        discountType: z.enum(['percentage', 'fixed_amount', 'bonus_weeks']),
        discountValue: z.number().min(0),
        displayText: z.string().optional(),
        isActive: z.boolean().optional(),
      }),
    )
    .optional(),

  // Plan Configuration
  goal: z.enum(['weight_loss', 'muscle_gain', 'maintenance', 'improve_health']).optional(),
  planType: z.enum(['international', 'arabic', 'keto', 'vegan', 'vegetarian', 'pescatarian', 'athlete', 'diabetic', 'custom']).optional(),

  // Calories & Nutrition
  kcalOptions: z
    .array(
      z.object({
        label: z.string(),
        value: z.number(),
      }),
    )
    .optional(),
  calorieRange: z
    .object({
      min: z.number().min(0),
      max: z.number().min(0),
    })
    .optional(),

  // Meal Details
  mealsPerDay: z.number().min(1).max(7).optional(),
  totalDishesAvailable: z.number().min(0).optional(),
  snacksIncluded: z.boolean().optional(),

  // Delivery & Service
  availableDaysPerWeek: z.array(z.string()).optional(),
  defaultDeliveryDays: z.array(z.enum(['saturday', 'sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday'])).optional(),
  deliveryFeatures: z.array(z.string()).optional(),
  startLeadTime: z.number().min(0).optional(),

  // Suitability
  suitableFor: z.array(z.string()).optional(),
  dietaryPreferences: z
    .object({
      allergies: z.array(z.string()).optional(),
      dislikes: z.array(z.string()).optional(),
      restrictions: z.array(z.string()).optional(),
    })
    .optional(),

  // Customization
  customizable: z.boolean().optional(),
  menuChangesAllowed: z.enum(['unlimited', 'limited', 'none']).optional(),
  substitutionsPerWeek: z.number().min(0).optional(),

  // Consultation & Support
  nutritionistIncluded: z.boolean().optional(),
  nutritionistConsultation: z.boolean().optional(),
  accountManagerAssigned: z.boolean().optional(),

  // Commitment & Payment
  minimumWeeks: z.number().min(1).optional(),
  depositRequired: z.boolean().optional(),
  depositAmount: z.number().min(0).optional(),
  pauseDaysAllowed: z.number().min(0).optional(),
  paymentOptions: z.array(z.string()).optional(),

  // Features & Highlights
  features: z.array(z.string()).optional(),
  highlights: z.array(z.string()).optional(),

  // Status & Visibility
  status: z.enum(['draft', 'active', 'inactive', 'archived']).optional(),
  showOnClient: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  displayOrder: z.number().optional(),

  // Metadata
  totalMeals: z.number().min(0).optional(),
  durationDays: z.number().min(0).optional(),
})

export type MealPlanFormData = z.infer<typeof mealPlanSchema>
