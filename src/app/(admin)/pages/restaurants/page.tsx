import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import RestoBanner from '../resto-banner/restoBanner'
import RestaurantsCrud from './components/RestaurantsCrud'

export const metadata: Metadata = { title: 'Restaurants' }

const RestaurantsPage = () => {
  return (
    <>
      <PageTItle title="Restaurants" />
      <RestaurantsCrud />
    </>
  )
}

export default RestaurantsPage
