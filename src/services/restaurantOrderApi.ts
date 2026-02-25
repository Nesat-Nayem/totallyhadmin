import { baseApi } from '@/services/baseApi'

export type OrderItem = {
  menuItemId: string
  title: string
  price: number
  quantity: number
  image?: string
  choices?: Record<string, string>
}

export type RestaurantOrder = {
  _id: string
  userId: { _id: string; name: string; email: string; phone?: string } | string
  items: OrderItem[]
  subtotal: number
  deliveryCharge: number
  totalAmount: number
  billingDetails: {
    firstName: string
    lastName: string
    address: string
    city: string
    state?: string
    zip?: string
    email: string
    phone: string
    notes?: string
  }
  paymentId?: string
  paymentStatus: 'pending' | 'paid' | 'failed'
  status: 'pending' | 'confirmed' | 'preparing' | 'delivered' | 'cancelled'
  createdAt: string
  updatedAt: string
}

export type RestaurantOrdersResponse = {
  success: boolean
  data: RestaurantOrder[]
  meta: { total: number; page: number; limit: number; totalRevenue: number }
}

export const restaurantOrderApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAllRestaurantOrders: build.query<
      RestaurantOrdersResponse,
      { page?: number; limit?: number; status?: string; date?: string } | void
    >({
      query: (params) => ({ url: '/restaurant-orders/all', method: 'GET', params: params ?? {} }),
      providesTags: ['RestaurantOrder' as any],
    }),
    updateRestaurantOrderStatus: build.mutation<any, { id: string; status: string }>({
      query: ({ id, status }) => ({ url: `/restaurant-orders/${id}/status`, method: 'PATCH', body: { status } }),
      invalidatesTags: ['RestaurantOrder' as any],
    }),
  }),
  overrideExisting: true,
})

export const { useGetAllRestaurantOrdersQuery, useUpdateRestaurantOrderStatusMutation } = restaurantOrderApi
