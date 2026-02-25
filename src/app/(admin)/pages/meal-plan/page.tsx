import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import MealPlanManagement from './mealPlanManagement'

export const metadata: Metadata = { title: 'Meal Plan Work' }

const MealPlanWorkPage = () => {
  return (
    <>
      <PageTItle title="Meal Plan Management" />
      <MealPlanManagement />
    </>
  )
}

export default MealPlanWorkPage
