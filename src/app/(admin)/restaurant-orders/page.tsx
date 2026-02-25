import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import RestaurantOrders from './components/RestaurantOrders'

export const metadata: Metadata = { title: 'Restaurant Orders | Admin' }

const RestaurantOrdersPage = () => {
  return (
    <>
      <PageTItle title="Restaurant Orders" />
      <RestaurantOrders />
    </>
  )
}

export default RestaurantOrdersPage
