// services/meal-planApi.ts
import { baseApi } from '@/services/baseApi'
import type {
  MealCategory,
  MealCategoryResponse,
  MealCategoriesResponse,
  MealPlanType,
  MealPlanResponse,
  MealPlansResponse,
  DeleteResponse,
} from '@/app/(admin)/pages/meal-plan/mealPlanTypes'

export const mealPlanApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ========== CATEGORIES ==========
    getAllMealCategories: builder.query<MealCategoriesResponse, void>({
      query: () => '/meal-plan/categories',
      providesTags: ['MealCategories'],
    }),

    createMealCategory: builder.mutation<MealCategoryResponse, FormData>({
      query: (formData) => ({
        url: '/meal-plan/categories',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['MealCategories'],
    }),

    updateMealCategory: builder.mutation<MealCategoryResponse, { id: string; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/meal-plan/categories/${id}`,
        method: 'PUT',
        body: formData,
      }),
      invalidatesTags: ['MealCategories'],
    }),

    deleteMealCategory: builder.mutation<DeleteResponse, string>({
      query: (id) => ({
        url: `/meal-plan/categories/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['MealCategories', 'MealPlans'],
    }),

    // ========== MEAL PLANS ==========
    getAllMealPlans: builder.query<MealPlansResponse, string | void>({
      query: (queryString = '') => `/meal-plan/meal-plans${queryString ? `?${queryString}` : ''}`,
      providesTags: ['MealPlans'],
    }),

    getMealPlanById: builder.query<MealPlanResponse, string>({
      query: (id) => `/meal-plan/meal-plans/${id}`,
      providesTags: ['MealPlans'],
    }),

    createMealPlan: builder.mutation<MealPlanResponse, FormData>({
      query: (formData) => ({
        url: '/meal-plan/meal-plans',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['MealPlans'],
    }),

    updateMealPlan: builder.mutation<MealPlanResponse, { id: string; formData: FormData }>({
      query: ({ id, formData }) => ({
        url: `/meal-plan/meal-plans/${id}`,
        method: 'PUT',
        body: formData,
      }),
      invalidatesTags: ['MealPlans'],
    }),

    deleteMealPlan: builder.mutation<DeleteResponse, string>({
      query: (id) => ({
        url: `/meal-plan/meal-plans/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['MealPlans'],
    }),
  }),
  overrideExisting: true,
})

export const {
  useGetAllMealCategoriesQuery,
  useCreateMealCategoryMutation,
  useUpdateMealCategoryMutation,
  useDeleteMealCategoryMutation,
  useGetAllMealPlansQuery,
  useGetMealPlanByIdQuery,
  useCreateMealPlanMutation,
  useUpdateMealPlanMutation,
  useDeleteMealPlanMutation,
} = mealPlanApi

// Re-export types
export type { MealCategory, MealPlanType }
