'use client'
import { useEffect, useState } from 'react'
import ChoicesFormInput from '@/components/form/ChoicesFormInput'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Row, Spinner } from 'react-bootstrap'
import { useGetGeneralSettingsQuery, useUpdateGeneralSettingsMutation } from '@/services/generalSettingApi'
import { toast } from 'react-hot-toast'

const GeneralSettings = () => {
  // RTK Query hooks
  const { data: settingsData, isLoading: isFetching } = useGetGeneralSettingsQuery()
  const [updateSettings, { isLoading: isUpdating }] = useUpdateGeneralSettingsMutation()

  // Local state for form data
  const [formData, setFormData] = useState({
    headerOfferTitle: '',
    offerStartTime: '',
    contactNumber1: '',
    contactNumber2: '',
    emailAddress: '',
    emailAddress1: '',
    emailAddress2: '',
    facebook: '',
    instagram: '',
    twitter: '',
    youtube: '',
    playStoreUrl: '',
    appStoreUrl: '',
    copyrightTitle: '',
    officeAddress: '',
  })

  // State for file uploads
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [faviconFile, setFaviconFile] = useState<File | null>(null)
  const [paymentGatewayFile, setPaymentGatewayFile] = useState<File | null>(null)
  // State for image previews
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [faviconPreview, setFaviconPreview] = useState<string | null>(null)
  const [paymentGatewayPreview, setPaymentGatewayPreview] = useState<string | null>(null)
  // Populate form with fetched data
  useEffect(() => {
    if (settingsData?.data) {
      setFormData({
        headerOfferTitle: settingsData.data.headerOfferTitle || '',
        offerStartTime: settingsData.data.offerStartTime || '',
        contactNumber1: settingsData.data.contactNumber1 || '',
        contactNumber2: settingsData.data.contactNumber2 || '',
        emailAddress: settingsData.data.emailAddress || '',
        emailAddress1: settingsData.data.emailAddress1 || '',
        emailAddress2: settingsData.data.emailAddress2 || '', // ← Fixed: Added ''
        facebook: settingsData.data.facebook || '',
        instagram: settingsData.data.instagram || '',
        twitter: settingsData.data.twitter || '',
        youtube: settingsData.data.youtube || '',
        playStoreUrl: settingsData.data.playStoreUrl || '',
        appStoreUrl: settingsData.data.appStoreUrl || '',
        copyrightTitle: settingsData.data.copyrightTitle || '',
        officeAddress: settingsData.data.officeAddress || '',
      })

      // Set existing images
      if (settingsData.data.logo) {
        setLogoPreview(settingsData.data.logo)
      }
      if (settingsData.data.faviconLogo) {
        setFaviconPreview(settingsData.data.faviconLogo)
      }
      if (settingsData.data.paymentGateways) {
        // ← Also add this
        setPaymentGatewayPreview(settingsData.data.paymentGateways)
      }
    }
  }, [settingsData])

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    const fieldName = id.replace(/-([a-z])/g, (g) => g[1].toUpperCase()).replace(/-/g, '')
    setFormData((prev) => ({ ...prev, [fieldName]: value }))
  }

  // Handle logo file change
  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setLogoFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setLogoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  // Handle favicon file change
  const handleFaviconChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFaviconFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setFaviconPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }
  // Add after handleFaviconChange
  const handlePaymentGatewayChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setPaymentGatewayFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPaymentGatewayPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }
  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      // Prepare update data
      const updateData: any = { ...formData }

      // Add files if selected
      if (logoFile) {
        updateData.logo = logoFile
      }
      if (faviconFile) {
        updateData.faviconLogo = faviconFile
      }
      if (paymentGatewayFile) {
        updateData.paymentGateways = paymentGatewayFile // ← Add
      }

      // Call the mutation
      const result = await updateSettings(updateData).unwrap()
      toast.success(result.message || 'Settings updated successfully')

      // Reset file inputs
      setLogoFile(null)
      setFaviconFile(null)
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to update settings')
      console.error('Update error:', error)
    }
  }

  // Show loading spinner while fetching
  if (isFetching) {
    return (
      <Row>
        <Col lg={12}>
          <Card>
            <CardBody className="text-center py-5">
              <Spinner animation="border" variant="primary" />
              <p className="mt-3 mb-0">Loading settings...</p>
            </CardBody>
          </Card>
        </Col>
      </Row>
    )
  }

  return (
    <Row>
      <Col lg={12}>
        <Card>
          <CardHeader>
            <CardTitle as={'h4'} className="d-flex align-items-center gap-1">
              <IconifyIcon icon="solar:settings-bold-duotone" className="text-primary fs-20" />
              General Settings
            </CardTitle>
          </CardHeader>
          <CardBody>
            <form onSubmit={handleSubmit}>
              <Row>
                <Col lg={6}>
                  <div className="mb-3">
                    <label htmlFor="header-offer-title" className="form-label">
                      Header Offer Title
                    </label>
                    <input
                      type="text"
                      id="header-offer-title"
                      className="form-control"
                      placeholder="Enter offer title"
                      value={formData.headerOfferTitle}
                      onChange={handleInputChange}
                    />
                  </div>
                </Col>
                <Col lg={6}>
                  <div className="mb-3">
                    <label htmlFor="offer-start-time" className="form-label">
                      Offer Start Time
                    </label>
                    <input type="time" id="offer-start-time" className="form-control" value={formData.offerStartTime} onChange={handleInputChange} />
                  </div>
                </Col>

                <Col lg={6}>
                  <div className="mb-3">
                    <label htmlFor="contact-number-1" className="form-label">
                      Contact Number 1
                    </label>
                    <input
                      type="tel"
                      id="contact-number-1"
                      className="form-control"
                      placeholder="Enter contact number"
                      value={formData.contactNumber1}
                      onChange={handleInputChange}
                    />
                  </div>
                </Col>
                <Col lg={6}>
                  <div className="mb-3">
                    <label htmlFor="contact-number-2" className="form-label">
                      Contact Number 2
                    </label>
                    <input
                      type="tel"
                      id="contact-number-2"
                      className="form-control"
                      placeholder="Enter contact number"
                      value={formData.contactNumber2}
                      onChange={handleInputChange}
                    />
                  </div>
                </Col>

                <Col lg={12}>
                  <div className="mb-3">
                    <label htmlFor="logo-upload" className="form-label">
                      Logo
                    </label>
                    <input type="file" id="logo-upload" className="form-control" accept="image/*" onChange={handleLogoChange} />
                    {logoPreview && (
                      <div className="mt-2">
                        <img src={logoPreview} alt="Logo preview" style={{ maxWidth: '200px', maxHeight: '100px', objectFit: 'contain' }} />
                      </div>
                    )}
                  </div>
                </Col>

                <Col lg={12}>
                  <div className="mb-3">
                    <label htmlFor="payment-gateway-upload" className="form-label">
                      Payment Gateway Image
                    </label>
                    <input type="file" id="payment-gateway-upload" className="form-control" accept="image/*" onChange={handlePaymentGatewayChange} />
                    {paymentGatewayPreview && (
                      <div className="mt-2">
                        <img
                          src={paymentGatewayPreview}
                          alt="Payment Gateway preview"
                          style={{ maxWidth: '200px', maxHeight: '100px', objectFit: 'contain' }}
                        />
                      </div>
                    )}
                  </div>
                </Col>
                <Col lg={12}>
                  <div className="mb-3">
                    <label htmlFor="favicon-upload" className="form-label">
                      Favicon Logo
                    </label>
                    <input type="file" id="favicon-upload" className="form-control" accept="image/*" onChange={handleFaviconChange} />
                    {faviconPreview && (
                      <div className="mt-2">
                        <img src={faviconPreview} alt="Favicon preview" style={{ maxWidth: '200px', maxHeight: '100px', objectFit: 'contain' }} />
                      </div>
                    )}
                  </div>
                </Col>
                <Col lg={4}>
                  <div className="mb-3">
                    <label htmlFor="email-address" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email-address"
                      className="form-control"
                      placeholder="Enter email"
                      value={formData.emailAddress}
                      onChange={handleInputChange}
                    />
                  </div>
                </Col>
                <Col lg={4}>
                  <div className="mb-3">
                    <label htmlFor="email-address-1" className="form-label">
                      Email Address 1
                    </label>
                    <input
                      type="email"
                      id="email-address-1"
                      className="form-control"
                      placeholder="Enter email 1"
                      value={formData.emailAddress1}
                      onChange={handleInputChange}
                    />
                  </div>
                </Col>
                <Col lg={4}>
                  <div className="mb-3">
                    <label htmlFor="email-address-2" className="form-label">
                      Email Address 2
                    </label>
                    <input
                      type="email"
                      id="email-address-2"
                      className="form-control"
                      placeholder="Enter email 2"
                      value={formData.emailAddress2}
                      onChange={handleInputChange}
                    />
                  </div>
                </Col>

                <Col lg={6}>
                  <div className="mb-3">
                    <label htmlFor="facebook-url" className="form-label">
                      Facebook
                    </label>
                    <input
                      type="url"
                      id="facebook-url"
                      className="form-control"
                      placeholder="Enter Facebook URL"
                      value={formData.facebook}
                      onChange={handleInputChange}
                    />
                  </div>
                </Col>
                <Col lg={6}>
                  <div className="mb-3">
                    <label htmlFor="instagram-url" className="form-label">
                      Instagram
                    </label>
                    <input
                      type="url"
                      id="instagram-url"
                      className="form-control"
                      placeholder="Enter Instagram URL"
                      value={formData.instagram}
                      onChange={handleInputChange}
                    />
                  </div>
                </Col>
                <Col lg={6}>
                  <div className="mb-3">
                    <label htmlFor="twitter-url" className="form-label">
                      Twitter
                    </label>
                    <input
                      type="url"
                      id="twitter-url"
                      className="form-control"
                      placeholder="Enter Twitter URL"
                      value={formData.twitter}
                      onChange={handleInputChange}
                    />
                  </div>
                </Col>
                <Col lg={6}>
                  <div className="mb-3">
                    <label htmlFor="youtube-url" className="form-label">
                      YouTube
                    </label>
                    <input
                      type="url"
                      id="youtube-url"
                      className="form-control"
                      placeholder="Enter YouTube URL"
                      value={formData.youtube}
                      onChange={handleInputChange}
                    />
                  </div>
                </Col>

                <Col lg={6}>
                  <div className="mb-3">
                    <label htmlFor="playstoreapp-url" className="form-label">
                      Play Store URL
                    </label>
                    <input
                      type="url"
                      id="playstoreapp-url"
                      className="form-control"
                      placeholder="Enter play store URL"
                      value={formData.playStoreUrl}
                      onChange={handleInputChange}
                    />
                  </div>
                </Col>
                <Col lg={6}>
                  <div className="mb-3">
                    <label htmlFor="app-store-url" className="form-label">
                      App Store URL
                    </label>
                    <input
                      type="url"
                      id="app-store-url"
                      className="form-control"
                      placeholder="Enter app store url"
                      value={formData.appStoreUrl}
                      onChange={handleInputChange}
                    />
                  </div>
                </Col>
                <Col lg={12}>
                  <div className="mb-3">
                    <label htmlFor="copyright-title" className="form-label">
                      Copyright Title
                    </label>
                    <input
                      type="text"
                      id="copyright-title"
                      className="form-control"
                      placeholder="Enter copyright title"
                      value={formData.copyrightTitle}
                      onChange={handleInputChange}
                    />
                  </div>
                </Col>

                <Col lg={12}>
                  <div className="mb-3">
                    <label htmlFor="office-address" className="form-label">
                      Office Address
                    </label>
                    <textarea
                      className="form-control bg-light-subtle"
                      id="office-address"
                      rows={4}
                      placeholder="Enter office address"
                      value={formData.officeAddress}
                      onChange={handleInputChange}
                    />
                  </div>
                </Col>

                <Col lg={12}>
                  <div className="text-end">
                    <Button type="submit" variant="primary" disabled={isUpdating} className="px-4">
                      {isUpdating ? (
                        <>
                          <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2" />
                          Updating...
                        </>
                      ) : (
                        <>
                          <IconifyIcon icon="solar:diskette-bold" className="me-2" />
                          Save Settings
                        </>
                      )}
                    </Button>
                  </div>
                </Col>
              </Row>
            </form>
          </CardBody>
        </Card>
      </Col>
    </Row>
  )
}

export default GeneralSettings
