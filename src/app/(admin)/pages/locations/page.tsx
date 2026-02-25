import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'

import Locations from './locations'

export const metadata: Metadata = { title: 'Services' }

const ServicesPage = () => {
  return (
    <>
      <PageTItle title="Services" />
      <Locations />
    </>
  )
}

export default ServicesPage
