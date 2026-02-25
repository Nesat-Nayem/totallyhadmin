'use client'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import Image from 'next/image'
import React, { useState } from 'react'
import { Button, Card, CardFooter, CardHeader, CardTitle, Col, FormControl, InputGroup, Modal, Row, Spinner, Badge } from 'react-bootstrap'
import { useGetAllEnquiriesQuery, useChangeEnquiryStatusMutation, PartnerInHealthEnquiry } from '@/services/vendorApi'

import { toast } from 'react-toastify'

/** VIEW ENQUIRY MODAL **/
interface ViewEnquiryModalProps {
  show: boolean
  onHide: () => void
  enquiryId: string | null
  enquiries: PartnerInHealthEnquiry[]
}

const ViewEnquiryModal: React.FC<ViewEnquiryModalProps> = ({ show, onHide, enquiryId, enquiries }) => {
  const enquiry = enquiries.find((e) => e._id === enquiryId)

  const getImageUrl = (imagePath: string) => {
    if (!imagePath) return '/placeholder.png'
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath
    }
    return imagePath
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge bg="success">Approved</Badge>
      case 'rejected':
        return <Badge bg="danger">Rejected</Badge>
      default:
        return <Badge bg="warning">Pending</Badge>
    }
  }

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <IconifyIcon icon="solar:document-bold" className="me-2" />
          Enquiry Details
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {!enquiry ? (
          <div className="text-center py-4">
            <p className="text-muted">Enquiry not found</p>
          </div>
        ) : (
          <Row className="g-3">
            <Col md={6}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">First Name</label>
                <p className="mb-0">{enquiry.firstName}</p>
              </div>
            </Col>
            <Col md={6}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">Last Name</label>
                <p className="mb-0">{enquiry.lastName}</p>
              </div>
            </Col>
            <Col md={6}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">Email</label>
                <p className="mb-0">{enquiry.email}</p>
              </div>
            </Col>
            <Col md={6}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">Contact Number</label>
                <p className="mb-0">{enquiry.contactNumber}</p>
              </div>
            </Col>
            {enquiry.gender && (
              <Col md={6}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-muted">Gender</label>
                  <p className="mb-0 text-capitalize">{enquiry.gender}</p>
                </div>
              </Col>
            )}
            {enquiry.city && (
              <Col md={6}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-muted">City</label>
                  <p className="mb-0">{enquiry.city}</p>
                </div>
              </Col>
            )}
            {enquiry.locality && (
              <Col md={6}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-muted">Locality</label>
                  <p className="mb-0">{enquiry.locality}</p>
                </div>
              </Col>
            )}
            {enquiry.subLocality && (
              <Col md={6}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-muted">Sub Locality</label>
                  <p className="mb-0">{enquiry.subLocality}</p>
                </div>
              </Col>
            )}
            {enquiry.pincode && (
              <Col md={6}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-muted">Pincode</label>
                  <p className="mb-0">{enquiry.pincode}</p>
                </div>
              </Col>
            )}

            {/* Company Discount Specific Fields */}
            {enquiry.company && (
              <Col md={6}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-muted">Company</label>
                  <p className="mb-0">{enquiry.company}</p>
                </div>
              </Col>
            )}
            {enquiry.promoCode && (
              <Col md={6}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-muted">Promo Code</label>
                  <p className="mb-0">{enquiry.promoCode}</p>
                </div>
              </Col>
            )}

            {/* Become Partner Specific Fields */}
            {enquiry.designation && (
              <Col md={6}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-muted">Designation</label>
                  <p className="mb-0">{enquiry.designation}</p>
                </div>
              </Col>
            )}
            {enquiry.companyName && (
              <Col md={6}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-muted">Company Name</label>
                  <p className="mb-0">{enquiry.companyName}</p>
                </div>
              </Col>
            )}
            {enquiry.companyNumber && (
              <Col md={6}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-muted">Company Number</label>
                  <p className="mb-0">{enquiry.companyNumber}</p>
                </div>
              </Col>
            )}
            {enquiry.gstNo && (
              <Col md={6}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-muted">GST Number</label>
                  <p className="mb-0">{enquiry.gstNo}</p>
                </div>
              </Col>
            )}

            {/* Document Images */}
            {enquiry.documentImages && enquiry.documentImages.length > 0 && (
              <Col md={12}>
                <div className="mb-3">
                  <label className="form-label fw-semibold text-muted">Documents</label>
                  <div className="d-flex flex-wrap gap-2 mt-2">
                    {enquiry.documentImages.map((img, idx) => (
                      <Image
                        key={idx}
                        src={getImageUrl(img)}
                        alt={`Document ${idx + 1}`}
                        width={150}
                        height={150}
                        className="img-fluid rounded"
                        style={{ objectFit: 'cover' }}
                      />
                    ))}
                  </div>
                </div>
              </Col>
            )}

            <Col md={6}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">Status</label>
                <div>{getStatusBadge(enquiry.status)}</div>
              </div>
            </Col>
            <Col md={6}>
              <div className="mb-3">
                <label className="form-label fw-semibold text-muted">Created At</label>
                <p className="mb-0">{new Date(enquiry.createdAt).toLocaleString()}</p>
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

/** CHANGE STATUS MODAL **/
interface ChangeStatusModalProps {
  show: boolean
  onHide: () => void
  enquiryId: string | null
  enquiries: PartnerInHealthEnquiry[]
  onSuccess: () => void
}

const ChangeStatusModal: React.FC<ChangeStatusModalProps> = ({ show, onHide, enquiryId, enquiries, onSuccess }) => {
  const [selectedStatus, setSelectedStatus] = useState<'pending' | 'approved' | 'rejected'>('pending')
  const [changeStatus, { isLoading }] = useChangeEnquiryStatusMutation()

  const enquiry = enquiries.find((e) => e._id === enquiryId)

  React.useEffect(() => {
    if (enquiry) {
      setSelectedStatus(enquiry.status)
    }
  }, [enquiry])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!enquiryId) {
      toast.error('Enquiry ID not found')
      return
    }

    try {
      await changeStatus({ enquiryId, status: selectedStatus }).unwrap()
      toast.success('Status updated successfully')
      onSuccess()
    } catch (error: any) {
      toast.error(error?.data?.message || error?.message || 'Failed to update status')
    }
  }

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <IconifyIcon icon="solar:settings-bold" className="me-2" />
          Change Status
        </Modal.Title>
      </Modal.Header>
      <form onSubmit={handleSubmit}>
        <Modal.Body>
          {!enquiry ? (
            <div className="text-center py-4">
              <p className="text-muted">Enquiry not found</p>
            </div>
          ) : (
            <div>
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Enquiry from: {enquiry.firstName} {enquiry.lastName}
                </label>
                <p className="text-muted mb-0">{enquiry.email}</p>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Select Status <span className="text-danger">*</span>
                </label>
                <select className="form-select" value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value as any)} required>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={isLoading}>
            Cancel
          </Button>
          <Button variant="primary" type="submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <Spinner animation="border" size="sm" className="me-1" />
                Updating...
              </>
            ) : (
              <>
                <IconifyIcon icon="solar:check-circle-bold" className="me-1" />
                Update Status
              </>
            )}
          </Button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}

/** MAIN COMPONENT **/
const PartnerEnquiries: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [viewModalShow, setViewModalShow] = useState(false)
  const [statusModalShow, setStatusModalShow] = useState(false)
  const [selectedEnquiryId, setSelectedEnquiryId] = useState<string | null>(null)

  // RTK Query Hooks
  const {
    data: enquiriesData,
    isLoading,
    isFetching,
    refetch,
  } = useGetAllEnquiriesQuery(statusFilter !== 'all' ? { status: statusFilter as any } : undefined)

  const enquiries = enquiriesData?.data?.enquiries || []
  const pagination = enquiriesData?.data?.pagination

  // View enquiry handler
  const handleView = (id: string) => {
    setSelectedEnquiryId(id)
    setViewModalShow(true)
  }

  // Change status handler
  const handleChangeStatus = (id: string) => {
    setSelectedEnquiryId(id)
    setStatusModalShow(true)
  }

  // Close modal handlers
  const handleCloseViewModal = () => {
    setViewModalShow(false)
    setSelectedEnquiryId(null)
  }

  const handleCloseStatusModal = () => {
    setStatusModalShow(false)
    setSelectedEnquiryId(null)
  }

  const handleSuccess = () => {
    refetch()
    handleCloseStatusModal()
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge bg="success">Approved</Badge>
      case 'rejected':
        return <Badge bg="danger">Rejected</Badge>
      default:
        return <Badge bg="warning">Pending</Badge>
    }
  }

  const getEnquiryType = (enquiry: PartnerInHealthEnquiry) => {
    if (enquiry.company) {
      return <Badge bg="info">Company Discount</Badge>
    } else if (enquiry.companyName) {
      return <Badge bg="primary">Become Partner</Badge>
    }
    return <Badge bg="secondary">Unknown</Badge>
  }

  const filteredEnquiries = enquiries.filter(
    (enquiry) =>
      enquiry.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      enquiry.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      enquiry.email.toLowerCase().includes(searchQuery.toLowerCase()),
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
            <CardHeader className="d-flex justify-content-between align-items-center gap-1 flex-wrap">
              <CardTitle as={'h4'} className="flex-grow-1">
                Partner Enquiries
              </CardTitle>

              <div className="d-flex gap-2 flex-wrap">
                <select className="form-select" style={{ maxWidth: '200px' }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>

                <InputGroup style={{ maxWidth: '250px' }}>
                  <FormControl placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                </InputGroup>
              </div>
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
                      <th style={{ textWrap: 'nowrap' }}>Name</th>
                      <th style={{ textWrap: 'nowrap' }}>Email</th>
                      <th style={{ textWrap: 'nowrap' }}>Contact</th>
                      <th style={{ textWrap: 'nowrap' }}>Type</th>
                      <th style={{ textWrap: 'nowrap' }}>Status</th>
                      <th style={{ textWrap: 'nowrap' }}>Date</th>
                      <th style={{ textWrap: 'nowrap' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {isLoading || isFetching ? (
                      <tr>
                        <td colSpan={8} className="text-center py-4">
                          <Spinner animation="border" variant="primary" />
                          <span className="ms-2">Loading enquiries...</span>
                        </td>
                      </tr>
                    ) : filteredEnquiries.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="text-center py-4 text-muted">
                          {searchQuery ? 'No enquiries found matching your search' : 'No enquiries found'}
                        </td>
                      </tr>
                    ) : (
                      filteredEnquiries.map((item, index) => (
                        <tr key={item._id}>
                          <td>
                            <div className="form-check">
                              <input type="checkbox" className="form-check-input" id={`customCheck${index + 2}`} />
                              <label className="form-check-label" htmlFor={`customCheck${index + 2}`} />
                            </div>
                          </td>
                          <td>
                            {item.firstName} {item.lastName}
                          </td>
                          <td>{item.email}</td>
                          <td>{item.contactNumber}</td>
                          <td>{getEnquiryType(item)}</td>
                          <td>{getStatusBadge(item.status)}</td>
                          <td style={{ textWrap: 'nowrap' }}>{new Date(item.createdAt).toLocaleDateString()}</td>
                          <td>
                            <div className="d-flex gap-2">
                              <button onClick={() => handleView(item._id)} className="btn btn-soft-info btn-sm" title="View Details">
                                <IconifyIcon icon="solar:eye-bold" className="align-middle fs-18" />
                              </button>
                              <button onClick={() => handleChangeStatus(item._id)} className="btn btn-soft-primary btn-sm" title="Change Status">
                                <IconifyIcon icon="solar:settings-bold" className="align-middle fs-18" />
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

            {pagination && pagination.totalPages > 1 && (
              <CardFooter className="border-top">
                <nav aria-label="Page navigation">
                  <ul className="pagination justify-content-end mb-0">
                    <li className={`page-item ${pagination.page === 1 ? 'disabled' : ''}`}>
                      <a className="page-link" href="#">
                        Previous
                      </a>
                    </li>
                    {[...Array(pagination.totalPages)].map((_, i) => (
                      <li key={i} className={`page-item ${pagination.page === i + 1 ? 'active' : ''}`}>
                        <a className="page-link" href="#">
                          {i + 1}
                        </a>
                      </li>
                    ))}
                    <li className={`page-item ${pagination.page === pagination.totalPages ? 'disabled' : ''}`}>
                      <a className="page-link" href="#">
                        Next
                      </a>
                    </li>
                  </ul>
                </nav>
              </CardFooter>
            )}
          </Card>
        </Col>
      </Row>

      {/* View Modal */}
      <ViewEnquiryModal show={viewModalShow} onHide={handleCloseViewModal} enquiryId={selectedEnquiryId} enquiries={enquiries} />

      {/* Change Status Modal */}
      <ChangeStatusModal
        show={statusModalShow}
        onHide={handleCloseStatusModal}
        enquiryId={selectedEnquiryId}
        enquiries={enquiries}
        onSuccess={handleSuccess}
      />
    </>
  )
}

export default PartnerEnquiries
