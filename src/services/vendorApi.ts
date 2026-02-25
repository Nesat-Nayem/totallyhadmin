// partnerInHealthApi.ts
import { baseApi } from '@/services/baseApi'

export type PartnerInHealthEnquiry = {
  _id: string
  firstName: string
  lastName: string
  email: string
  contactNumber: string
  gender?: 'male' | 'female' | 'other'
  city?: string
  locality?: string
  subLocality?: string
  pincode?: string
  company?: string
  promoCode?: string
  designation?: string
  companyName?: string
  companyNumber?: string
  gstNo?: string
  documentImages?: string[]
  status: 'pending' | 'approved' | 'rejected'
  createdAt: string
  updatedAt: string
}

export type EnquiriesResponse = {
  success: boolean
  statusCode: number
  message: string
  data: {
    enquiries: PartnerInHealthEnquiry[]
    pagination: {
      total: number
      page: number
      limit: number
      totalPages: number
    }
  }
}

export type GetAllEnquiriesParams = {
  status?: 'pending' | 'approved' | 'rejected'
  page?: number
  limit?: number
}

export const partnerInHealthApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllEnquiries: builder.query<EnquiriesResponse, GetAllEnquiriesParams | void>({
      query: (params) => ({
        url: '/vendor/partner-in-health/enquiries',
        method: 'GET',
        params: params || {},
      }),
      providesTags: ['PartnerInHealthEnquiries'],
    }),

    changeEnquiryStatus: builder.mutation<
      {
        success: boolean
        statusCode: number
        message: string
        data: PartnerInHealthEnquiry
      },
      { enquiryId: string; status: 'pending' | 'approved' | 'rejected' }
    >({
      query: ({ enquiryId, status }) => ({
        url: `/vendor/partner-in-health/enquiries/${enquiryId}/status`,
        method: 'PUT',
        body: { status },
      }),
      invalidatesTags: ['PartnerInHealthEnquiries'],
    }),
  }),
  overrideExisting: true,
})

export const { useGetAllEnquiriesQuery, useLazyGetAllEnquiriesQuery, useChangeEnquiryStatusMutation } = partnerInHealthApi
