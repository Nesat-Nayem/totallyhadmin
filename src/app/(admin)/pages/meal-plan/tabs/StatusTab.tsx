import React from 'react'
import { Row, Col } from 'react-bootstrap'

interface StatusTabProps {
  register: any
  control: any
  errors: any
  watch: any
}

const StatusTab: React.FC<StatusTabProps> = ({ register, control, errors, watch }) => {
  return (
    <Row className="g-3">
      <Col md={12}>
        <h5 className="mb-3">Status & Visibility</h5>
      </Col>

      <Col md={6}>
        <label className="form-label">Status</label>
        <select {...register('status')} className="form-select">
          <option value="draft">Draft</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="archived">Archived</option>
        </select>
      </Col>

      <Col md={6}>
        <label className="form-label">Display Order</label>
        <input {...register('displayOrder', { valueAsNumber: true })} type="number" className="form-control" placeholder="0" />
        <small className="text-muted">Lower numbers appear first</small>
      </Col>

      <Col md={12}>
        <div className="form-check mb-2">
          <input {...register('showOnClient')} type="checkbox" className="form-check-input" id="show-client-check" />
          <label className="form-check-label" htmlFor="show-client-check">
            Show on Client Website
          </label>
        </div>

        <div className="form-check">
          <input {...register('isFeatured')} type="checkbox" className="form-check-input" id="featured-check" />
          <label className="form-check-label" htmlFor="featured-check">
            Mark as Featured
          </label>
        </div>
      </Col>
    </Row>
  )
}

export default StatusTab
