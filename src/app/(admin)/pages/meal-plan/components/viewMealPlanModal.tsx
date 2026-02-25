import React from 'react'
import { Modal, Col, Row, Badge, Nav, Tab } from 'react-bootstrap'
import Image from 'next/image'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { MealPlanType, MealCategory } from '@/services/meal-planApi'
import { getImageUrl, getCategoryName } from '../helpers/helper'

interface ViewMealPlanModalProps {
  show: boolean
  onHide: () => void
  mealPlan: MealPlanType | null
  categories: MealCategory[]
}

const ViewMealPlanModal: React.FC<ViewMealPlanModalProps> = ({ show, onHide, mealPlan, categories }) => {
  if (!mealPlan) {
    return (
      <Modal show={show} onHide={onHide} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Meal Plan Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="text-muted text-center">Meal plan not found</p>
        </Modal.Body>
      </Modal>
    )
  }

  return (
    <Modal show={show} onHide={onHide} size="xl" centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <IconifyIcon icon="solar:document-bold" className="me-2" style={{ display: 'inline-block' }} />
          {mealPlan.title}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body style={{ maxHeight: '70vh', overflowY: 'auto' }}>
        <Tab.Container defaultActiveKey="basic">
          <Nav variant="pills" className="nav-justified mb-3">
            <Nav.Item>
              <Nav.Link eventKey="basic">Basic</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="pricing">Pricing</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="meal-details">Meal Details</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="sample-menu">Sample Menu</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="features">Features</Nav.Link>
            </Nav.Item>
          </Nav>

          <Tab.Content>
            {/* BASIC TAB */}
            <Tab.Pane eventKey="basic">
              <Row className="g-3">
                {mealPlan.thumbnail && (
                  <Col md={12}>
                    <label className="form-label fw-semibold text-muted">Thumbnail</label>
                    <div className="mt-1">
                      <Image
                        src={getImageUrl(mealPlan.thumbnail)}
                        alt="Thumbnail"
                        width={150}
                        height={150}
                        style={{ objectFit: 'cover', borderRadius: 8 }}
                      />
                    </div>
                  </Col>
                )}

                {mealPlan.images && mealPlan.images.length > 0 && (
                  <Col md={12}>
                    <label className="form-label fw-semibold text-muted">Gallery Images</label>
                    <div className="d-flex gap-2 flex-wrap mt-1">
                      {mealPlan.images.map((img, i) => (
                        <Image
                          key={i}
                          src={getImageUrl(img)}
                          alt={`gallery-${i}`}
                          width={100}
                          height={100}
                          style={{ objectFit: 'cover', borderRadius: 4 }}
                        />
                      ))}
                    </div>
                  </Col>
                )}

                <Col md={6}>
                  <label className="form-label fw-semibold text-muted">Title</label>
                  <p className="mb-0">{mealPlan.title}</p>
                </Col>

                <Col md={6}>
                  <label className="form-label fw-semibold text-muted">Category</label>
                  <p className="mb-0">{getCategoryName(mealPlan.category, categories)}</p>
                </Col>

                {mealPlan.description && (
                  <Col md={12}>
                    <label className="form-label fw-semibold text-muted">Description</label>
                    <p className="mb-0">{mealPlan.description}</p>
                  </Col>
                )}

                {mealPlan.brand && (
                  <Col md={6}>
                    <label className="form-label fw-semibold text-muted">Brand</label>
                    <p className="mb-0">{mealPlan.brand}</p>
                  </Col>
                )}

                <Col md={6}>
                  <label className="form-label fw-semibold text-muted">Status</label>
                  <div>
                    <Badge bg={mealPlan.status === 'active' ? 'success' : mealPlan.status === 'draft' ? 'secondary' : 'danger'}>
                      {mealPlan.status.toUpperCase()}
                    </Badge>
                    {mealPlan.isFeatured && (
                      <Badge bg="warning" className="ms-2">
                        <IconifyIcon icon="solar:star-bold" className="me-1" style={{ display: 'inline-block' }} />
                        Featured
                      </Badge>
                    )}
                    {mealPlan.showOnClient && (
                      <Badge bg="info" className="ms-2">
                        Visible to Clients
                      </Badge>
                    )}
                  </div>
                </Col>

                {mealPlan.badge && (
                  <Col md={6}>
                    <label className="form-label fw-semibold text-muted">Badge</label>
                    <p className="mb-0">
                      <Badge bg="primary">{mealPlan.badge}</Badge>
                    </p>
                  </Col>
                )}

                {mealPlan.discountBadge && (
                  <Col md={6}>
                    <label className="form-label fw-semibold text-muted">Discount Badge</label>
                    <p className="mb-0">
                      <Badge bg="danger">{mealPlan.discountBadge}</Badge>
                    </p>
                  </Col>
                )}

                {mealPlan.displayOrder !== undefined && (
                  <Col md={6}>
                    <label className="form-label fw-semibold text-muted">Display Order</label>
                    <p className="mb-0">{mealPlan.displayOrder}</p>
                  </Col>
                )}
              </Row>
            </Tab.Pane>

            {/* PRICING TAB */}
            <Tab.Pane eventKey="pricing">
              <Row className="g-3">
                {mealPlan.pricing && (
                  <>
                    <Col md={6}>
                      <label className="form-label fw-semibold text-muted">Base Weekly Price</label>
                      <p className="mb-0 fw-bold text-success">AED {mealPlan.pricing.baseWeeklyPrice?.toFixed(2) || '0.00'}</p>
                    </Col>

                    {mealPlan.pricing.originalWeeklyPrice && (
                      <Col md={6}>
                        <label className="form-label fw-semibold text-muted">Original Weekly Price</label>
                        <p className="mb-0 text-muted text-decoration-line-through">AED {mealPlan.pricing.originalWeeklyPrice.toFixed(2)}</p>
                      </Col>
                    )}

                    {mealPlan.pricing.caloriesPricing && mealPlan.pricing.caloriesPricing.length > 0 && (
                      <Col md={12}>
                        <hr />
                        <label className="form-label fw-semibold text-muted">Calories Pricing</label>
                        <div className="table-responsive">
                          <table className="table table-sm table-bordered">
                            <thead>
                              <tr>
                                <th>Label</th>
                                <th>Min Cal</th>
                                <th>Max Cal</th>
                                <th>Weekly Price</th>
                                <th>Price Modifier</th>
                              </tr>
                            </thead>
                            <tbody>
                              {mealPlan.pricing.caloriesPricing.map((cp, i) => (
                                <tr key={i}>
                                  <td>{cp.label}</td>
                                  <td>{cp.minCal}</td>
                                  <td>{cp.maxCal}</td>
                                  <td>AED {cp.weeklyPrice.toFixed(2)}</td>
                                  <td>
                                    {cp.priceModifier > 0 ? (
                                      <Badge bg="success">+AED {cp.priceModifier.toFixed(2)}</Badge>
                                    ) : (
                                      <span className="text-muted">—</span>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </Col>
                    )}

                    {mealPlan.pricing.daysPricing && mealPlan.pricing.daysPricing.length > 0 && (
                      <Col md={12}>
                        <hr />
                        <label className="form-label fw-semibold text-muted">Days Pricing</label>
                        <div className="table-responsive">
                          <table className="table table-sm table-bordered">
                            <thead>
                              <tr>
                                <th>Option</th>
                                <th>Weekly Price</th>
                                <th>Price Modifier</th>
                              </tr>
                            </thead>
                            <tbody>
                              {mealPlan.pricing.daysPricing.map((dp, i) => (
                                <tr key={i}>
                                  <td>{dp.option}</td>
                                  <td>AED {dp.weeklyPrice.toFixed(2)}</td>
                                  <td>
                                    {dp.priceModifier > 0 ? (
                                      <Badge bg="success">+AED {dp.priceModifier.toFixed(2)}</Badge>
                                    ) : (
                                      <span className="text-muted">—</span>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </Col>
                    )}
                  </>
                )}

                {mealPlan.weekOffers && mealPlan.weekOffers.length > 0 && (
                  <Col md={12}>
                    <hr />
                    <label className="form-label fw-semibold text-muted">Week Offers</label>
                    <div className="table-responsive">
                      <table className="table table-sm table-bordered">
                        <thead>
                          <tr>
                            <th>Weeks</th>
                            <th>Offer Type</th>
                            <th>Discount %</th>
                            <th>Bonus Weeks</th>
                            <th>Display Text</th>
                            <th>Badge</th>
                            <th>Banner</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {mealPlan.weekOffers.map((offer, i) => (
                            <tr key={i}>
                              <td>{offer.weeks}</td>
                              <td className="text-capitalize">{offer.offerType.replace('_', ' ')}</td>
                              <td>{offer.discountPercentage ? `${offer.discountPercentage}%` : '—'}</td>
                              <td>{offer.bonusWeeks || '—'}</td>
                              <td>{offer.displayText || '—'}</td>
                              <td>{offer.badge ? <Badge bg="primary">{offer.badge}</Badge> : '—'}</td>
                              <td>
                                {offer.banner ? (
                                  <Image src={getImageUrl(offer.banner)} alt="banner" width={50} height={30} style={{ objectFit: 'cover' }} />
                                ) : (
                                  '—'
                                )}
                              </td>
                              <td>
                                <Badge bg={offer.isActive ? 'success' : 'secondary'}>{offer.isActive ? 'Active' : 'Inactive'}</Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </Col>
                )}
              </Row>
            </Tab.Pane>

            {/* MEAL DETAILS TAB */}
            <Tab.Pane eventKey="meal-details">
              <Row className="g-3">
                {mealPlan.mealsComposition && (
                  <>
                    <Col md={12}>
                      <label className="form-label fw-semibold text-muted">Meal Composition</label>
                    </Col>
                    <Col md={4}>
                      <label className="form-label text-muted small">Meals</label>
                      <p className="mb-0 fw-semibold">{mealPlan.mealsComposition.meals || 0}</p>
                    </Col>
                    <Col md={4}>
                      <label className="form-label text-muted small">Snacks</label>
                      <p className="mb-0 fw-semibold">{mealPlan.mealsComposition.snacks || 0}</p>
                    </Col>
                    <Col md={4}>
                      <label className="form-label text-muted small">Sides</label>
                      <p className="mb-0 fw-semibold">{mealPlan.mealsComposition.sides || 0}</p>
                    </Col>
                  </>
                )}

                {mealPlan.kcalOptions && mealPlan.kcalOptions.length > 0 && (
                  <Col md={12}>
                    <hr />
                    <label className="form-label fw-semibold text-muted">Calorie Options</label>
                    <div className="d-flex flex-wrap gap-2">
                      {mealPlan.kcalOptions.map((opt, i) => (
                        <Badge key={i} bg="info" className="p-2">
                          {opt.label}: {opt.minCal}-{opt.maxCal} kcal
                        </Badge>
                      ))}
                    </div>
                  </Col>
                )}

                {mealPlan.availableDaysPerWeek && mealPlan.availableDaysPerWeek.length > 0 && (
                  <Col md={12}>
                    <label className="form-label fw-semibold text-muted">Available Days Per Week</label>
                    <div className="d-flex flex-wrap gap-2">
                      {mealPlan.availableDaysPerWeek.map((day, i) => (
                        <Badge key={i} bg="secondary" className="p-2">
                          {day}
                        </Badge>
                      ))}
                    </div>
                  </Col>
                )}

                {mealPlan.freeItems && (
                  <Col md={12}>
                    <label className="form-label fw-semibold text-muted">Free Items</label>
                    <p className="mb-0">{mealPlan.freeItems}</p>
                  </Col>
                )}

                {mealPlan.suitableFor && mealPlan.suitableFor.length > 0 && (
                  <Col md={12}>
                    <hr />
                    <label className="form-label fw-semibold text-muted">Suitable For</label>
                    <ul className="mb-0">
                      {mealPlan.suitableFor.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </Col>
                )}

                {mealPlan.tags && mealPlan.tags.length > 0 && (
                  <Col md={12}>
                    <label className="form-label fw-semibold text-muted">Tags</label>
                    <div className="d-flex flex-wrap gap-2">
                      {mealPlan.tags.map((tag, i) => (
                        <Badge key={i} bg="light" text="dark" className="p-2">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </Col>
                )}
              </Row>
            </Tab.Pane>

            {/* SAMPLE MENU TAB */}
            <Tab.Pane eventKey="sample-menu">
              <Row className="g-3">
                {mealPlan.sampleMenu && mealPlan.sampleMenu.length > 0 ? (
                  mealPlan.sampleMenu.map((dayMenu, dayIndex) => (
                    <Col md={12} key={dayIndex}>
                      <div className="border rounded p-3 bg-light">
                        <h6 className="mb-3 fw-bold">Day {dayMenu.day}</h6>
                        <Row className="g-3">
                          {dayMenu.breakfast && (
                            <Col md={6}>
                              <div className="d-flex gap-2">
                                {dayMenu.breakfast.image && (
                                  <Image
                                    src={getImageUrl(dayMenu.breakfast.image)}
                                    alt="breakfast"
                                    width={60}
                                    height={60}
                                    style={{ objectFit: 'cover', borderRadius: 4 }}
                                  />
                                )}
                                <div>
                                  <label className="form-label text-muted small mb-0">Breakfast</label>
                                  <p className="mb-0 fw-semibold">{dayMenu.breakfast.name}</p>
                                  {dayMenu.breakfast.description && <small className="text-muted">{dayMenu.breakfast.description}</small>}
                                </div>
                              </div>
                            </Col>
                          )}

                          {dayMenu.morningSnack && (
                            <Col md={6}>
                              <div className="d-flex gap-2">
                                {dayMenu.morningSnack.image && (
                                  <Image
                                    src={getImageUrl(dayMenu.morningSnack.image)}
                                    alt="morning snack"
                                    width={60}
                                    height={60}
                                    style={{ objectFit: 'cover', borderRadius: 4 }}
                                  />
                                )}
                                <div>
                                  <label className="form-label text-muted small mb-0">Morning Snack</label>
                                  <p className="mb-0 fw-semibold">{dayMenu.morningSnack.name}</p>
                                  {dayMenu.morningSnack.description && <small className="text-muted">{dayMenu.morningSnack.description}</small>}
                                </div>
                              </div>
                            </Col>
                          )}

                          {dayMenu.lunch && (
                            <Col md={6}>
                              <div className="d-flex gap-2">
                                {dayMenu.lunch.image && (
                                  <Image
                                    src={getImageUrl(dayMenu.lunch.image)}
                                    alt="lunch"
                                    width={60}
                                    height={60}
                                    style={{ objectFit: 'cover', borderRadius: 4 }}
                                  />
                                )}
                                <div>
                                  <label className="form-label text-muted small mb-0">Lunch</label>
                                  <p className="mb-0 fw-semibold">{dayMenu.lunch.name}</p>
                                  {dayMenu.lunch.description && <small className="text-muted">{dayMenu.lunch.description}</small>}
                                </div>
                              </div>
                            </Col>
                          )}

                          {dayMenu.afternoonSnack && (
                            <Col md={6}>
                              <div className="d-flex gap-2">
                                {dayMenu.afternoonSnack.image && (
                                  <Image
                                    src={getImageUrl(dayMenu.afternoonSnack.image)}
                                    alt="afternoon snack"
                                    width={60}
                                    height={60}
                                    style={{ objectFit: 'cover', borderRadius: 4 }}
                                  />
                                )}
                                <div>
                                  <label className="form-label text-muted small mb-0">Afternoon Snack</label>
                                  <p className="mb-0 fw-semibold">{dayMenu.afternoonSnack.name}</p>
                                  {dayMenu.afternoonSnack.description && <small className="text-muted">{dayMenu.afternoonSnack.description}</small>}
                                </div>
                              </div>
                            </Col>
                          )}

                          {dayMenu.dinner && (
                            <Col md={6}>
                              <div className="d-flex gap-2">
                                {dayMenu.dinner.image && (
                                  <Image
                                    src={getImageUrl(dayMenu.dinner.image)}
                                    alt="dinner"
                                    width={60}
                                    height={60}
                                    style={{ objectFit: 'cover', borderRadius: 4 }}
                                  />
                                )}
                                <div>
                                  <label className="form-label text-muted small mb-0">Dinner</label>
                                  <p className="mb-0 fw-semibold">{dayMenu.dinner.name}</p>
                                  {dayMenu.dinner.description && <small className="text-muted">{dayMenu.dinner.description}</small>}
                                </div>
                              </div>
                            </Col>
                          )}
                        </Row>
                      </div>
                    </Col>
                  ))
                ) : (
                  <Col md={12}>
                    <p className="text-muted text-center">No sample menu available</p>
                  </Col>
                )}
              </Row>
            </Tab.Pane>

            {/* FEATURES TAB */}
            <Tab.Pane eventKey="features">
              <Row className="g-3">
                {mealPlan.features && mealPlan.features.length > 0 && (
                  <Col md={12}>
                    <label className="form-label fw-semibold text-muted">Features</label>
                    <ul className="mb-0">
                      {mealPlan.features.map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </Col>
                )}

                {mealPlan.highlights && mealPlan.highlights.length > 0 && (
                  <Col md={12}>
                    <hr />
                    <label className="form-label fw-semibold text-muted">Highlights</label>
                    <ul className="mb-0">
                      {mealPlan.highlights.map((highlight, i) => (
                        <li key={i}>{highlight}</li>
                      ))}
                    </ul>
                  </Col>
                )}

                <Col md={12}>
                  <hr />
                  <label className="form-label fw-semibold text-muted">Additional Services</label>
                  <div className="d-flex flex-wrap gap-2">
                    {mealPlan.nutritionistConsultation && (
                      <Badge bg="info" className="p-2">
                        <IconifyIcon icon="solar:user-check-bold" className="me-1" style={{ display: 'inline-block' }} />
                        Nutritionist Consultation
                      </Badge>
                    )}
                  </div>
                </Col>
              </Row>
            </Tab.Pane>
          </Tab.Content>
        </Tab.Container>
      </Modal.Body>
      <Modal.Footer>
        <button className="btn btn-secondary" onClick={onHide}>
          Close
        </button>
      </Modal.Footer>
    </Modal>
  )
}

export default ViewMealPlanModal
