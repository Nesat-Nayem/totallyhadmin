'use client'

import React, { useState } from 'react'
import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardTitle,
  Col,
  Row,
  Button,
  FormControl,
  InputGroup,
} from 'react-bootstrap'
import { useGetTodayPlansSoldQuery, useGetAllPlansSoldQuery } from '@/services/userMealPlanApi'

const PlansSold = () => {
  const [viewMode, setViewMode] = useState<'today' | 'all'>('today')
  const [dateFilter, setDateFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const limit = 20

  const {
    data: todayData,
    isLoading: todayLoading,
    refetch: refetchToday,
  } = useGetTodayPlansSoldQuery(undefined, { skip: viewMode !== 'today' })

  const {
    data: allData,
    isLoading: allLoading,
    refetch: refetchAll,
  } = useGetAllPlansSoldQuery(
    { page: currentPage, limit, date: dateFilter || undefined },
    { skip: viewMode !== 'all' }
  )

  const isLoading = viewMode === 'today' ? todayLoading : allLoading
  const plans = viewMode === 'today' ? (todayData?.data || []) : (allData?.data || [])
  const meta = viewMode === 'today' ? todayData?.meta : allData?.meta
  const totalPages = allData ? Math.ceil((allData.meta?.total || 0) / limit) : 1

  const handleRefetch = () => {
    if (viewMode === 'today') refetchToday()
    else refetchAll()
  }

  const getUserName = (userId: any) => {
    if (typeof userId === 'object' && userId?.name) return userId.name
    return 'N/A'
  }

  const getUserEmail = (userId: any) => {
    if (typeof userId === 'object' && userId?.email) return userId.email
    return '—'
  }

  const getPlanTitle = (mealPlanId: any, fallback: string) => {
    if (typeof mealPlanId === 'object' && mealPlanId?.title) return mealPlanId.title
    return fallback
  }

  return (
    <Row>
      <Col xl={12}>
        {/* Summary Cards */}
        <Row className="mb-4">
          <Col md={4}>
            <Card className="text-center border-0 shadow-sm">
              <CardBody>
                <h6 className="text-muted mb-1">Plans Sold</h6>
                <h3 className="fw-bold text-primary">{meta?.total ?? plans.length}</h3>
              </CardBody>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center border-0 shadow-sm">
              <CardBody>
                <h6 className="text-muted mb-1">Total Revenue</h6>
                <h3 className="fw-bold text-success">
                  AED {(meta?.totalRevenue || 0).toLocaleString('en-AE', { minimumFractionDigits: 2 })}
                </h3>
              </CardBody>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="text-center border-0 shadow-sm">
              <CardBody>
                <h6 className="text-muted mb-1">Viewing</h6>
                <h3 className="fw-bold text-info">{viewMode === 'today' ? "Today" : "All Time"}</h3>
              </CardBody>
            </Card>
          </Col>
        </Row>

        <Card>
          <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <CardTitle as="h4" className="mb-0">
              Plans Sold
            </CardTitle>

            <div className="d-flex gap-2 flex-wrap align-items-center">
              {/* View Toggle */}
              <div className="btn-group">
                <Button
                  variant={viewMode === 'today' ? 'primary' : 'outline-primary'}
                  size="sm"
                  onClick={() => setViewMode('today')}
                >
                  Today
                </Button>
                <Button
                  variant={viewMode === 'all' ? 'primary' : 'outline-primary'}
                  size="sm"
                  onClick={() => setViewMode('all')}
                >
                  All
                </Button>
              </div>

              {/* Date Filter (only for all view) */}
              {viewMode === 'all' && (
                <InputGroup size="sm" style={{ maxWidth: '180px' }}>
                  <FormControl
                    type="date"
                    value={dateFilter}
                    onChange={(e) => { setDateFilter(e.target.value); setCurrentPage(1) }}
                  />
                  {dateFilter && (
                    <Button variant="outline-secondary" onClick={() => setDateFilter('')}>✕</Button>
                  )}
                </InputGroup>
              )}

              <Button variant="outline-secondary" size="sm" onClick={handleRefetch}>
                ↺ Refresh
              </Button>
            </div>
          </CardHeader>

          <div>
            {isLoading ? (
              <div className="text-center py-5">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle mb-0 table-hover table-centered table-bordered">
                  <thead className="bg-light-subtle">
                    <tr>
                      <th>#</th>
                      <th>Customer</th>
                      <th>Email</th>
                      <th>Plan</th>
                      <th>Weeks</th>
                      <th>Days</th>
                      <th>Start Date</th>
                      <th>Amount (AED)</th>
                      <th>Payment</th>
                      <th>Status</th>
                      <th>Ordered At</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plans.length === 0 ? (
                      <tr>
                        <td colSpan={11} className="text-center py-4 text-muted">
                          No plans sold {viewMode === 'today' ? 'today' : 'for the selected period'}.
                        </td>
                      </tr>
                    ) : (
                      plans.map((plan, idx) => (
                        <tr key={plan._id}>
                          <td>{(currentPage - 1) * limit + idx + 1}</td>
                          <td className="fw-semibold">{getUserName(plan.userId)}</td>
                          <td className="text-muted small">{getUserEmail(plan.userId)}</td>
                          <td>{getPlanTitle(plan.mealPlanId, plan.mealPlanTitle)}</td>
                          <td>{plan.selectedWeeks}w</td>
                          <td>{plan.selectedDays}d</td>
                          <td>{new Date(plan.startDate).toLocaleDateString()}</td>
                          <td className="fw-semibold">{plan.totalAmount?.toFixed(2)}</td>
                          <td>
                            <span className={`badge ${
                              plan.paymentStatus === 'paid'
                                ? 'bg-success'
                                : plan.paymentStatus === 'failed'
                                ? 'bg-danger'
                                : 'bg-warning text-dark'
                            }`}>
                              {plan.paymentStatus}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${
                              plan.status === 'active'
                                ? 'bg-primary'
                                : plan.status === 'completed'
                                ? 'bg-success'
                                : plan.status === 'cancelled'
                                ? 'bg-danger'
                                : 'bg-secondary'
                            }`}>
                              {plan.status}
                            </span>
                          </td>
                          <td className="text-muted small">
                            {new Date(plan.createdAt).toLocaleString()}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Pagination (only for all view) */}
          {viewMode === 'all' && totalPages > 1 && (
            <CardFooter className="border-top">
              <nav>
                <ul className="pagination justify-content-end mb-0">
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <Button variant="link" className="page-link" onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1}>
                      Previous
                    </Button>
                  </li>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <li key={page} className={`page-item ${currentPage === page ? 'active' : ''}`}>
                      <Button variant="link" className="page-link" onClick={() => setCurrentPage(page)}>
                        {page}
                      </Button>
                    </li>
                  ))}
                  <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <Button variant="link" className="page-link" onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === totalPages}>
                      Next
                    </Button>
                  </li>
                </ul>
              </nav>
            </CardFooter>
          )}
        </Card>
      </Col>
    </Row>
  )
}

export default PlansSold
