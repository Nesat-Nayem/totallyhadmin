import React, { useEffect, useState } from 'react'
import { Row, Col } from 'react-bootstrap'
import { Controller } from 'react-hook-form'
import Image from 'next/image'
import TextAreaFormInput from '@/components/form/TextAreaFormInput'

import { getImageUrl } from '../helpers/helper'
import { MealCategory } from '../mealPlanTypes'
interface BasicInfoTabProps {
  register: any
  control: any
  errors: any
  categories: MealCategory[]
  watch: any
}

const BasicInfoTab: React.FC<BasicInfoTabProps> = ({ register, control, errors, categories, watch }) => {
  const [previewThumbnail, setPreviewThumbnail] = useState<string | null>(null)
  const [previewImages, setPreviewImages] = useState<string[]>([])

  const thumbnailField = watch('thumbnail')
  const imagesField = watch('images')

  useEffect(() => {
    if (thumbnailField && thumbnailField.length > 0) {
      const reader = new FileReader()
      reader.onloadend = () => setPreviewThumbnail(reader.result as string)
      reader.readAsDataURL(thumbnailField[0])
    }
  }, [thumbnailField])

  useEffect(() => {
    if (imagesField && imagesField.length > 0) {
      const files = Array.from(imagesField as FileList)
      const previews: string[] = []
      let loadedCount = 0

      files.forEach((file) => {
        const reader = new FileReader()
        reader.onloadend = () => {
          previews.push(reader.result as string)
          loadedCount++
          if (loadedCount === files.length) {
            setPreviewImages(previews)
          }
        }
        reader.readAsDataURL(file)
      })
    } else {
      setPreviewImages([])
    }
  }, [imagesField])

  return (
    <Row className="g-3">
      <Col md={12}>
        <label className="form-label">
          Title <span className="text-danger">*</span>
        </label>
        <input {...register('title')} className={`form-control ${errors.title ? 'is-invalid' : ''}`} placeholder="e.g. International Meal Plan" />
        {errors.title && <div className="invalid-feedback">{errors.title.message}</div>}
      </Col>

      <Col md={6}>
        <label className="form-label">
          Category <span className="text-danger">*</span>
        </label>
        <select {...register('category')} className={`form-select ${errors.category ? 'is-invalid' : ''}`}>
          <option value="">Select category…</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
        {errors.category && <div className="invalid-feedback">{errors.category.message}</div>}
      </Col>

      <Col md={6}>
        <label className="form-label">Brand</label>
        <input {...register('brand')} className="form-control" placeholder="e.g. Kcal" />
      </Col>

      <Col md={12}>
        <TextAreaFormInput control={control} name="description" label="Description" placeholder="Enter plan description" rows={4} />
      </Col>

      <Col md={4}>
        <label className="form-label">Discount Badge</label>
        <input {...register('discountBadge')} className="form-control" placeholder="e.g. 25% OFF" />
        <small className="text-muted">Display badge for discounts</small>
      </Col>

      <Col md={4}>
        <label className="form-label">Badge (Custom)</label>
        <input {...register('badge')} className="form-control" placeholder="e.g. BEST SELLER, NEW, POPULAR" />
        <small className="text-muted">Any custom badge text</small>
      </Col>

      {/* ✅ ADD PROMOCODE FIELD */}
      <Col md={4}>
        <label className="form-label">Promo Code</label>
        <input {...register('promocode')} className="form-control" placeholder="e.g. SAVE20" />
        <small className="text-muted">Promo code for this meal plan</small>
      </Col>

      <Col md={12}>
        <label className="form-label">Thumbnail Image</label>
        <Controller
          control={control}
          name="thumbnail"
          render={({ field: { onChange, value, ...field } }) => (
            <div>
              <input {...field} type="file" accept="image/*" onChange={(e) => onChange(e.target.files)} className="form-control" />
              {previewThumbnail && (
                <div className="mt-2">
                  <Image
                    src={getImageUrl(previewThumbnail)}
                    alt="Thumbnail"
                    width={100}
                    height={100}
                    style={{ objectFit: 'cover', borderRadius: 4 }}
                  />
                </div>
              )}
            </div>
          )}
        />
      </Col>

      <Col md={12}>
        <label className="form-label">Gallery Images (multiple)</label>
        <Controller
          control={control}
          name="images"
          render={({ field: { onChange, value, ...field } }) => (
            <div>
              <input {...field} type="file" accept="image/*" multiple onChange={(e) => onChange(e.target.files)} className="form-control" />
              {previewImages.length > 0 && (
                <div className="d-flex gap-2 flex-wrap mt-2">
                  {previewImages.map((img, i) => (
                    <Image
                      key={i}
                      src={getImageUrl(img)}
                      alt={`preview-${i}`}
                      width={70}
                      height={70}
                      style={{ objectFit: 'cover', borderRadius: 4 }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        />
      </Col>
    </Row>
  )
}

export default BasicInfoTab
