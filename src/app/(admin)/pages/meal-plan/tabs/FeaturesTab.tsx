import React from 'react'
import { Row, Col, Button } from 'react-bootstrap'
import { useFieldArray } from 'react-hook-form'
import IconifyIcon from '@/components/wrappers/IconifyIcon'

interface FeaturesTabProps {
  register: any
  control: any
  errors: any
  watch: any
}

const FeaturesTab: React.FC<FeaturesTabProps> = ({ register, control, errors, watch }) => {
  const {
    fields: featuresFields,
    append: appendFeature,
    remove: removeFeature,
  } = useFieldArray({
    control,
    name: 'features',
  })

  const {
    fields: highlightsFields,
    append: appendHighlight,
    remove: removeHighlight,
  } = useFieldArray({
    control,
    name: 'highlights',
  })

  const {
    fields: tagsFields,
    append: appendTag,
    remove: removeTag,
  } = useFieldArray({
    control,
    name: 'tags',
  })

  const {
    fields: suitableFields,
    append: appendSuitable,
    remove: removeSuitable,
  } = useFieldArray({
    control,
    name: 'suitableFor',
  })

  return (
    <Row className="g-3">
      <Col md={12}>
        <h5 className="mb-3">Features</h5>
        <p className="text-muted small">Key features of this meal plan</p>
      </Col>

      {featuresFields.map((field, index) => (
        <Col md={6} key={field.id}>
          <div className="input-group mb-2">
            <input {...register(`features.${index}`)} className="form-control" placeholder="e.g. Fresh daily delivery" />
            <Button variant="danger" onClick={() => removeFeature(index)}>
              <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" />
            </Button>
          </div>
        </Col>
      ))}

      <Col md={12}>
        <Button variant="outline-primary" size="sm" onClick={() => appendFeature('')}>
          <IconifyIcon icon="solar:add-circle-bold" className="me-1" />
          Add Feature
        </Button>
      </Col>

      <Col md={12}>
        <hr />
        <h5 className="mb-3">Highlights</h5>
        <p className="text-muted small">Special highlights or selling points</p>
      </Col>

      {highlightsFields.map((field, index) => (
        <Col md={6} key={field.id}>
          <div className="input-group mb-2">
            <input {...register(`highlights.${index}`)} className="form-control" placeholder="e.g. 150+ dishes to choose from" />
            <Button variant="danger" onClick={() => removeHighlight(index)}>
              <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" />
            </Button>
          </div>
        </Col>
      ))}

      <Col md={12}>
        <Button variant="outline-primary" size="sm" onClick={() => appendHighlight('')}>
          <IconifyIcon icon="solar:add-circle-bold" className="me-1" />
          Add Highlight
        </Button>
      </Col>

      <Col md={12}>
        <hr />
        <h5 className="mb-3">Tags</h5>
        <p className="text-muted small">Custom tags (e.g. &quot;Global Tastes&quot;, &quot;Weight Loss&quot;)</p>
      </Col>

      {tagsFields.map((field, index) => (
        <Col md={4} key={field.id}>
          <div className="input-group mb-2">
            <input {...register(`tags.${index}`)} className="form-control" placeholder="e.g. Global Tastes" />
            <Button variant="danger" onClick={() => removeTag(index)}>
              <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" />
            </Button>
          </div>
        </Col>
      ))}

      <Col md={12}>
        <Button variant="outline-primary" size="sm" onClick={() => appendTag('')}>
          <IconifyIcon icon="solar:add-circle-bold" className="me-1" />
          Add Tag
        </Button>
      </Col>

      <Col md={12}>
        <hr />
        <h5 className="mb-3">Suitable For</h5>
        <p className="text-muted small">Who this plan is suitable for</p>
      </Col>

      {suitableFields.map((field, index) => (
        <Col md={6} key={field.id}>
          <div className="input-group mb-2">
            <input {...register(`suitableFor.${index}`)} className="form-control" placeholder="e.g. Weight loss, Diabetic friendly" />
            <Button variant="danger" onClick={() => removeSuitable(index)}>
              <IconifyIcon icon="solar:trash-bin-minimalistic-2-broken" />
            </Button>
          </div>
        </Col>
      ))}

      <Col md={12}>
        <Button variant="outline-primary" size="sm" onClick={() => appendSuitable('')}>
          <IconifyIcon icon="solar:add-circle-bold" className="me-1" />
          Add Suitability
        </Button>
      </Col>

      <Col md={12}>
        <hr />
        <h5 className="mb-3">Additional Options</h5>
      </Col>

      <Col md={12}>
        <div className="form-check">
          <input {...register('nutritionistConsultation')} type="checkbox" className="form-check-input" id="nutritionist-check" />
          <label className="form-check-label" htmlFor="nutritionist-check">
            Nutritionist Consultation Available
          </label>
        </div>
      </Col>
    </Row>
  )
}

export default FeaturesTab
