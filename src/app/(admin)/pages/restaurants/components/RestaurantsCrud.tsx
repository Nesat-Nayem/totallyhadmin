'use client'

import React, { useState, useEffect } from 'react'
import {
  Badge, Button, Card, CardBody, CardFooter, CardHeader, CardTitle,
  Col, Modal, Row, Spinner,
} from 'react-bootstrap'
import Image from 'next/image'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { toast } from 'react-toastify'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { confirmDelete } from '@/utils/sweetAlert'
import {
  useGetRestaurantsQuery,
  useCreateRestaurantMutation,
  useUpdateRestaurantMutation,
  useDeleteRestaurantMutation,
  type Restaurant,
} from '@/services/restaurantApi'

type FormData = {
  name: string
  description?: string
  cuisine?: string
  location?: string
  status: string
  image?: FileList
}

const schema: yup.ObjectSchema<FormData> = yup.object({
  name: yup.string().required('Name is required'),
  description: yup.string().optional(),
  cuisine: yup.string().optional(),
  location: yup.string().optional(),
  status: yup.string().required(),
  image: yup.mixed<FileList>().optional(),
})

const getImg = (p?: string) => (!p ? '/placeholder.png' : p)

// ── Status Radio ──────────────────────────────────────────────────────────────
const StatusRadio = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
  <div className="d-flex gap-3">
    {(['active', 'inactive'] as const).map((s) => (
      <div className="form-check" key={s}>
        <input className="form-check-input" type="radio" id={`rs-${s}`} value={s} checked={value === s} onChange={() => onChange(s)} />
        <label className="form-check-label text-capitalize" htmlFor={`rs-${s}`}>{s}</label>
      </div>
    ))}
  </div>
)

// ── Add / Edit Modal ──────────────────────────────────────────────────────────
const RestaurantModal = ({
  show, onHide, mode, restaurant,
}: { show: boolean; onHide: () => void; mode: 'add' | 'edit'; restaurant: Restaurant | null }) => {
  const [preview, setPreview] = useState<string | null>(null)
  const [createRestaurant] = useCreateRestaurantMutation()
  const [updateRestaurant] = useUpdateRestaurantMutation()

  const { register, handleSubmit, control, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: { status: 'active' },
  })

  useEffect(() => {
    if (show) {
      if (mode === 'edit' && restaurant) {
        reset({ name: restaurant.name, description: restaurant.description || '', cuisine: restaurant.cuisine || '', location: restaurant.location || '', status: restaurant.status })
        setPreview(restaurant.image || null)
      } else {
        reset({ status: 'active' })
        setPreview(null)
      }
    }
  }, [show, mode, restaurant, reset])

  const onSubmit = async (data: FormData) => {
    try {
      const fd = new FormData()
      fd.append('name', data.name)
      if (data.description) fd.append('description', data.description)
      if (data.cuisine) fd.append('cuisine', data.cuisine)
      if (data.location) fd.append('location', data.location)
      fd.append('status', data.status)
      if (data.image && data.image.length > 0) fd.append('image', data.image[0], data.image[0].name)

      if (mode === 'add') {
        await createRestaurant(fd).unwrap()
        toast.success('Restaurant created')
      } else {
        await updateRestaurant({ id: restaurant!._id, data: fd }).unwrap()
        toast.success('Restaurant updated')
      }
      onHide()
    } catch (err: any) {
      toast.error(err?.data?.message || 'Failed')
    }
  }

  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{mode === 'add' ? 'Add Restaurant' : 'Edit Restaurant'}</Modal.Title>
      </Modal.Header>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Body>
          <Row className="g-3">
            <Col md={6}>
              <label className="form-label">Name <span className="text-danger">*</span></label>
              <input {...register('name')} className={`form-control ${errors.name ? 'is-invalid' : ''}`} placeholder="Restaurant name" />
              {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
            </Col>
            <Col md={6}>
              <label className="form-label">Cuisine</label>
              <input {...register('cuisine')} className="form-control" placeholder="e.g. Arabic, Indian" />
            </Col>
            <Col md={12}>
              <label className="form-label">Description</label>
              <textarea {...register('description')} className="form-control" rows={2} placeholder="Short description" />
            </Col>
            <Col md={6}>
              <label className="form-label">Location</label>
              <input {...register('location')} className="form-control" placeholder="Address or area" />
            </Col>
            <Col md={6}>
              <label className="form-label">Status</label>
              <Controller control={control} name="status" render={({ field }) => <StatusRadio value={field.value} onChange={field.onChange} />} />
            </Col>
            <Col md={12}>
              <label className="form-label">Image</label>
              <input
                type="file" accept="image/*" className="form-control"
                {...register('image', { onChange: (e) => { const f = e.target.files?.[0]; if (f) setPreview(URL.createObjectURL(f)) } })}
              />
              {(preview) && (
                <div className="mt-2">
                  <Image src={preview} alt="preview" width={200} height={120} className="img-fluid rounded" style={{ objectFit: 'cover' }} />
                </div>
              )}
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={isSubmitting}>Cancel</Button>
          <Button variant="primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? <><Spinner animation="border" size="sm" className="me-1" />{mode === 'add' ? 'Creating...' : 'Updating...'}</> : mode === 'add' ? 'Add Restaurant' : 'Save Changes'}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────
const RestaurantsCrud = () => {
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined)
  const [modalShow, setModalShow] = useState(false)
  const [mode, setMode] = useState<'add' | 'edit'>('add')
  const [selected, setSelected] = useState<Restaurant | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const { data, isLoading, isFetching, refetch } = useGetRestaurantsQuery(statusFilter ? { status: statusFilter } : undefined)
  const [deleteRestaurant, { isLoading: isDeleting }] = useDeleteRestaurantMutation()

  const restaurants = data?.data ?? []

  const handleAdd = () => { setMode('add'); setSelected(null); setModalShow(true) }
  const handleEdit = (r: Restaurant) => { setMode('edit'); setSelected(r); setModalShow(true) }
  const handleDelete = async (id: string) => {
    const ok = await confirmDelete('Delete Restaurant?', 'This will remove the restaurant.')
    if (!ok) return
    try {
      setDeletingId(id)
      await deleteRestaurant(id).unwrap()
      toast.success('Restaurant deleted')
      refetch()
    } catch (err: any) {
      toast.error(err?.data?.message || 'Failed')
    } finally { setDeletingId(null) }
  }

  return (
    <>
      <Row>
        <Col xl={12}>
          <Card>
            <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <CardTitle as="h4" className="mb-0">Restaurants</CardTitle>
              <div className="d-flex gap-2 flex-wrap align-items-center">
                <div className="btn-group">
                  {[{ label: 'All', value: undefined }, { label: 'Active', value: 'active' }, { label: 'Inactive', value: 'inactive' }].map(({ label, value }) => (
                    <button key={label} className={`btn btn-sm ${statusFilter === value ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => setStatusFilter(value)}>{label}</button>
                  ))}
                </div>
                <button className="btn btn-primary btn-sm" onClick={handleAdd}>
                  <IconifyIcon icon="solar:add-circle-bold" className="me-1" /> Add Restaurant
                </button>
              </div>
            </CardHeader>

            <div className="table-responsive">
              <table className="table align-middle mb-0 table-hover table-centered table-bordered">
                <thead className="bg-light-subtle">
                  <tr>
                    <th>#</th>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Cuisine</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <tr><td colSpan={7} className="text-center py-4"><Spinner animation="border" variant="primary" /><span className="ms-2">Loading...</span></td></tr>
                  ) : restaurants.length === 0 ? (
                    <tr><td colSpan={7} className="text-center py-4 text-muted">No restaurants found</td></tr>
                  ) : restaurants.map((r, idx) => (
                    <tr key={r._id}>
                      <td>{idx + 1}</td>
                      <td>
                        <div className="rounded bg-light avatar-md d-flex align-items-center justify-content-center overflow-hidden">
                          <Image src={getImg(r.image)} alt={r.name} width={60} height={60} style={{ objectFit: 'cover' }} />
                        </div>
                      </td>
                      <td className="fw-semibold">{r.name}</td>
                      <td className="text-muted small">{r.cuisine || '—'}</td>
                      <td className="text-muted small">{r.location || '—'}</td>
                      <td>
                        <Badge bg={r.status === 'active' ? 'success' : 'danger'}>{r.status}</Badge>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <button onClick={() => handleEdit(r)} className="btn btn-soft-primary btn-sm" title="Edit">
                            <IconifyIcon icon="solar:pen-2-broken" className="align-middle fs-18" />
                          </button>
                          <button onClick={() => handleDelete(r._id)} className="btn btn-soft-danger btn-sm" disabled={isDeleting && deletingId === r._id} title="Delete">
                            {isDeleting && deletingId === r._id ? <Spinner animation="border" size="sm" /> : <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" className="align-middle fs-18" />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </Col>
      </Row>

      <RestaurantModal show={modalShow} onHide={() => setModalShow(false)} mode={mode} restaurant={selected} />
    </>
  )
}

export default RestaurantsCrud
