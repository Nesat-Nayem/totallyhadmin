import React from 'react'
import { Row, Col, Button, Card } from 'react-bootstrap'
import { useFieldArray } from 'react-hook-form'
import IconifyIcon from '@/components/wrappers/IconifyIcon'

interface MealDetailsTabProps {
  register: any
  control: any
  errors: any
  watch: any
}

const MealDetailsTab: React.FC<MealDetailsTabProps> = ({ register, control, errors, watch }) => {
  const {
    fields: kcalFields,
    append: appendKcal,
    remove: removeKcal,
  } = useFieldArray({
    control,
    name: 'kcalOptions',
  })

  const {
    fields: daysFields,
    append: appendDays,
    remove: removeDays,
  } = useFieldArray({
    control,
    name: 'availableDaysPerWeek',
  })

  return (
    <Row className="g-3">
      <Col md={12}>
        <h5 className="mb-3">Meal Composition</h5>
        <p className="text-muted small">e.g. &quot;3 Meals • 2 Snacks&quot; display</p>
      </Col>

      <Col md={4}>
        <label className="form-label">Meals Per Day</label>
        <input {...register('mealsComposition.meals', { valueAsNumber: true })} type="number" className="form-control" placeholder="3" />
      </Col>

      <Col md={4}>
        <label className="form-label">Snacks Per Day</label>
        <input {...register('mealsComposition.snacks', { valueAsNumber: true })} type="number" className="form-control" placeholder="2" />
      </Col>

      <Col md={4}>
        <label className="form-label">Sides Per Day</label>
        <input {...register('mealsComposition.sides', { valueAsNumber: true })} type="number" className="form-control" placeholder="0 or 1" />
      </Col>

      <Col md={12}>
        <hr />
        <h5 className="mb-3">Calorie Options</h5>
        <p className="text-muted small">Available calorie ranges for users to choose from</p>
      </Col>

      {kcalFields.map((field, index) => (
        <Col md={12} key={field.id}>
          <Card className="mb-2">
            <Card.Body>
              <Row className="g-2">
                <Col md={5}>
                  <label className="form-label">Label</label>
                  <input {...register(`kcalOptions.${index}.label`)} className="form-control" placeholder="1,000 - 1,400 calories/day" />
                </Col>
                <Col md={3}>
                  <label className="form-label">Min Calories</label>
                  <input
                    {...register(`kcalOptions.${index}.minCal`, { valueAsNumber: true })}
                    type="number"
                    className="form-control"
                    placeholder="1000"
                  />
                </Col>
                <Col md={3}>
                  <label className="form-label">Max Calories</label>
                  <input
                    {...register(`kcalOptions.${index}.maxCal`, { valueAsNumber: true })}
                    type="number"
                    className="form-control"
                    placeholder="1400"
                  />
                </Col>
                <Col md={1} className="d-flex align-items-end">
                  <Button variant="danger" size="sm" onClick={() => removeKcal(index)}>
                    <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" />
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      ))}

      <Col md={12}>
        <Button variant="outline-primary" size="sm" onClick={() => appendKcal({ label: '', minCal: 0, maxCal: 0 })}>
          <IconifyIcon icon="solar:add-circle-bold" className="me-1" />
          Add Calorie Option
        </Button>
      </Col>

      <Col md={12}>
        <hr />
        <h5 className="mb-3">Days Per Week Options</h5>
        <p className="text-muted small">e.g. &quot;5 days&quot;, &quot;6 days&quot;, &quot;7 days&quot;</p>
      </Col>

      {daysFields.map((field, index) => (
        <Col md={6} key={field.id}>
          <div className="input-group mb-2">
            <input {...register(`availableDaysPerWeek.${index}`)} className="form-control" placeholder="e.g. 5 days" />
            <Button variant="danger" onClick={() => removeDays(index)}>
              <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" />
            </Button>
          </div>
        </Col>
      ))}

      <Col md={12}>
        <Button variant="outline-primary" size="sm" onClick={() => appendDays('')}>
          <IconifyIcon icon="solar:add-circle-bold" className="me-1" />
          Add Days Option
        </Button>
      </Col>

      <Col md={12}>
        <hr />
        <h5 className="mb-3">Free Items</h5>
      </Col>

      <Col md={12}>
        <label className="form-label">Free Items Badge</label>
        <input {...register('freeItems')} className="form-control" placeholder="e.g. Free Electrolytes + Bottle" />
        <small className="text-muted">Display badge for free items included</small>
      </Col>
    </Row>
  )
}

export default MealDetailsTab
