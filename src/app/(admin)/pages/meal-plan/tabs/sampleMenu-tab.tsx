import React from 'react'
import { Row, Col, Accordion, Button } from 'react-bootstrap'
import { useFieldArray } from 'react-hook-form'
import IconifyIcon from '@/components/wrappers/IconifyIcon'

interface SampleMenuTabProps {
  register: any
  control: any
  errors: any
  watch: any
  setValue: any // Add setValue to manually set file inputs
}

const MEAL_TYPES = [
  { key: 'breakfast', label: 'Breakfast' },
  { key: 'morningSnack', label: 'Morning Snack' },
  { key: 'lunch', label: 'Lunch' },
  { key: 'afternoonSnack', label: 'Afternoon Snack' },
  { key: 'dinner', label: 'Dinner' },
]

const SampleMenuTab: React.FC<SampleMenuTabProps> = ({ register, control, errors, watch, setValue }) => {
  const {
    fields: dayFields,
    append: appendDay,
    remove: removeDay,
  } = useFieldArray({
    control,
    name: 'sampleMenu',
  })

  const addNewDay = () => {
    appendDay({
      day: dayFields.length + 1,
      breakfast: { name: '', description: '' },
      morningSnack: { name: '', description: '' },
      lunch: { name: '', description: '' },
      afternoonSnack: { name: '', description: '' },
      dinner: { name: '', description: '' },
    })
  }

  return (
    <Row className="g-3">
      <Col md={12}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h5 className="mb-1">Sample 5-Day Menu</h5>
            <p className="text-muted small mb-0">Add sample dishes for each meal time (max 5 days)</p>
          </div>
          {dayFields.length < 5 && (
            <Button variant="primary" size="sm" onClick={addNewDay}>
              <IconifyIcon icon="solar:add-circle-bold" className="me-1" style={{ display: 'inline-block' }} />
              <span>Add Day</span>
            </Button>
          )}
        </div>
      </Col>

      {dayFields.length === 0 && (
        <Col md={12}>
          <div className="text-center py-4 bg-light rounded">
            <p className="text-muted mb-2">No sample menu days added yet</p>
            <Button variant="outline-primary" onClick={addNewDay}>
              <span>Add First Day</span>
            </Button>
          </div>
        </Col>
      )}

      {dayFields.map((field, dayIndex) => (
        <Col md={12} key={field.id}>
          <Accordion defaultActiveKey="0">
            <Accordion.Item eventKey="0">
              <Accordion.Header>
                <div className="d-flex justify-content-between align-items-center w-100 pe-3">
                  <span className="fw-semibold">Day {dayIndex + 1}</span>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      removeDay(dayIndex)
                    }}>
                    <IconifyIcon icon="solar:trash-bin-minimalistic-2-bold" style={{ display: 'inline-block' }} />
                  </Button>
                </div>
              </Accordion.Header>
              <Accordion.Body>
                <Row className="g-3">
                  {MEAL_TYPES.map((mealType) => (
                    <Col md={12} key={mealType.key}>
                      <div className="border rounded p-3 bg-light">
                        <h6 className="mb-2">{mealType.label}</h6>
                        <Row className="g-2">
                          <Col md={4}>
                            <label className="form-label small">Dish Name</label>
                            <input
                              {...register(`sampleMenu.${dayIndex}.${mealType.key}.name`)}
                              className="form-control form-control-sm"
                              placeholder="e.g. Omelette with Sundried Tomato"
                            />
                          </Col>
                          <Col md={4}>
                            <label className="form-label small">Image File</label>
                            <input
                              type="file"
                              accept="image/*"
                              className="form-control form-control-sm"
                              onChange={(e) => {
                                const file = e.target.files?.[0]
                                if (file) {
                                  setValue(`${mealType.key}Images.${dayIndex}`, file)
                                }
                              }}
                            />
                            <small className="text-muted">Upload dish image</small>
                          </Col>
                          <Col md={4}>
                            <label className="form-label small">Description</label>
                            <input
                              {...register(`sampleMenu.${dayIndex}.${mealType.key}.description`)}
                              className="form-control form-control-sm"
                              placeholder="Short description..."
                            />
                          </Col>
                        </Row>
                      </div>
                    </Col>
                  ))}
                </Row>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Col>
      ))}
    </Row>
  )
}

export default SampleMenuTab
