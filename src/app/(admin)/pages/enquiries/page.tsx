import React from 'react'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'

import PartnerEnquiries from './enquiries'

export const metadata: Metadata = { title: 'Services' }

const ServicesPage = () => {
  return (
    <>
      <PageTItle title="Services" />
      <PartnerEnquiries />
    </>
  )
}

export default ServicesPage
