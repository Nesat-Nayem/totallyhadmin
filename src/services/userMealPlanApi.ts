import { baseApi } from '@/services/baseApi'

export type UserMealPlan = {
  _id: string
  userId: { _id: string; name: string; email: string; phone: string } | string
  mealPlanId: { _id: string; title: string; price: number } | string
  mealPlanTitle: string
  selectedWeeks: number
  selectedDays: number
  calorieOption: string
  startDate: string
  address: {
    street?: string
    building?: string
    flatNo?: string
    landmark?: string
    city?: string
    area?: string
    locationType?: string
  }
  totalAmount: number
  paymentId?: string
  paymentStatus: 'pending' | 'paid' | 'failed'
  status: 'active' | 'hold' | 'cancelled' | 'completed'
  createdAt: string
  updatedAt: string
}

export const userMealPlanApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTodayPlansSold: build.query<{ data: UserMealPlan[]; meta: { total: number; totalRevenue: number } }, void>({
      query: () => ({ url: '/user-meal-plans/today', method: 'GET' }),
      providesTags: ['UserMealPlan' as any],
    }),
    getAllPlansSold: build.query<
      { data: UserMealPlan[]; meta: { total: number; totalRevenue: number; page: number; limit: number } },
      { page?: number; limit?: number; date?: string } | void
    >({
      query: (params) => ({ url: '/user-meal-plans/all-sold', method: 'GET', params: params ?? {} }),
      providesTags: ['UserMealPlan' as any],
    }),
  }),
  overrideExisting: true,
})

export const { useGetTodayPlansSoldQuery, useGetAllPlansSoldQuery } = userMealPlanApi
