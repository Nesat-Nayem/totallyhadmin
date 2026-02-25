import React from 'react'
import { Row, Col, Button, Card } from 'react-bootstrap'
import { useFieldArray } from 'react-hook-form'
import IconifyIcon from '@/components/wrappers/IconifyIcon'

interface WeekOffersTabProps {
  register: any
  control: any
  errors: any
  watch: any
  setValue: any // Add setValue
}

const WeekOffersTab: React.FC<WeekOffersTabProps> = ({ register, control, errors, watch, setValue }) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'weekOffers',
  })

  return (
    <Row className="g-3">
      <Col md={12}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h5 className="mb-1">Week-Based Offers</h5>
            <p className="text-muted small mb-0">Create offers for different week quantities (e.g. 4 weeks = 20% OFF)</p>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() =>
              append({
                weeks: 4,
                offerType: 'percentage_discount',
                discountPercentage: 0,
                bonusWeeks: 0,
                displayText: '',
                badge: '',
                isActive: true,
              })
            }>
            <IconifyIcon icon="solar:add-circle-bold" className="me-1" style={{ display: 'inline-block' }} />
            <span>Add Offer</span>
          </Button>
        </div>
      </Col>

      {fields.length === 0 && (
        <Col md={12}>
          <div className="text-center py-4 bg-light rounded">
            <p className="text-muted mb-2">No week offers added yet</p>
            <Button
              variant="outline-primary"
              onClick={() =>
                append({
                  weeks: 4,
                  offerType: 'percentage_discount',
                  discountPercentage: 20,
                  displayText: '20% OFF',
                  badge: '20% OFF',
                  isActive: true,
                })
              }>
              <span>Add First Offer</span>
            </Button>
          </div>
        </Col>
      )}

      {fields.map((field, index) => {
        const offerType = watch(`weekOffers.${index}.offerType`)

        return (
          <Col md={12} key={field.id}>
            <Card>
              <Card.Body>
                <Row className="g-3">
                  <Col md={12}>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h6 className="mb-0">Offer {index + 1}</h6>
                      <Button variant="danger" size="sm" onClick={() => remove(index)}>
                        <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" style={{ display: 'inline-block' }} />
                      </Button>
                    </div>
                  </Col>

                  <Col md={3}>
                    <label className="form-label">
                      Weeks <span className="text-danger">*</span>
                    </label>
                    <input
                      {...register(`weekOffers.${index}.weeks`, { valueAsNumber: true })}
                      type="number"
                      className="form-control"
                      placeholder="4, 8, 12"
                    />
                  </Col>

                  <Col md={3}>
                    <label className="form-label">
                      Offer Type <span className="text-danger">*</span>
                    </label>
                    <select {...register(`weekOffers.${index}.offerType`)} className="form-select">
                      <option value="percentage_discount">Percentage Discount</option>
                      <option value="bonus_weeks">Bonus Weeks</option>
                    </select>
                  </Col>

                  {offerType === 'percentage_discount' && (
                    <Col md={3}>
                      <label className="form-label">Discount %</label>
                      <input
                        {...register(`weekOffers.${index}.discountPercentage`, { valueAsNumber: true })}
                        type="number"
                        className="form-control"
                        placeholder="20"
                      />
                    </Col>
                  )}

                  {offerType === 'bonus_weeks' && (
                    <Col md={3}>
                      <label className="form-label">Bonus Weeks</label>
                      <input
                        {...register(`weekOffers.${index}.bonusWeeks`, { valueAsNumber: true })}
                        type="number"
                        className="form-control"
                        placeholder="4, 6"
                      />
                    </Col>
                  )}

                  <Col md={3}>
                    <label className="form-label">Display Text</label>
                    <input {...register(`weekOffers.${index}.displayText`)} className="form-control" placeholder="20% OFF or +4 free weeks" />
                  </Col>

                  <Col md={4}>
                    <label className="form-label">Badge</label>
                    <input {...register(`weekOffers.${index}.badge`)} className="form-control" placeholder="e.g. 20% OFF" />
                  </Col>

                  <Col md={4}>
                    <label className="form-label">Banner Image</label>
                    <input
                      type="file"
                      accept="image/*"
                      className="form-control"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) {
                          setValue('offerBanner', file)
                        }
                      }}
                    />
                    <small className="text-muted">Single banner for all offers</small>
                  </Col>

                  <Col md={4}>
                    <div className="form-check mt-4">
                      <input
                        {...register(`weekOffers.${index}.isActive`)}
                        type="checkbox"
                        className="form-check-input"
                        id={`offer-active-${index}`}
                      />
                      <label className="form-check-label" htmlFor={`offer-active-${index}`}>
                        Active
                      </label>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        )
      })}
    </Row>
  )
}

export default WeekOffersTab
