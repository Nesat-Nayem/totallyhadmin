import React from 'react'
import { Spinner } from 'react-bootstrap'
import Image from 'next/image'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { MealCategory } from '@/services/meal-planApi'

import { getImageUrl } from '../helpers/helper'

interface CategoriesTableProps {
  categories: MealCategory[]
  isLoading: boolean
  onView: (cat: MealCategory) => void
  onEdit: (cat: MealCategory) => void
  onDelete: (cat: MealCategory) => void
  deletingId: string | null
  isDeleting: boolean
}

const CategoriesTable: React.FC<CategoriesTableProps> = ({ categories, isLoading, onView, onEdit, onDelete, deletingId, isDeleting }) => {
  return (
    <div className="table-responsive">
      <table className="table align-middle mb-0 table-hover table-centered">
        <thead className="bg-light-subtle">
          <tr>
            <th>Icon</th>
            <th>Name</th>
            <th>Slug</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={5} className="text-center py-4">
                <Spinner animation="border" variant="primary" />
                <span className="ms-2">Loading categories…</span>
              </td>
            </tr>
          ) : categories.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center py-4 text-muted">
                No categories found
              </td>
            </tr>
          ) : (
            categories.map((cat) => (
              <tr key={cat._id}>
                <td>
                  <div className="rounded bg-light avatar-md d-flex align-items-center justify-content-center">
                    <Image src={getImageUrl(cat.icon)} alt={cat.name} width={50} height={50} style={{ objectFit: 'cover', borderRadius: 4 }} />
                  </div>
                </td>
                <td className="fw-semibold">{cat.name}</td>
                <td className="text-muted">{cat.slug}</td>
                <td>
                  <span className={`badge bg-${cat.isActive ? 'success' : 'danger'}`}>{cat.isActive ? 'Active' : 'Inactive'}</span>
                </td>
                <td>
                  <div className="d-flex gap-2">
                    <button onClick={() => onView(cat)} className="btn btn-soft-info btn-sm" title="View">
                      <IconifyIcon icon="solar:eye-bold" className="align-middle fs-18" />
                    </button>
                    <button onClick={() => onEdit(cat)} className="btn btn-soft-primary btn-sm" title="Edit">
                      <IconifyIcon icon="solar:pen-2-broken" className="align-middle fs-18" />
                    </button>
                    <button
                      onClick={() => onDelete(cat)}
                      className="btn btn-soft-danger btn-sm"
                      disabled={isDeleting && deletingId === cat._id}
                      title="Delete">
                      {isDeleting && deletingId === cat._id ? (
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
  )
}

export default CategoriesTable
