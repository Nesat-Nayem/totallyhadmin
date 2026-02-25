import { baseApi } from '@/services/baseApi'

export type LocationItem = {
  _id: string
  title: string
  image: string
  address: string
  mapUrl: string
  status: 'active' | 'inactive'
  order: number
  isDeleted: boolean
  createdAt: string
  updatedAt: string
}

export type LocationsResponse = {
  success: boolean
  statusCode: number
  message: string
  data: LocationItem[]
}

export type LocationResponse = {
  success: boolean
  statusCode: number
  message: string
  data: LocationItem
}

export type DeleteLocationResponse = {
  success: boolean
  statusCode: number
  message: string
  data: LocationItem
}

// ==================== API ENDPOINTS ====================
export const locationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all locations
    getAllLocations: builder.query<LocationsResponse, { status?: 'active' | 'inactive' } | void>({
      query: (params) => ({
        url: '/location',
        method: 'GET',
        params: params ?? {},
      }),
      providesTags: ['Locations'],
    }),

    // Create location
    createLocation: builder.mutation<LocationResponse, FormData>({
      query: (formData) => ({
        url: '/location',
        method: 'POST',
        body: formData,
      }),
      invalidatesTags: ['Locations'],
    }),

    // Update location
    updateLocation: builder.mutation<LocationResponse, { locationId: string; formData: FormData }>({
      query: ({ locationId, formData }) => ({
        url: `/location/${locationId}`,
        method: 'PUT',
        body: formData,
      }),
      invalidatesTags: ['Locations'],
    }),

    // Delete location (soft delete)
    deleteLocation: builder.mutation<DeleteLocationResponse, string>({
      query: (id) => ({
        url: `/location/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Locations'],
    }),
  }),
  overrideExisting: true,
})

export const {
  useGetAllLocationsQuery,
  useLazyGetAllLocationsQuery,
  useCreateLocationMutation,
  useUpdateLocationMutation,
  useDeleteLocationMutation,
} = locationApi
