import React, { useState, useEffect } from 'react'
import { Modal, Nav, Button, Spinner } from 'react-bootstrap'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import IconifyIcon from '@/components/wrappers/IconifyIcon'

import { useCreateMealPlanMutation, useUpdateMealPlanMutation, MealPlanType, MealCategory } from '@/services/meal-planApi'

// Import tab components
import BasicInfoTab from '../tabs/BasicInfoTab'
import PricingTab from '../tabs/PricingTab'

import WeekOffersTab from '../tabs/weekOffersTab'
import SampleMenuTab from '../tabs/sampleMenu-tab'
import MealDetailsTab from '../tabs/mealDetailTab'
import FeaturesTab from '../tabs/FeaturesTab'
import StatusTab from '../tabs/StatusTab'

interface MealPlanModalProps {
  show: boolean
  onHide: () => void
  mode: 'add' | 'edit'
  mealPlan: MealPlanType | null
  categories: MealCategory[]
  onSuccess: () => void
}

type TabKey = 'basic' | 'pricing' | 'meal-details' | 'sample-menu' | 'week-offers' | 'features' | 'status'

const MealPlanModal: React.FC<MealPlanModalProps> = ({ show, onHide, mode, mealPlan, categories, onSuccess }) => {
  const [activeTab, setActiveTab] = useState<TabKey>('basic')
  const [createMealPlan, { isLoading: isCreating }] = useCreateMealPlanMutation()
  const [updateMealPlan, { isLoading: isUpdating }] = useUpdateMealPlanMutation()

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors },
    watch,
  } = useForm<Omit<MealPlanType, '_id'>>({
    defaultValues: {
      title: '',
      description: '',
      category: '',
      brand: '',
      discountBadge: '',
      badge: '',
      promocode: '',
      pricing: {
        baseWeeklyPrice: 0,
        originalWeeklyPrice: 0,
        caloriesPricing: [],
        daysPricing: [],
      },
      mealsComposition: {
        meals: 3,
        snacks: 2,
        sides: 0,
      },
      kcalOptions: [],
      availableDaysPerWeek: [],
      freeItems: '',
      sampleMenu: [],
      weekOffers: [],
      tags: [],
      suitableFor: [],
      features: [],
      highlights: [],
      nutritionistConsultation: false,
      status: 'draft' as const,
      showOnClient: true,
      isFeatured: false,
      displayOrder: 0,
    },
  })

  useEffect(() => {
    if (show && mealPlan && mode === 'edit') {
      reset({
        title: mealPlan.title || '',
        description: mealPlan.description || '',
        category: typeof mealPlan.category === 'string' ? mealPlan.category : mealPlan.category?._id || '',
        brand: mealPlan.brand || '',
        discountBadge: mealPlan.discountBadge || '',
        badge: mealPlan.badge || '',
        promocode: mealPlan.promocode || '', // ✅ ADD THIS
        pricing: mealPlan.pricing || {
          baseWeeklyPrice: 0,
          originalWeeklyPrice: 0,
          caloriesPricing: [],
          daysPricing: [],
        },
        mealsComposition: mealPlan.mealsComposition || { meals: 3, snacks: 2, sides: 0 },
        kcalOptions: mealPlan.kcalOptions || [],
        availableDaysPerWeek: mealPlan.availableDaysPerWeek || [],
        freeItems: mealPlan.freeItems || '',
        sampleMenu: mealPlan.sampleMenu || [],
        weekOffers: mealPlan.weekOffers || [],
        tags: mealPlan.tags || [],
        suitableFor: mealPlan.suitableFor || [],
        features: mealPlan.features || [],
        highlights: mealPlan.highlights || [],
        nutritionistConsultation: mealPlan.nutritionistConsultation || false,
        status: mealPlan.status || 'draft',
        showOnClient: mealPlan.showOnClient ?? true,
        isFeatured: mealPlan.isFeatured || false,
        displayOrder: mealPlan.displayOrder || 0,
      })
    } else if (show && mode === 'add') {
      reset({
        title: '',
        description: '',
        category: '',
        brand: '',
        discountBadge: '',
        badge: '',
        promocode: '', // ✅ ADD THIS
        pricing: {
          baseWeeklyPrice: 0,
          originalWeeklyPrice: 0,
          caloriesPricing: [],
          daysPricing: [],
        },
        mealsComposition: { meals: 3, snacks: 2, sides: 0 },
        kcalOptions: [],
        availableDaysPerWeek: [],
        freeItems: '',
        sampleMenu: [],
        weekOffers: [],
        tags: [],
        suitableFor: [],
        features: [],
        highlights: [],
        nutritionistConsultation: false,
        status: 'draft',
        showOnClient: true,
        isFeatured: false,
        displayOrder: 0,
      })
    }
  }, [show, mealPlan, mode, reset])

  const onSubmit = async (data: any) => {
    try {
      const fd = new FormData()

      // Basic Info
      fd.append('title', data.title.trim())
      if (data.description) fd.append('description', data.description.trim())
      fd.append('category', data.category)
      if (data.brand) fd.append('brand', data.brand.trim())
      if (data.discountBadge) fd.append('discountBadge', data.discountBadge.trim())
      if (data.badge) fd.append('badge', data.badge.trim())
      if (data.promocode) fd.append('promocode', data.promocode.trim()) // ✅ ADD THIS

      // Pricing object
      if (data.pricing) {
        fd.append('pricing', JSON.stringify(data.pricing))
      }

      // Meal Composition
      if (data.mealsComposition) {
        fd.append('mealsComposition', JSON.stringify(data.mealsComposition))
      }

      // Calorie Options
      if (data.kcalOptions && data.kcalOptions.length > 0) {
        const kcals = data.kcalOptions.filter((opt: any) => opt.label)
        if (kcals.length > 0) fd.append('kcalOptions', JSON.stringify(kcals))
      }

      // Days Per Week
      if (data.availableDaysPerWeek && data.availableDaysPerWeek.length > 0) {
        const days = data.availableDaysPerWeek.filter((d: string) => d && d.trim())
        if (days.length > 0) fd.append('availableDaysPerWeek', JSON.stringify(days))
      }

      // Free Items
      if (data.freeItems) fd.append('freeItems', data.freeItems.trim())

      // Sample Menu
      if (data.sampleMenu && data.sampleMenu.length > 0) {
        fd.append('sampleMenu', JSON.stringify(data.sampleMenu))
      }

      // Dish Images for Sample Menu
      if (data.breakfastImages) {
        Object.keys(data.breakfastImages).forEach((key) => {
          fd.append('breakfastImages', data.breakfastImages[key])
        })
      }
      if (data.lunchImages) {
        Object.keys(data.lunchImages).forEach((key) => {
          fd.append('lunchImages', data.lunchImages[key])
        })
      }
      if (data.dinnerImages) {
        Object.keys(data.dinnerImages).forEach((key) => {
          fd.append('dinnerImages', data.dinnerImages[key])
        })
      }
      if (data.morningSnackImages) {
        Object.keys(data.morningSnackImages).forEach((key) => {
          fd.append('morningSnackImages', data.morningSnackImages[key])
        })
      }
      if (data.afternoonSnackImages) {
        Object.keys(data.afternoonSnackImages).forEach((key) => {
          fd.append('afternoonSnackImages', data.afternoonSnackImages[key])
        })
      }

      // Week Offers
      if (data.weekOffers && data.weekOffers.length > 0) {
        fd.append('weekOffers', JSON.stringify(data.weekOffers))
      }

      // Offer Banner
      if (data.offerBanner) {
        fd.append('offerBanner', data.offerBanner)
      }

      // Tags
      if (data.tags && data.tags.length > 0) {
        const cleanTags = data.tags.filter((t: string) => t && t.trim())
        if (cleanTags.length > 0) fd.append('tags', JSON.stringify(cleanTags))
      }

      // Suitable For
      if (data.suitableFor && data.suitableFor.length > 0) {
        const suitable = data.suitableFor.filter((s: string) => s && s.trim())
        if (suitable.length > 0) fd.append('suitableFor', JSON.stringify(suitable))
      }

      // Features & Highlights
      if (data.features && data.features.length > 0) {
        const features = data.features.filter((f: string) => f && f.trim())
        if (features.length > 0) fd.append('features', JSON.stringify(features))
      }

      if (data.highlights && data.highlights.length > 0) {
        const highlights = data.highlights.filter((h: string) => h && h.trim())
        if (highlights.length > 0) fd.append('highlights', JSON.stringify(highlights))
      }

      // Nutritionist
      fd.append('nutritionistConsultation', String(data.nutritionistConsultation ?? false))

      // Status
      fd.append('status', data.status || 'draft')
      fd.append('showOnClient', String(data.showOnClient ?? true))
      fd.append('isFeatured', String(data.isFeatured ?? false))
      if (data.displayOrder) fd.append('displayOrder', String(data.displayOrder))

      // Images
      if (data.images && data.images.length > 0) {
        Array.from(data.images as FileList).forEach((file) => {
          fd.append('images', file, file.name)
        })
      }

      if (data.thumbnail && data.thumbnail.length > 0) {
        fd.append('thumbnail', data.thumbnail[0], data.thumbnail[0].name)
      }

      if (mode === 'add') {
        await createMealPlan(fd).unwrap()
        toast.success('Meal plan created successfully')
      } else {
        if (!mealPlan?._id) return
        await updateMealPlan({ id: mealPlan._id, formData: fd }).unwrap()
        toast.success('Meal plan updated successfully')
      }

      onSuccess()
    } catch (err: any) {
      console.error('Submit error:', err)
      toast.error(err?.data?.message || err?.message || `Failed to ${mode} meal plan`)
    }
  }

  const handleClose = () => {
    reset()
    setActiveTab('basic')
    onHide()
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'basic':
        return <BasicInfoTab register={register} control={control} errors={errors} categories={categories} watch={watch} />
      case 'pricing':
        return <PricingTab register={register} control={control} errors={errors} watch={watch} />
      case 'meal-details':
        return <MealDetailsTab register={register} control={control} errors={errors} watch={watch} />
      case 'sample-menu':
        return <SampleMenuTab register={register} control={control} errors={errors} watch={watch} setValue={setValue} />
      case 'week-offers':
        return <WeekOffersTab register={register} control={control} errors={errors} watch={watch} setValue={setValue} />
      case 'features':
        return <FeaturesTab register={register} control={control} errors={errors} watch={watch} />
      case 'status':
        return <StatusTab register={register} control={control} errors={errors} watch={watch} />
      default:
        return null
    }
  }

  const tabs = [
    { key: 'basic', label: 'Basic Info', icon: 'solar:document-text-bold' },
    { key: 'pricing', label: 'Pricing', icon: 'solar:wallet-bold' },
    { key: 'meal-details', label: 'Meal Details', icon: 'solar:plate-bold' },
    { key: 'sample-menu', label: 'Sample Menu', icon: 'solar:menu-dots-bold' },
    { key: 'week-offers', label: 'Week Offers', icon: 'solar:sale-bold' },
    { key: 'features', label: 'Features', icon: 'solar:star-bold' },
    { key: 'status', label: 'Status', icon: 'solar:settings-bold' },
  ]

  return (
    <Modal show={show} onHide={handleClose} size="xl" scrollable>
      <Modal.Header closeButton>
        <Modal.Title>{mode === 'add' ? 'Add New Meal Plan' : 'Edit Meal Plan'}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Nav variant="pills" className="mb-3 flex-wrap">
          {tabs.map((tab) => (
            <Nav.Item key={tab.key}>
              <Nav.Link active={activeTab === tab.key} onClick={() => setActiveTab(tab.key as TabKey)}>
                <IconifyIcon icon={tab.icon} className="me-1" />
                {tab.label}
              </Nav.Link>
            </Nav.Item>
          ))}
        </Nav>

        <form onSubmit={handleSubmit(onSubmit)} id="meal-plan-form">
          {renderTab()}
        </form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="primary" type="submit" form="meal-plan-form" disabled={isCreating || isUpdating}>
          {isCreating || isUpdating ? (
            <>
              <Spinner animation="border" size="sm" className="me-2" />
              {mode === 'add' ? 'Creating...' : 'Updating...'}
            </>
          ) : (
            <>
              <IconifyIcon icon="solar:check-circle-bold" className="me-1" />
              {mode === 'add' ? 'Create' : 'Update'}
            </>
          )}
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default MealPlanModal
