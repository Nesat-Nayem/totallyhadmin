'use client'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import TextAreaFormInput from '@/components/form/TextAreaFormInput'
import TextFormInput from '@/components/form/TextFormInput'
import Image from 'next/image'
import React, { useState, useEffect } from 'react'
import { Button, Card, CardFooter, CardHeader, CardTitle, Col, FormControl, InputGroup, Modal, Row, Spinner, Form } from 'react-bootstrap'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import {
  useGetAllLocationsQuery,
  useCreateLocationMutation,
  useUpdateLocationMutation,
  useDeleteLocationMutation,
  LocationItem,
} from '@/services/locationApi'
import { confirmDelete } from '@/utils/sweetAlert'
import { toast } from 'react-toastify'

/** TYPES **/
type FormData = {
  image?: FileList
  title: string
  address: string
  mapUrl: string
  status: 'active' | 'inactive'
}

/** VALIDATION SCHEMA **/
const locationSchema: yup.ObjectSchema<FormData> = yup.object({
  image: yup.mixed<FileList>().when('$mode', {
    is: 'add',
    then: (schema) => schema.test('required', 'Please upload an image', (value) => value && value.length > 0).required(),
    otherwise: (schema) => schema.optional(),
  }),
  title: yup.string().required('Please enter location title'),
  address: yup.string().required('Please enter address'),
  mapUrl: yup.string().required('please enter map url'),
  status: yup.string().oneOf(['active', 'inactive']).required('Please select status'),
})

/** VIEW LOCATION MODAL **/
interface ViewLocationModalProps {
  show: boolean
  onHide: () => void
  locationId: string | null
  locations: LocationItem[]
}

const ViewLocationModal: React.FC<ViewLocationModalProps> = ({ show, onHide, locationId, locations }) => {
  const location = locations.find((l) => l._id === locationId)

  const getImageUrl = (imagePath: string) => {
    if (!imagePath) return '/placeholder.png'
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath
    }
    return imagePath
  }

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <IconifyIcon icon="solar:map-point-bold" className="me-2" />
          Location Details
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {!location ? (
          <div className="text-center py-4">
            <p className="text-muted">Location not found</p>
          </div>
        ) : (
          <Row className="g-3">
            <Col md={12}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">Image</label>
                <div className="mt-2">
                  <Image
                    src={getImageUrl(location.image)}
                    alt="Location Image"
                    width={400}
                    height={300}
                    className="img-fluid rounded"
                    style={{ objectFit: 'cover', maxWidth: '100%' }}
                  />
                </div>
              </div>
            </Col>
            <Col md={12}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">Title</label>
                <p className="mb-0 fs-5">{location.title}</p>
              </div>
            </Col>
            <Col md={12}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">Address</label>
                <p className="mb-0">{location.address}</p>
              </div>
            </Col>
            <Col md={12}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">Map URL</label>
                <p className="mb-0">
                  {location.mapUrl ? (
                    <a href={location.mapUrl} target="_blank" rel="noopener noreferrer" className="text-primary">
                      View on Map <IconifyIcon icon="solar:map-point-bold" />
                    </a>
                  ) : (
                    <span className="text-muted">No map URL</span>
                  )}
                </p>
              </div>
            </Col>
            <Col md={6}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">Status</label>
                <p className="mb-0">
                  <span className={`badge bg-${location.status === 'active' ? 'success' : 'danger'}`}>{location.status.toUpperCase()}</span>
                </p>
              </div>
            </Col>
          </Row>
        )}
      </Modal.Body>
      <Modal.Footer>
        <button className="btn btn-secondary" onClick={onHide}>
          Close
        </button>
      </Modal.Footer>
    </Modal>
  )
}

/** ADD/EDIT LOCATION MODAL **/
interface AddEditLocationModalProps {
  show: boolean
  onHide: () => void
  mode: 'add' | 'edit'
  locationId: string | null
  locations: LocationItem[]
  onSuccess: () => void
}

const AddEditLocationModal: React.FC<AddEditLocationModalProps> = ({ show, onHide, mode, locationId, locations, onSuccess }) => {
  const [previewImage, setPreviewImage] = useState<string | null>(null)

  // Mutations
  const [createLocation, { isLoading: isCreating }] = useCreateLocationMutation()
  const [updateLocation, { isLoading: isUpdating }] = useUpdateLocationMutation()

  const isSubmitting = isCreating || isUpdating

  // Find the location being edited
  const location = mode === 'edit' ? locations.find((l) => l._id === locationId) : null

  const {
    handleSubmit,
    control,
    formState: { errors },
    setValue,
    reset,
    watch,
  } = useForm<FormData>({
    resolver: yupResolver(locationSchema),
    context: { mode },
    defaultValues: {
      title: '',
      address: '',
      mapUrl: '-',
      status: 'active',
    },
  })

  // Watch image field for preview
  const imageField = watch('image')

  useEffect(() => {
    if (imageField && imageField.length > 0) {
      const file = imageField[0]
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }, [imageField])

  // Load location data when editing
  useEffect(() => {
    if (show && mode === 'edit' && location) {
      setValue('title', location.title)
      setValue('address', location.address)
      setValue('mapUrl', location.mapUrl)

      setValue('status', location.status)

      setPreviewImage(location.image)
    } else if (show && mode === 'add') {
      reset({ title: '', address: '', status: 'active' })
      setPreviewImage(null)
    }
  }, [show, mode, location, setValue, reset])

  const onSubmit = async (data: FormData) => {
    try {
      const formDataObj = new FormData()

      formDataObj.append('title', String(data.title || '').trim())
      formDataObj.append('address', String(data.address || '').trim())
      formDataObj.append('mapUrl', String(data.mapUrl || '').trim())
      formDataObj.append('status', data.status)

      // Add image if provided
      if (data.image && data.image.length > 0 && data.image[0] instanceof File) {
        formDataObj.append('image', data.image[0], data.image[0].name)
      } else if (mode === 'add') {
        toast.error('Please upload an image')
        return
      }

      if (mode === 'add') {
        // Create new location
        await createLocation(formDataObj).unwrap()
        toast.success('Location created successfully')
      } else {
        // Update existing location
        if (!locationId) {
          toast.error('Location ID not found')
          return
        }

        await updateLocation({ locationId, formData: formDataObj }).unwrap()
        toast.success('Location updated successfully')
      }

      onSuccess()
    } catch (error: any) {
      const errorMessage = error?.data?.message || error?.message || `Failed to ${mode} location`
      toast.error(errorMessage)
    }
  }

  const getImageUrl = (imagePath: string) => {
    if (!imagePath) return '/placeholder.png'
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath
    }
    if (imagePath.startsWith('data:')) {
      return imagePath
    }
    return imagePath
  }

  const handleClose = () => {
    reset()
    setPreviewImage(null)
    onHide()
  }

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <IconifyIcon icon={mode === 'add' ? 'solar:add-circle-bold' : 'solar:pen-2-broken'} className="me-2" />
          {mode === 'add' ? 'Add' : 'Edit'} Location
        </Modal.Title>
      </Modal.Header>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Body>
          <Row className="g-3">
            <Col md={12}>
              <div className="mb-3">
                <TextFormInput control={control} type="text" name="title" label="Location Title" />
              </div>
            </Col>

            <Col md={12}>
              <div className="mb-3">
                <TextAreaFormInput control={control} name="address" label="Address" placeholder="Enter location address" rows={3} />
              </div>
            </Col>
            <Col md={12}>
              <div className="mb-3">
                <TextFormInput
                  control={control}
                  type="url"
                  name="mapUrl"
                  label="Map URL"
                  placeholder="Enter Google Maps URL (e.g., https://maps.google.com/...)"
                />
              </div>
            </Col>

            <Col md={12}>
              <div className="mb-3">
                <Controller
                  control={control}
                  name="status"
                  render={({ field, fieldState }) => (
                    <div>
                      <label className="form-label">Status</label>
                      <Form.Select {...field} className={fieldState.error ? 'is-invalid' : ''}>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </Form.Select>
                      {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                    </div>
                  )}
                />
              </div>
            </Col>

            <Col md={12}>
              <div className="mb-3">
                <Controller
                  control={control}
                  name="image"
                  render={({ field: { onChange, value, ...field }, fieldState }) => (
                    <div>
                      <label className="form-label">Location Image {mode === 'add' && <span className="text-danger">*</span>}</label>
                      <input
                        {...field}
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const files = e.target.files
                          onChange(files)
                        }}
                        className={`form-control ${fieldState.error ? 'is-invalid' : ''}`}
                      />
                      {fieldState.error && <div className="invalid-feedback">{fieldState.error.message}</div>}
                      {mode === 'edit' && <small className="text-muted d-block mt-1">Leave empty to keep current image</small>}
                      {previewImage && (
                        <div className="mt-2">
                          <small className="text-muted">{mode === 'edit' ? 'Current' : 'Preview'} image:</small>
                          <div className="mt-1">
                            <Image
                              src={getImageUrl(previewImage)}
                              alt="Image preview"
                              width={200}
                              height={150}
                              style={{ objectFit: 'cover', borderRadius: '4px' }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                />
              </div>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Spinner animation="border" size="sm" className="me-1" />
                {mode === 'add' ? 'Creating...' : 'Updating...'}
              </>
            ) : (
              <>
                <IconifyIcon icon="solar:check-circle-bold" className="me-1" />
                {mode === 'add' ? 'Create Location' : 'Update Location'}
              </>
            )}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}

/** MAIN COMPONENT **/
const Locations: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [viewModalShow, setViewModalShow] = useState(false)
  const [addEditModalShow, setAddEditModalShow] = useState(false)
  const [modalMode, setModalMode] = useState<'add' | 'edit'>('add')
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  // RTK Query Hooks
  const { data: locationsData, isLoading, isFetching, refetch } = useGetAllLocationsQuery()
  const [deleteLocation, { isLoading: isDeleting }] = useDeleteLocationMutation()

  const locations = locationsData?.data || []

  // Add location handler
  const handleAdd = () => {
    setModalMode('add')
    setSelectedLocationId(null)
    setAddEditModalShow(true)
  }

  // Edit location handler
  const handleEdit = (id: string) => {
    setSelectedLocationId(id)
    setModalMode('edit')
    setAddEditModalShow(true)
  }

  // View location handler
  const handleView = (id: string) => {
    setSelectedLocationId(id)
    setViewModalShow(true)
  }

  // Delete handler
  const handleDelete = async (id: string, title: string) => {
    const confirmed = await confirmDelete('Delete Location?', `Are you sure you want to delete "${title}"? This action cannot be undone.`)
    if (!confirmed) return

    try {
      setDeletingId(id)
      await deleteLocation(id).unwrap()
      toast.success('Location deleted successfully')
      refetch()
    } catch (error: any) {
      toast.error(error?.data?.message || error?.message || 'Failed to delete location')
    } finally {
      setDeletingId(null)
    }
  }

  // Close modal handlers
  const handleCloseViewModal = () => {
    setViewModalShow(false)
    setSelectedLocationId(null)
  }

  const handleCloseAddEditModal = () => {
    setAddEditModalShow(false)
    setSelectedLocationId(null)
  }

  const handleSuccess = () => {
    refetch()
    handleCloseAddEditModal()
  }

  const getImageUrl = (imagePath: string) => {
    if (!imagePath) return '/placeholder.png'
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath
    }
    return imagePath
  }

  const filteredLocations = locations.filter(
    (location) =>
      location.title.toLowerCase().includes(searchQuery.toLowerCase()) || location.address.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  if (isLoading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    )
  }

  return (
    <>
      <Row>
        <Col xl={12}>
          <Card>
            <CardHeader className="d-flex justify-content-between align-items-center gap-1">
              <CardTitle as={'h4'} className="flex-grow-1">
                Locations
              </CardTitle>

              <InputGroup style={{ maxWidth: '250px' }}>
                <FormControl placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              </InputGroup>

              <Button variant="primary" size="lg" onClick={handleAdd}>
                <IconifyIcon icon="solar:add-circle-bold" className="me-1" />
                Add Location
              </Button>
            </CardHeader>

            <div>
              <div className="table-responsive">
                <table className="table align-middle mb-0 table-hover table-centered table-bordered">
                  <thead className="bg-light-subtle">
                    <tr>
                      <th style={{ width: 20 }}>
                        <div className="form-check">
                          <input type="checkbox" className="form-check-input" id="customCheck1" />
                          <label className="form-check-label" htmlFor="customCheck1" />
                        </div>
                      </th>
                      <th style={{ textWrap: 'nowrap' }}>Image</th>
                      <th style={{ textWrap: 'nowrap' }}>Title</th>
                      <th style={{ textWrap: 'nowrap' }}>Address</th>
                      <th style={{ textWrap: 'nowrap' }}>Status</th>

                      <th style={{ textWrap: 'nowrap' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isLoading || isFetching ? (
                      <tr>
                        <td colSpan={7} className="text-center py-4">
                          <Spinner animation="border" variant="primary" />
                          <span className="ms-2">Loading locations...</span>
                        </td>
                      </tr>
                    ) : filteredLocations.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="text-center py-4 text-muted">
                          {searchQuery ? 'No locations found matching your search' : 'No locations found'}
                        </td>
                      </tr>
                    ) : (
                      filteredLocations.map((item, index) => (
                        <tr key={item._id}>
                          <td>
                            <div className="form-check">
                              <input type="checkbox" className="form-check-input" id={`customCheck${index + 2}`} />
                              <label className="form-check-label" htmlFor={`customCheck${index + 2}`} />
                            </div>
                          </td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <div className="rounded bg-light avatar-md d-flex align-items-center justify-content-center">
                                <Image
                                  src={getImageUrl(item.image)}
                                  alt={item.title}
                                  width={60}
                                  height={60}
                                  className="avatar-md"
                                  style={{ objectFit: 'cover' }}
                                />
                              </div>
                            </div>
                          </td>
                          <td>{item.title}</td>
                          <td style={{ maxWidth: '300px' }}>{item.address.length > 80 ? `${item.address.substring(0, 80)}...` : item.address}</td>
                          <td>
                            <span className={`badge bg-${item.status === 'active' ? 'success' : 'danger'}`}>{item.status.toUpperCase()}</span>
                          </td>

                          <td>
                            <div className="d-flex gap-2">
                              <button onClick={() => handleView(item._id!)} className="btn btn-soft-info btn-sm" title="View Details">
                                <IconifyIcon icon="solar:eye-bold" className="align-middle fs-18" />
                              </button>
                              <button onClick={() => handleEdit(item._id!)} className="btn btn-soft-primary btn-sm" title="Edit">
                                <IconifyIcon icon="solar:pen-2-broken" className="align-middle fs-18" />
                              </button>
                              <button
                                onClick={() => handleDelete(item._id!, item.title)}
                                className="btn btn-soft-danger btn-sm"
                                disabled={isDeleting && deletingId === item._id}
                                title="Delete">
                                {isDeleting && deletingId === item._id ? (
                                  <Spinner animation="border" size="sm" />
                                ) : (
                                  <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" className="align-middle fs-18" />
                                )}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <CardFooter className="border-top">
              <nav aria-label="Page navigation example">
                <ul className="pagination justify-content-end mb-0">
                  <li className="page-item">
                    <a className="page-link" href="#">
                      Previous
                    </a>
                  </li>
                  <li className="page-item active">
                    <a className="page-link" href="#">
                      1
                    </a>
                  </li>
                  <li className="page-item">
                    <a className="page-link" href="#">
                      2
                    </a>
                  </li>
                  <li className="page-item">
                    <a className="page-link" href="#">
                      3
                    </a>
                  </li>
                  <li className="page-item">
                    <a className="page-link" href="#">
                      Next
                    </a>
                  </li>
                </ul>
              </nav>
            </CardFooter>
          </Card>
        </Col>
      </Row>

      {/* View Modal */}
      <ViewLocationModal show={viewModalShow} onHide={handleCloseViewModal} locationId={selectedLocationId} locations={locations} />

      {/* Add/Edit Modal */}
      <AddEditLocationModal
        show={addEditModalShow}
        onHide={handleCloseAddEditModal}
        mode={modalMode}
        locationId={selectedLocationId}
        locations={locations}
        onSuccess={handleSuccess}
      />
    </>
  )
}

export default Locations
