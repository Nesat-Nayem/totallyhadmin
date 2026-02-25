import React from 'react'
import { Modal, Col, Row } from 'react-bootstrap'
import Image from 'next/image'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { MealCategory } from '@/services/meal-planApi'
import { getImageUrl } from '../helpers/helper'

interface ViewCategoryModalProps {
  show: boolean
  onHide: () => void
  category: MealCategory | null
}

const ViewCategoryModal: React.FC<ViewCategoryModalProps> = ({ show, onHide, category }) => (
  <Modal show={show} onHide={onHide} centered>
    <Modal.Header closeButton>
      <Modal.Title>
        <IconifyIcon icon="solar:document-bold" className="me-2" />
        Category Details
      </Modal.Title>
    </Modal.Header>
    <Modal.Body>
      {!category ? (
        <p className="text-muted text-center">Category not found</p>
      ) : (
        <Row className="g-3">
          {category.icon && (
            <Col md={12}>
              <label className="form-label fw-semibold text-muted">Icon</label>
              <div className="mt-1">
                <Image src={getImageUrl(category.icon)} alt={category.name} width={80} height={80} style={{ objectFit: 'cover', borderRadius: 4 }} />
              </div>
            </Col>
          )}
          <Col md={12}>
            <label className="form-label fw-semibold text-muted">Name</label>
            <p className="mb-0">{category.name}</p>
          </Col>
          <Col md={12}>
            <label className="form-label fw-semibold text-muted">Slug</label>
            <p className="mb-0">{category.slug}</p>
          </Col>
          {category.description && (
            <Col md={12}>
              <label className="form-label fw-semibold text-muted">Description</label>
              <p className="mb-0">{category.description}</p>
            </Col>
          )}
          <Col md={12}>
            <label className="form-label fw-semibold text-muted">Status</label>
            <div>
              <span className={`badge bg-${category.isActive ? 'success' : 'danger'}`}>{category.isActive ? 'Active' : 'Inactive'}</span>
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

export default ViewCategoryModal
