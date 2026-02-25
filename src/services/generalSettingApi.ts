import { baseApi } from '@/services/baseApi'

// ==================== TYPES ====================

export type GeneralSettings = {
  _id: string
  headerOfferTitle: string
  offerStartTime: string
  contactNumber1: string
  contactNumber2: string
  emailAddress: string
  emailAddress1?: string // ← Added
  emailAddress2?: string // ← Added
  logo?: string | null
  faviconLogo?: string | null
  paymentGateways?: string | null // ← Added
  facebook?: string | null
  instagram?: string | null
  twitter?: string | null
  youtube?: string | null
  playStoreUrl?: string | null
  appStoreUrl?: string | null
  copyrightTitle: string
  officeAddress: string
  createdAt: string
  updatedAt: string
}

export type GeneralSettingsResponse = {
  success: boolean
  statusCode: number
  message: string
  data: GeneralSettings
}

// Request type for update (with FormData support)
export type UpdateGeneralSettingsRequest = {
  headerOfferTitle?: string
  offerStartTime?: string
  contactNumber1?: string
  contactNumber2?: string
  emailAddress?: string
  emailAddress1?: string // ← Added
  emailAddress2?: string // ← Added
  logo?: File | string | null
  faviconLogo?: File | string | null
  paymentGateways?: File | string | null // ← Added (note: singular to match backend variable name)
  facebook?: string
  instagram?: string
  twitter?: string
  youtube?: string
  playStoreUrl?: string
  appStoreUrl?: string
  copyrightTitle?: string
  officeAddress?: string
}

// ==================== API ENDPOINTS ====================
export const settingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get general settings (creates default if none exist)
    getGeneralSettings: builder.query<GeneralSettingsResponse, void>({
      query: () => ({
        url: '/settings/general',
        method: 'GET',
      }),
      providesTags: ['GeneralSettings'],
    }),

    // Update general settings (supports both JSON and FormData)
    updateGeneralSettings: builder.mutation<GeneralSettingsResponse, UpdateGeneralSettingsRequest>({
      query: (data) => {
        // Check if data contains File objects (for image uploads)
        const hasFiles = data.logo instanceof File || data.faviconLogo instanceof File || data.paymentGateways instanceof File // ← Added

        if (hasFiles) {
          // Create FormData for file uploads
          const formData = new FormData()

          // Append all fields to FormData
          Object.entries(data).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
              if (value instanceof File) {
                // Map 'paymentGateways' to 'paymentGateway' for backend
                const fieldName = key === 'paymentGateways' ? 'paymentGateway' : key
                formData.append(fieldName, value)
              } else {
                formData.append(key, String(value))
              }
            }
          })

          return {
            url: '/settings/general',
            method: 'PUT',
            body: formData,
          }
        } else {
          // Send as JSON if no files
          return {
            url: '/settings/general',
            method: 'PUT',
            body: data,
          }
        }
      },
      invalidatesTags: ['GeneralSettings'],
    }),
  }),
  overrideExisting: true,
})

// ==================== EXPORT HOOKS ====================
export const { useGetGeneralSettingsQuery, useLazyGetGeneralSettingsQuery, useUpdateGeneralSettingsMutation } = settingsApi
