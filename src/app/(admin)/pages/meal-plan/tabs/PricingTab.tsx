import React from 'react'
import { Row, Col, Button, Card } from 'react-bootstrap'
import { useFieldArray } from 'react-hook-form'
import IconifyIcon from '@/components/wrappers/IconifyIcon'

interface PricingTabProps {
  register: any
  control: any
  errors: any
  watch: any
}

const PricingTab: React.FC<PricingTabProps> = ({ register, control, errors, watch }) => {
  const {
    fields: calPricingFields,
    append: appendCalPricing,
    remove: removeCalPricing,
  } = useFieldArray({
    control,
    name: 'pricing.caloriesPricing',
  })

  const {
    fields: daysPricingFields,
    append: appendDaysPricing,
    remove: removeDaysPricing,
  } = useFieldArray({
    control,
    name: 'pricing.daysPricing',
  })

  return (
    <Row className="g-3">
      <Col md={12}>
        <h5 className="mb-3">Base Weekly Pricing</h5>
      </Col>

      <Col md={6}>
        <label className="form-label">
          Base Weekly Price (AED) <span className="text-danger">*</span>
        </label>
        <input
          {...register('pricing.baseWeeklyPrice', { valueAsNumber: true })}
          type="number"
          step="0.01"
          className={`form-control ${errors.pricing?.baseWeeklyPrice ? 'is-invalid' : ''}`}
          placeholder="e.g. 735"
        />
        {errors.pricing?.baseWeeklyPrice && <div className="invalid-feedback">{errors.pricing.baseWeeklyPrice.message}</div>}
      </Col>

      <Col md={6}>
        <label className="form-label">Original Weekly Price (AED)</label>
        <input
          {...register('pricing.originalWeeklyPrice', { valueAsNumber: true })}
          type="number"
          step="0.01"
          className="form-control"
          placeholder="e.g. 850 (for strikethrough)"
        />
        <small className="text-muted">Leave empty if no discount</small>
      </Col>

      <Col md={12}>
        <hr />
        <h5 className="mb-3">Calorie-Based Pricing</h5>
        <p className="text-muted small">Different prices for different calorie tiers (e.g. 1000-1400 vs 1400-1700)</p>
      </Col>

      {calPricingFields.map((field, index) => (
        <Col md={12} key={field.id}>
          <Card className="mb-2">
            <Card.Body>
              <Row className="g-2">
                <Col md={3}>
                  <label className="form-label">Label</label>
                  <input {...register(`pricing.caloriesPricing.${index}.label`)} className="form-control" placeholder="1,000 - 1,400 calories/day" />
                </Col>
                <Col md={2}>
                  <label className="form-label">Min Cal</label>
                  <input
                    {...register(`pricing.caloriesPricing.${index}.minCal`, { valueAsNumber: true })}
                    type="number"
                    className="form-control"
                    placeholder="1000"
                  />
                </Col>
                <Col md={2}>
                  <label className="form-label">Max Cal</label>
                  <input
                    {...register(`pricing.caloriesPricing.${index}.maxCal`, { valueAsNumber: true })}
                    type="number"
                    className="form-control"
                    placeholder="1400"
                  />
                </Col>
                <Col md={2}>
                  <label className="form-label">Weekly Price</label>
                  <input
                    {...register(`pricing.caloriesPricing.${index}.weeklyPrice`, { valueAsNumber: true })}
                    type="number"
                    step="0.01"
                    className="form-control"
                    placeholder="735"
                  />
                </Col>
                <Col md={2}>
                  <label className="form-label">Price Modifier</label>
                  <input
                    {...register(`pricing.caloriesPricing.${index}.priceModifier`, { valueAsNumber: true })}
                    type="number"
                    step="0.01"
                    className="form-control"
                    placeholder="0 or 50"
                  />
                </Col>
                <Col md={1} className="d-flex align-items-end">
                  <Button variant="danger" size="sm" onClick={() => removeCalPricing(index)}>
                    <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" />
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      ))}

      <Col md={12}>
        <Button
          variant="outline-primary"
          size="sm"
          onClick={() => appendCalPricing({ label: '', minCal: 0, maxCal: 0, weeklyPrice: 0, priceModifier: 0 })}>
          <IconifyIcon icon="solar:add-circle-bold" className="me-1" />
          Add Calorie Pricing Tier
        </Button>
      </Col>

      <Col md={12}>
        <hr />
        <h5 className="mb-3">Days Per Week Pricing</h5>
        <p className="text-muted small">Different prices for 5 days, 6 days, or 7 days per week</p>
      </Col>

      {daysPricingFields.map((field, index) => (
        <Col md={12} key={field.id}>
          <Card className="mb-2">
            <Card.Body>
              <Row className="g-2">
                <Col md={4}>
                  <label className="form-label">Option</label>
                  <input {...register(`pricing.daysPricing.${index}.option`)} className="form-control" placeholder="e.g. 5 days, 6 days, 7 days" />
                </Col>
                <Col md={3}>
                  <label className="form-label">Weekly Price</label>
                  <input
                    {...register(`pricing.daysPricing.${index}.weeklyPrice`, { valueAsNumber: true })}
                    type="number"
                    step="0.01"
                    className="form-control"
                    placeholder="735"
                  />
                </Col>
                <Col md={3}>
                  <label className="form-label">Price Modifier</label>
                  <input
                    {...register(`pricing.daysPricing.${index}.priceModifier`, { valueAsNumber: true })}
                    type="number"
                    step="0.01"
                    className="form-control"
                    placeholder="0, 50, or 100"
                  />
                </Col>
                <Col md={2} className="d-flex align-items-end">
                  <Button variant="danger" size="sm" onClick={() => removeDaysPricing(index)}>
                    <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" />
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      ))}

      <Col md={12}>
        <Button variant="outline-primary" size="sm" onClick={() => appendDaysPricing({ option: '', weeklyPrice: 0, priceModifier: 0 })}>
          <IconifyIcon icon="solar:add-circle-bold" className="me-1" />
          Add Days Pricing Option
        </Button>
      </Col>
    </Row>
  )
}

export default PricingTab
