import { baseApi } from '@/services/baseApi'

export type Restaurant = {
  _id: string
  name: string
  description?: string
  image?: string
  cuisine?: string
  location?: string
  status: 'active' | 'inactive'
  isDeleted?: boolean
  createdAt: string
  updatedAt: string
}

export type RestaurantsResponse = {
  success: boolean
  statusCode: number
  message: string
  data: Restaurant[]
}

export type RestaurantResponse = {
  success: boolean
  statusCode: number
  message: string
  data: Restaurant
}

export const restaurantApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getRestaurants: build.query<RestaurantsResponse, { status?: string } | void>({
      query: (params) => ({ url: '/restaurants', method: 'GET', params: params ?? {} }),
      providesTags: [{ type: 'Restaurant' as const, id: 'LIST' }],
    }),
    getRestaurantById: build.query<RestaurantResponse, string>({
      query: (id) => ({ url: `/restaurants/${id}`, method: 'GET' }),
      providesTags: (_r, _e, id) => [{ type: 'Restaurant' as const, id }],
    }),
    createRestaurant: build.mutation<RestaurantResponse, FormData>({
      query: (body) => ({ url: '/restaurants', method: 'POST', body }),
      invalidatesTags: [{ type: 'Restaurant', id: 'LIST' }],
    }),
    updateRestaurant: build.mutation<RestaurantResponse, { id: string; data: FormData }>({
      query: ({ id, data }) => ({ url: `/restaurants/${id}`, method: 'PATCH', body: data }),
      invalidatesTags: (_r, _e, { id }) => [{ type: 'Restaurant', id }, { type: 'Restaurant', id: 'LIST' }],
    }),
    deleteRestaurant: build.mutation<RestaurantResponse, string>({
      query: (id) => ({ url: `/restaurants/${id}`, method: 'DELETE' }),
      invalidatesTags: (_r, _e, id) => [{ type: 'Restaurant', id }, { type: 'Restaurant', id: 'LIST' }],
    }),
  }),
  overrideExisting: true,
})

export const {
  useGetRestaurantsQuery,
  useGetRestaurantByIdQuery,
  useCreateRestaurantMutation,
  useUpdateRestaurantMutation,
  useDeleteRestaurantMutation,
} = restaurantApi
