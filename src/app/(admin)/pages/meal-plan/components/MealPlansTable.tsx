import React from 'react'
import { Spinner } from 'react-bootstrap'
import Image from 'next/image'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { MealPlanType, MealCategory } from '@/services/meal-planApi'
import { getImageUrl, getCategoryName } from '../helpers/helper'

interface MealPlansTableProps {
  mealPlans: MealPlanType[]
  categories: MealCategory[]
  isLoading: boolean
  onView: (plan: MealPlanType) => void
  onEdit: (plan: MealPlanType) => void
  onDelete: (plan: MealPlanType) => void
  deletingId: string | null
  isDeleting: boolean
}

const MealPlansTable: React.FC<MealPlansTableProps> = ({ mealPlans, categories, isLoading, onView, onEdit, onDelete, deletingId, isDeleting }) => {
  return (
    <div className="table-responsive">
      <table className="table align-middle mb-0 table-hover table-centered">
        <thead className="bg-light-subtle">
          <tr>
            <th>Image</th>
            <th>Title</th>
            <th>Category</th>
            <th>Price</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={7} className="text-center py-4">
                <Spinner animation="border" variant="primary" />
                <span className="ms-2">Loading meal plans…</span>
              </td>
            </tr>
          ) : mealPlans.length === 0 ? (
            <tr>
              <td colSpan={7} className="text-center py-4 text-muted">
                No meal plans found. Create your first meal plan!
              </td>
            </tr>
          ) : (
            mealPlans.map((plan) => (
              <tr key={plan._id}>
                <td>
                  <div className="rounded bg-light avatar-md d-flex align-items-center justify-content-center">
                    <Image
                      src={getImageUrl(plan.thumbnail)}
                      alt={plan.title}
                      width={60}
                      height={60}
                      style={{ objectFit: 'cover', borderRadius: 4 }}
                    />
                  </div>
                </td>
                <td>
                  <div className="fw-semibold">{plan.title}</div>
                  {plan.badge && <span className="badge bg-info mt-1">{plan.badge}</span>}
                </td>
                <td className="text-muted">{getCategoryName(plan.category, categories)}</td>
                <td>
                  <div className="fw-semibold">{plan.pricing?.baseWeeklyPrice ? `AED ${plan.pricing.baseWeeklyPrice.toFixed(2)}/week` : 'N/A'}</div>
                  {plan.pricing?.originalWeeklyPrice && (
                    <small className="text-muted text-decoration-line-through">AED {plan.pricing.originalWeeklyPrice.toFixed(2)}</small>
                  )}
                </td>
                <td>
                  <span
                    className={`badge bg-${
                      plan.status === 'active' ? 'success' : plan.status === 'draft' ? 'secondary' : plan.status === 'inactive' ? 'warning' : 'danger'
                    }`}>
                    {plan.status.toUpperCase()}
                  </span>
                </td>

                <td>
                  <div className="d-flex gap-2">
                    <button onClick={() => onView(plan)} className="btn btn-soft-info btn-sm" title="View">
                      <IconifyIcon icon="solar:eye-bold" className="align-middle fs-18" />
                    </button>
                    <button onClick={() => onEdit(plan)} className="btn btn-soft-primary btn-sm" title="Edit">
                      <IconifyIcon icon="solar:pen-2-broken" className="align-middle fs-18" />
                    </button>
                    <button
                      onClick={() => onDelete(plan)}
                      className="btn btn-soft-danger btn-sm"
                      disabled={isDeleting && deletingId === plan._id}
                      title="Delete">
                      {isDeleting && deletingId === plan._id ? (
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

export default MealPlansTable
