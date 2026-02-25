'use client'

import React, { useState } from 'react'
import {
  Badge, Button, Card, CardFooter, CardHeader, CardTitle, Col, Modal, Row, Spinner, FormControl, InputGroup,
} from 'react-bootstrap'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { toast } from 'react-toastify'
import {
  useGetAllRestaurantOrdersQuery,
  useUpdateRestaurantOrderStatusMutation,
  type RestaurantOrder,
} from '@/services/restaurantOrderApi'

const STATUS_OPTIONS = ['pending', 'confirmed', 'preparing', 'delivered', 'cancelled']
const STATUS_COLORS: Record<string, string> = {
  pending: 'warning',
  confirmed: 'info',
  preparing: 'primary',
  delivered: 'success',
  cancelled: 'danger',
}

const getUserName = (userId: any) => (typeof userId === 'object' ? userId?.name : '—')
const getUserEmail = (userId: any) => (typeof userId === 'object' ? userId?.email : '—')

// ── Order Detail Modal ────────────────────────────────────────────────────────
const OrderDetailModal = ({
  show, onHide, order, onStatusChange,
}: { show: boolean; onHide: () => void; order: RestaurantOrder | null; onStatusChange: (id: string, status: string) => void }) => {
  const [updating, setUpdating] = useState(false)

  if (!order) return null

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <IconifyIcon icon="solar:cart-5-bold-duotone" className="me-2" />
          Order Details
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row className="g-3">
          <Col md={6}>
            <label className="form-label fw-semibold text-muted small">Order ID</label>
            <p className="mb-0 font-monospace small">{order._id}</p>
          </Col>
          <Col md={6}>
            <label className="form-label fw-semibold text-muted small">Placed At</label>
            <p className="mb-0 small">{new Date(order.createdAt).toLocaleString()}</p>
          </Col>
          <Col md={6}>
            <label className="form-label fw-semibold text-muted small">Customer</label>
            <p className="mb-0 fw-semibold">{getUserName(order.userId)}</p>
            <p className="mb-0 text-muted small">{getUserEmail(order.userId)}</p>
          </Col>
          <Col md={6}>
            <label className="form-label fw-semibold text-muted small">Status</label>
            <div className="d-flex align-items-center gap-2">
              <Badge bg={STATUS_COLORS[order.status] || 'secondary'}>{order.status}</Badge>
              <select
                className="form-select form-select-sm"
                defaultValue={order.status}
                disabled={updating}
                onChange={async (e) => {
                  setUpdating(true)
                  await onStatusChange(order._id, e.target.value)
                  setUpdating(false)
                }}
                style={{ maxWidth: 160 }}
              >
                {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              {updating && <Spinner animation="border" size="sm" />}
            </div>
          </Col>

          {/* Billing */}
          <Col md={12}>
            <label className="form-label fw-semibold text-muted small">Billing Address</label>
            <p className="mb-0 small">
              {order.billingDetails?.firstName} {order.billingDetails?.lastName} —{' '}
              {order.billingDetails?.address}, {order.billingDetails?.city}
              {order.billingDetails?.state ? `, ${order.billingDetails.state}` : ''}
            </p>
            <p className="mb-0 small text-muted">{order.billingDetails?.email} · {order.billingDetails?.phone}</p>
            {order.billingDetails?.notes && <p className="mb-0 small text-muted fst-italic mt-1">Note: {order.billingDetails.notes}</p>}
          </Col>

          {/* Items */}
          <Col md={12}>
            <label className="form-label fw-semibold text-muted small">Items</label>
            <div className="border rounded overflow-hidden">
              {order.items?.map((item, i) => (
                <div key={i} className={`d-flex align-items-center gap-3 p-3 ${i !== 0 ? 'border-top' : ''}`}>
                  {item.image && (
                    <img src={item.image} alt={item.title} width={50} height={50} style={{ objectFit: 'cover', borderRadius: 6 }} />
                  )}
                  <div className="flex-grow-1">
                    <p className="mb-0 fw-semibold small">{item.title}</p>
                    <p className="mb-0 text-muted small">AED {item.price} × {item.quantity}</p>
                    {item.choices && Object.entries(item.choices).some(([, v]) => v) && (
                      <ul className="mb-0 ps-3 small text-muted">
                        {Object.entries(item.choices).map(([k, v]) => v ? <li key={k}>{v}</li> : null)}
                      </ul>
                    )}
                  </div>
                  <p className="mb-0 fw-bold small">AED {(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
          </Col>

          {/* Totals */}
          <Col md={12}>
            <div className="d-flex justify-content-end">
              <div style={{ minWidth: 220 }}>
                <div className="d-flex justify-content-between small text-muted"><span>Subtotal</span><span>AED {order.subtotal?.toFixed(2)}</span></div>
                <div className="d-flex justify-content-between small text-muted"><span>Delivery</span><span>AED {order.deliveryCharge?.toFixed(2)}</span></div>
                <div className="d-flex justify-content-between fw-bold border-top pt-2 mt-1"><span>Total</span><span>AED {order.totalAmount?.toFixed(2)}</span></div>
                <div className="d-flex justify-content-between small text-muted mt-1">
                  <span>Payment</span>
                  <Badge bg={order.paymentStatus === 'paid' ? 'success' : order.paymentStatus === 'failed' ? 'danger' : 'warning'}>
                    {order.paymentStatus}
                  </Badge>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────
const RestaurantOrders = () => {
  const [page, setPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined)
  const [dateFilter, setDateFilter] = useState('')
  const [selectedOrder, setSelectedOrder] = useState<RestaurantOrder | null>(null)
  const limit = 20

  const { data, isLoading, isFetching, refetch } = useGetAllRestaurantOrdersQuery({
    page, limit, status: statusFilter, date: dateFilter || undefined,
  })
  const [updateStatus] = useUpdateRestaurantOrderStatusMutation()

  const orders = data?.data || []
  const meta = data?.meta
  const totalPages = Math.ceil((meta?.total || 0) / limit)

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await updateStatus({ id, status }).unwrap()
      toast.success('Status updated')
      refetch()
    } catch { toast.error('Failed to update status') }
  }

  return (
    <>
      <Row>
        <Col xl={12}>
          {/* Summary */}
          <Row className="mb-4">
            <Col md={4}>
              <Card className="border-0 shadow-sm text-center">
                <Card.Body>
                  <h6 className="text-muted mb-1">Total Orders</h6>
                  <h3 className="fw-bold text-primary">{meta?.total ?? orders.length}</h3>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="border-0 shadow-sm text-center">
                <Card.Body>
                  <h6 className="text-muted mb-1">Total Revenue</h6>
                  <h3 className="fw-bold text-success">AED {(meta?.totalRevenue || 0).toFixed(2)}</h3>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="border-0 shadow-sm text-center">
                <Card.Body>
                  <h6 className="text-muted mb-1">Current Page</h6>
                  <h3 className="fw-bold text-info">{page} / {Math.max(1, totalPages)}</h3>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Card>
            <CardHeader className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <CardTitle as="h4" className="mb-0">Restaurant Orders</CardTitle>
              <div className="d-flex gap-2 flex-wrap align-items-center">
                {/* Status filter */}
                <div className="btn-group">
                  <button className={`btn btn-sm ${!statusFilter ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => { setStatusFilter(undefined); setPage(1) }}>All</button>
                  {STATUS_OPTIONS.map((s) => (
                    <button key={s} className={`btn btn-sm ${statusFilter === s ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => { setStatusFilter(s); setPage(1) }}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </button>
                  ))}
                </div>
                {/* Date filter */}
                <InputGroup size="sm" style={{ maxWidth: 180 }}>
                  <FormControl type="date" value={dateFilter} onChange={(e) => { setDateFilter(e.target.value); setPage(1) }} />
                  {dateFilter && <Button variant="outline-secondary" onClick={() => setDateFilter('')}>✕</Button>}
                </InputGroup>
                <Button variant="outline-secondary" size="sm" onClick={() => refetch()}>↺ Refresh</Button>
              </div>
            </CardHeader>

            <div>
              {isLoading || isFetching ? (
                <div className="text-center py-5"><Spinner animation="border" /></div>
              ) : (
                <div className="table-responsive">
                  <table className="table align-middle mb-0 table-hover table-centered table-bordered">
                    <thead className="bg-light-subtle">
                      <tr>
                        <th>#</th>
                        <th>Customer</th>
                        <th>Items</th>
                        <th>Total (AED)</th>
                        <th>Payment</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.length === 0 ? (
                        <tr><td colSpan={8} className="text-center py-4 text-muted">No orders found.</td></tr>
                      ) : orders.map((order, idx) => (
                        <tr key={order._id}>
                          <td>{(page - 1) * limit + idx + 1}</td>
                          <td>
                            <p className="mb-0 fw-semibold small">{getUserName(order.userId)}</p>
                            <p className="mb-0 text-muted small">{getUserEmail(order.userId)}</p>
                          </td>
                          <td className="small">{order.items?.length} item{order.items?.length !== 1 ? 's' : ''}</td>
                          <td className="fw-semibold">{order.totalAmount?.toFixed(2)}</td>
                          <td>
                            <Badge bg={order.paymentStatus === 'paid' ? 'success' : order.paymentStatus === 'failed' ? 'danger' : 'warning'}>
                              {order.paymentStatus}
                            </Badge>
                          </td>
                          <td>
                            <select
                              className="form-select form-select-sm"
                              value={order.status}
                              onChange={(e) => handleStatusChange(order._id, e.target.value)}
                              style={{ minWidth: 110 }}
                            >
                              {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </td>
                          <td className="text-muted small">{new Date(order.createdAt).toLocaleDateString()}</td>
                          <td>
                            <button className="btn btn-soft-info btn-sm" onClick={() => setSelectedOrder(order)} title="View">
                              <IconifyIcon icon="solar:eye-bold" className="align-middle fs-18" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {totalPages > 1 && (
              <CardFooter className="border-top">
                <nav>
                  <ul className="pagination justify-content-end mb-0">
                    <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                      <Button variant="link" className="page-link" onClick={() => setPage(p => p - 1)} disabled={page === 1}>Previous</Button>
                    </li>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <li key={p} className={`page-item ${page === p ? 'active' : ''}`}>
                        <Button variant="link" className="page-link" onClick={() => setPage(p)}>{p}</Button>
                      </li>
                    ))}
                    <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                      <Button variant="link" className="page-link" onClick={() => setPage(p => p + 1)} disabled={page === totalPages}>Next</Button>
                    </li>
                  </ul>
                </nav>
              </CardFooter>
            )}
          </Card>
        </Col>
      </Row>

      <OrderDetailModal
        show={!!selectedOrder}
        onHide={() => setSelectedOrder(null)}
        order={selectedOrder}
        onStatusChange={handleStatusChange}
      />
    </>
  )
}

export default RestaurantOrders
