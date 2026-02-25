import React, { useState, useEffect } from 'react'
import { Modal, Button, Col, Row, Spinner } from 'react-bootstrap'
import Image from 'next/image'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { toast } from 'react-toastify'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { useCreateMealCategoryMutation, useUpdateMealCategoryMutation, MealCategory } from '@/services/meal-planApi'
import { getImageUrl } from '../helpers/helper'

const categorySchema = z.object({
  name: z.string().min(1, 'Name is required'),
  slug: z
    .string()
    .min(1, 'Slug is required')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase with hyphens only'),
  description: z.string().optional(),
  isActive: z.boolean().optional(),
  icon: z.any().optional(),
})

type CategoryFormData = z.infer<typeof categorySchema>

interface CategoryModalProps {
  show: boolean
  onHide: () => void
  mode: 'add' | 'edit'
  category: MealCategory | null
  onSuccess: () => void
}

const CategoryModal: React.FC<CategoryModalProps> = ({ show, onHide, mode, category, onSuccess }) => {
  const [previewImage, setPreviewImage] = useState<string | null>(null)

  const [createCategory, { isLoading: isCreating }] = useCreateMealCategoryMutation()
  const [updateCategory, { isLoading: isUpdating }] = useUpdateMealCategoryMutation()
  const isSubmitting = isCreating || isUpdating

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      isActive: true,
    },
  })

  const iconField = watch('icon')

  useEffect(() => {
    if (iconField && iconField.length > 0) {
      const reader = new FileReader()
      reader.onloadend = () => setPreviewImage(reader.result as string)
      reader.readAsDataURL(iconField[0])
    }
  }, [iconField])

  useEffect(() => {
    if (show && mode === 'edit' && category) {
      setValue('name', category.name)
      setValue('slug', category.slug)
      setValue('description', category.description || '')
      setValue('isActive', category.isActive)
      setPreviewImage(category.icon || null)
    } else if (show && mode === 'add') {
      reset({ isActive: true })
      setPreviewImage(null)
    }
  }, [show, mode, category, setValue, reset])

  const onSubmit = async (data: CategoryFormData) => {
    try {
      const fd = new FormData()
      fd.append('name', data.name.trim())
      fd.append('slug', data.slug.trim())
      if (data.description) fd.append('description', data.description.trim())
      fd.append('isActive', String(data.isActive ?? true))
      if (data.icon && data.icon.length > 0) fd.append('icon', data.icon[0], data.icon[0].name)

      if (mode === 'add') {
        await createCategory(fd).unwrap()
        toast.success('Category created successfully')
      } else {
        if (!category?._id) return
        await updateCategory({ id: category._id, formData: fd }).unwrap()
        toast.success('Category updated successfully')
      }
      onSuccess()
    } catch (err: any) {
      toast.error(err?.data?.message || err?.message || `Failed to ${mode} category`)
    }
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
          {mode === 'add' ? 'Add' : 'Edit'} Category
        </Modal.Title>
      </Modal.Header>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Modal.Body>
          <Row className="g-3">
            <Col md={12}>
              <label className="form-label">
                Name <span className="text-danger">*</span>
              </label>
              <input {...register('name')} className={`form-control ${errors.name ? 'is-invalid' : ''}`} placeholder="Enter category name" />
              {errors.name && <div className="invalid-feedback">{errors.name.message}</div>}
            </Col>

            <Col md={12}>
              <label className="form-label">
                Slug <span className="text-danger">*</span>
              </label>
              <input {...register('slug')} className={`form-control ${errors.slug ? 'is-invalid' : ''}`} placeholder="e.g. weight-loss" />
              {errors.slug && <div className="invalid-feedback">{errors.slug.message}</div>}
            </Col>

            <Col md={12}>
              <label className="form-label">Description</label>
              <textarea {...register('description')} className="form-control" placeholder="Enter category description" rows={3} />
            </Col>

            <Col md={12}>
              <div className="form-check form-switch">
                <input type="checkbox" className="form-check-input" {...register('isActive')} id="isActive" />
                <label className="form-check-label" htmlFor="isActive">
                  Active
                </label>
              </div>
            </Col>

            <Col md={12}>
              <label className="form-label">Icon</label>
              <Controller
                control={control}
                name="icon"
                render={({ field: { onChange, value, ...field } }) => (
                  <div>
                    <input {...field} type="file" accept="image/*" onChange={(e) => onChange(e.target.files)} className="form-control" />
                    {previewImage && (
                      <div className="mt-2">
                        <small className="text-muted">{mode === 'edit' ? 'Current' : 'Preview'}:</small>
                        <div className="mt-1">
                          <Image
                            src={getImageUrl(previewImage)}
                            alt="Preview"
                            width={80}
                            height={80}
                            style={{ objectFit: 'cover', borderRadius: 4 }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              />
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
                {mode === 'add' ? 'Create Category' : 'Update Category'}
              </>
            )}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}

export default CategoryModal
