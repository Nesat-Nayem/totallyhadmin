'use client'

import React, { useState } from 'react'
import { Card, CardHeader, CardTitle, Col, Row, Nav, Tab, Button } from 'react-bootstrap'
import IconifyIcon from '@/components/wrappers/IconifyIcon'
import { toast } from 'react-toastify'

import {
  useGetAllMealCategoriesQuery,
  useDeleteMealCategoryMutation,
  useGetAllMealPlansQuery,
  useDeleteMealPlanMutation,
  MealCategory,
  MealPlanType,
} from '@/services/meal-planApi'

import { confirmDelete } from '@/utils/sweetAlert'

// Import sub-components
import CategoriesTable from './components/CategoriesTable'
import MealPlansTable from './components/MealPlansTable'
import CategoryModal from './components/CategoryModal'
import ViewCategoryModal from './components/viewCat'
import MealPlanModal from './components/mealPlanModal'

import ViewMealPlanModal from './components/viewMealPlanModal'

const MealPlanManagement = () => {
  const [activeTab, setActiveTab] = useState<'categories' | 'meal-plans'>('categories')

  // Category state
  const [catViewShow, setCatViewShow] = useState(false)
  const [catAddEditShow, setCatAddEditShow] = useState(false)
  const [catMode, setCatMode] = useState<'add' | 'edit'>('add')
  const [selectedCategory, setSelectedCategory] = useState<MealCategory | null>(null)
  const [deletingCatId, setDeletingCatId] = useState<string | null>(null)

  // Meal plan state
  const [planViewShow, setPlanViewShow] = useState(false)
  const [planAddEditShow, setPlanAddEditShow] = useState(false)
  const [planMode, setPlanMode] = useState<'add' | 'edit'>('add')
  const [selectedPlan, setSelectedPlan] = useState<MealPlanType | null>(null)
  const [deletingPlanId, setDeletingPlanId] = useState<string | null>(null)

  // Queries
  const { data: catResponse, isLoading: catLoading, isFetching: catFetching, refetch: refetchCats } = useGetAllMealCategoriesQuery()
  const { data: planResponse, isLoading: planLoading, isFetching: planFetching, refetch: refetchPlans } = useGetAllMealPlansQuery()

  const [deleteCategory, { isLoading: isDeletingCat }] = useDeleteMealCategoryMutation()
  const [deleteMealPlan, { isLoading: isDeletingPlan }] = useDeleteMealPlanMutation()

  const categories = catResponse?.data || []
  const mealPlans = planResponse?.data || []

  // Category handlers
  const handleAddCategory = () => {
    setSelectedCategory(null)
    setCatMode('add')
    setCatAddEditShow(true)
  }

  const handleEditCategory = (cat: MealCategory) => {
    setSelectedCategory(cat)
    setCatMode('edit')
    setCatAddEditShow(true)
  }

  const handleViewCategory = (cat: MealCategory) => {
    setSelectedCategory(cat)
    setCatViewShow(true)
  }

  const handleDeleteCategory = async (cat: MealCategory) => {
    const confirmed = await confirmDelete('Delete Category?', `Delete "${cat.name}"? This action cannot be undone.`)
    if (!confirmed) return
    try {
      setDeletingCatId(cat._id)
      await deleteCategory(cat._id).unwrap()
      toast.success('Category deleted successfully')
      refetchCats()
    } catch (err: any) {
      toast.error(err?.data?.message || err?.message || 'Failed to delete category')
    } finally {
      setDeletingCatId(null)
    }
  }

  const handleCatSuccess = () => {
    refetchCats()
    setCatAddEditShow(false)
    setSelectedCategory(null)
  }

  // Meal plan handlers
  const handleAddPlan = () => {
    setSelectedPlan(null)
    setPlanMode('add')
    setPlanAddEditShow(true)
  }

  const handleEditPlan = (plan: MealPlanType) => {
    setSelectedPlan(plan)
    setPlanMode('edit')
    setPlanAddEditShow(true)
  }

  const handleViewPlan = (plan: MealPlanType) => {
    setSelectedPlan(plan)
    setPlanViewShow(true)
  }

  const handleDeletePlan = async (plan: MealPlanType) => {
    const confirmed = await confirmDelete('Delete Meal Plan?', `Delete "${plan.title}"? This action cannot be undone.`)
    if (!confirmed) return
    try {
      setDeletingPlanId(plan._id)
      await deleteMealPlan(plan._id).unwrap()
      toast.success('Meal plan deleted successfully')
      refetchPlans()
    } catch (err: any) {
      toast.error(err?.data?.message || err?.message || 'Failed to delete meal plan')
    } finally {
      setDeletingPlanId(null)
    }
  }

  const handlePlanSuccess = () => {
    refetchPlans()
    setPlanAddEditShow(false)
    setSelectedPlan(null)
  }

  return (
    <>
      <Row>
        <Col xl={12}>
          <Card>
            <CardHeader className="d-flex justify-content-between align-items-center gap-1">
              <CardTitle as="h4" className="flex-grow-1">
                Meal Plan Management
              </CardTitle>
            </CardHeader>

            <Tab.Container activeKey={activeTab} onSelect={(k) => setActiveTab(k as 'categories' | 'meal-plans')}>
              <Nav variant="tabs" className="nav-bordered px-3">
                <Nav.Item>
                  <Nav.Link eventKey="categories">
                    <IconifyIcon icon="solar:tag-bold" className="me-1" />
                    Categories
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="meal-plans">
                    <IconifyIcon icon="solar:calendar-bold" className="me-1" />
                    Meal Plans
                  </Nav.Link>
                </Nav.Item>
              </Nav>

              <Tab.Content>
                <Tab.Pane eventKey="categories">
                  <div className="p-3">
                    <div className="d-flex justify-content-end mb-3">
                      <Button variant="primary" size="lg" onClick={handleAddCategory}>
                        <IconifyIcon icon="solar:add-circle-bold" className="me-1" />
                        Add Category
                      </Button>
                    </div>
                    <CategoriesTable
                      categories={categories}
                      isLoading={catLoading || catFetching}
                      onView={handleViewCategory}
                      onEdit={handleEditCategory}
                      onDelete={handleDeleteCategory}
                      deletingId={deletingCatId}
                      isDeleting={isDeletingCat}
                    />
                  </div>
                </Tab.Pane>

                <Tab.Pane eventKey="meal-plans">
                  <div className="p-3">
                    <div className="d-flex justify-content-end mb-3">
                      <Button variant="primary" size="lg" onClick={handleAddPlan}>
                        <IconifyIcon icon="solar:add-circle-bold" className="me-1" />
                        Add Meal Plan
                      </Button>
                    </div>
                    <MealPlansTable
                      mealPlans={mealPlans}
                      categories={categories}
                      isLoading={planLoading || planFetching}
                      onView={handleViewPlan}
                      onEdit={handleEditPlan}
                      onDelete={handleDeletePlan}
                      deletingId={deletingPlanId}
                      isDeleting={isDeletingPlan}
                    />
                  </div>
                </Tab.Pane>
              </Tab.Content>
            </Tab.Container>
          </Card>
        </Col>
      </Row>

      {/* Category Modals */}
      <ViewCategoryModal show={catViewShow} onHide={() => setCatViewShow(false)} category={selectedCategory} />
      <CategoryModal
        show={catAddEditShow}
        onHide={() => setCatAddEditShow(false)}
        mode={catMode}
        category={selectedCategory}
        onSuccess={handleCatSuccess}
      />

      {/* Meal Plan Modals */}
      <ViewMealPlanModal show={planViewShow} onHide={() => setPlanViewShow(false)} mealPlan={selectedPlan} categories={categories} />
      <MealPlanModal
        show={planAddEditShow}
        onHide={() => setPlanAddEditShow(false)}
        mode={planMode}
        mealPlan={selectedPlan}
        categories={categories}
        onSuccess={handlePlanSuccess}
      />
    </>
  )
}

export default MealPlanManagement
